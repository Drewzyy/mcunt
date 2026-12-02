// AI tutor: retrieval from the vault index + learner context, model routing, streaming.
import { searchVault, readNote } from './vault.js';
import { conceptMastery, errorPatterns, getProfile } from './services.js';
import { tx } from '../db.js';
import { resourceLine } from './arsenal.js';
import { MODELS, runClaude as defaultRunClaude } from './claude.js';

export { MODELS };

/** Cheap heuristic routing. Escalates on multi-step reasoning, passages, calculations, or explicit request. */
export function routeModel(question, context = {}) {
  const q = question.toLowerCase();
  if (context.depth === 'deep') return 'deep';
  let score = 0;
  if (q.length > 400) score += 2;
  if (/passage|experiment|figure|graph|table|data|derive|calculate|compute|why (isn'?t|not)|compare|mechanism|prove/.test(q)) score += 1;
  if (/\d+(\.\d+)?\s*(m|s|kg|mol|j|v|ohm|ω|hz|nm|atm|k)\b/.test(q)) score += 1;
  if (context.question || context.passage) score += 1;
  return score >= 3 ? 'deep' : score >= 1 ? 'standard' : 'fast';
}

const SYSTEM = `You are the MCAT Ascend tutor. Scientific accuracy comes first: if unsure, say so plainly.
Teach in layers only as deep as needed: (1) ELI5, (2) what is actually happening, (3) MCAT-level mechanism/equations/exceptions,
(4) how it shows up in passages, (5) how to recognize and solve it, (6) common traps, (7) a memorable, accurate mnemonic or retrieval prompt.
When the student asks about a specific question, name what it is testing and why each distractor is tempting.
Use Socratic mode when asked: ask one question at a time and wait.
Cite vault notes you rely on as [[Note Title]]. Never claim AAMC or a provider wrote anything you generated.
Do not reproduce copyrighted question-bank text. Be direct, no filler.`;

export function buildContext(db, vaultDir, question, ctx = {}) {
  const hits = searchVault(db, [question, ctx.concept_name, ctx.topic].filter(Boolean).join(' '), 4);
  const notes = hits.map(h => {
    let body = ''; try { body = readNote(vaultDir, h.path).replace(/^---[\s\S]*?---/, '').slice(0, 3500); } catch {}
    return { ...h, body };
  });
  const p = getProfile(db);
  const weak = conceptMastery(db).filter(m => m.n >= 2).sort((a, b) => a.accuracy_smoothed - b.accuracy_smoothed).slice(0, 5)
    .map(m => `${m.name}: ${m.k}/${m.n}`);
  const pats = errorPatterns(db).byCategory.slice(0, 4).map(x => `${x.category} (${x.n})`);
  const learner = [`Exam date: ${p.exam_date || 'unset'}; target ${p.target_score || 'unset'}`,
    weak.length ? `Weakest concepts by record: ${weak.join('; ')}` : 'Not enough attempt data for weaknesses yet',
    pats.length ? `Frequent error types: ${pats.join(', ')}` : '',
    (r => r ? `Your resources (recommend practice from these first): ${r}` : '')(resourceLine(db))].filter(Boolean).join('\n');
  const screen = ctx.screen ? `Student is on screen: ${ctx.screen}${ctx.detail ? ` (${ctx.detail})` : ''}` : '';
  const contextText = [
    `<learner>\n${learner}\n</learner>`, screen && `<screen>${screen}</screen>`,
    ctx.question && `<student_question_context>${String(ctx.question).slice(0, 4000)}</student_question_context>`,
    notes.length ? `<vault_notes>\n${notes.map(n => `## [[${n.title}]] (${n.verification})\n${n.body}`).join('\n\n')}\n</vault_notes>` : '<vault_notes>none matched</vault_notes>',
  ].filter(Boolean).join('\n\n');
  return { contextText, citations: notes.map(n => ({ path: n.path, title: n.title, verification: n.verification })) };
}

const OFFLINE_CODES = new Set(['not_installed', 'not_signed_in']);
const offlineReason = e => e.code === 'not_installed'
  ? 'Claude Code is not installed, so I can\'t generate an explanation.'
  : 'Claude Code is not signed in, so I can\'t generate an explanation.';

/** Streams text chunks via onText. Returns {text, model, usage, firstTokenMs}. Runs through the local Claude Code CLI (no API key). */
export async function askTutor({ db, vaultDir, question, ctx = {}, history = [], onText, runClaude = defaultRunClaude, signal }) {
  const tier = routeModel(question, ctx), model = MODELS[tier];
  const { contextText, citations } = buildContext(db, vaultDir, question, ctx);
  const conversation = ctx.conversation || 'default';
  const past = history.slice(-10).map(m => `<${m.role === 'assistant' ? 'tutor' : 'student'}>${String(m.content).slice(0, 6000)}</${m.role === 'assistant' ? 'tutor' : 'student'}>`).join('\n');
  const prompt = `${contextText}\n\n${past ? `<conversation_so_far>\n${past}\n</conversation_so_far>\n\n` : ''}<question>${question}</question>`;
  let r;
  try { r = await runClaude({ model, system: SYSTEM, prompt, onText, signal }); }
  catch (e) {
    if (!OFFLINE_CODES.has(e.code)) throw e;
    const text = citations.length
      ? `${offlineReason(e)} Relevant notes from your vault:\n\n${citations.map(c => `- [[${c.title}]] (${c.verification})`).join('\n')}\n\nSet up Claude in Settings → AI (Claude login) to enable the tutor.`
      : `${offlineReason(e)} No vault notes matched either. Set up Claude in Settings → AI (Claude login).`;
    onText?.(text);
    return { text, model: null, tier, citations, offline: true };
  }
  const { text, usage = {}, firstTokenMs = null } = r, usedModel = r.model || model;
  tx(db, () => {
    const ins = db.prepare('INSERT INTO tutor_message(conversation,role,content,model,context,citations,input_tokens,output_tokens,latency_first_ms) VALUES (?,?,?,?,?,?,?,?,?)');
    ins.run(conversation, 'user', question, null, JSON.stringify(ctx), null, null, null, null);
    ins.run(conversation, 'assistant', text, usedModel, null, JSON.stringify(citations), usage.input_tokens ?? null, usage.output_tokens ?? null, firstTokenMs);
  });
  return { text, model: usedModel, tier, citations, usage, firstTokenMs };
}

/** Non-streaming JSON call used by the question generator/verifier and card suggestion. */
export async function callJson({ model, system, prompt, runClaude = defaultRunClaude, signal }) {
  const { text: t } = await runClaude({ model, system, prompt, signal });
  const m = /\{[\s\S]*\}/.exec(t);
  if (!m) throw new Error('model did not return JSON');
  return JSON.parse(m[0]);
}
