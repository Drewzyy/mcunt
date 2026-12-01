// AI tutor: retrieval from the vault index + learner context, model routing, streaming.
import { searchVault, readNote } from './vault.js';
import { conceptMastery, errorPatterns, getProfile } from './services.js';
import { tx } from '../db.js';

export const MODELS = {
  fast: process.env.ASCEND_MODEL_FAST || 'claude-haiku-5-5',
  standard: process.env.ASCEND_MODEL_STANDARD || 'claude-sonnet-5-5',
  deep: process.env.ASCEND_MODEL_DEEP || 'claude-opus-5-5',
};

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
    pats.length ? `Frequent error types: ${pats.join(', ')}` : ''].filter(Boolean).join('\n');
  const screen = ctx.screen ? `Student is on screen: ${ctx.screen}${ctx.detail ? ` (${ctx.detail})` : ''}` : '';
  const contextText = [
    `<learner>\n${learner}\n</learner>`, screen && `<screen>${screen}</screen>`,
    ctx.question && `<student_question_context>${String(ctx.question).slice(0, 4000)}</student_question_context>`,
    notes.length ? `<vault_notes>\n${notes.map(n => `## [[${n.title}]] (${n.verification})\n${n.body}`).join('\n\n')}\n</vault_notes>` : '<vault_notes>none matched</vault_notes>',
  ].filter(Boolean).join('\n\n');
  return { contextText, citations: notes.map(n => ({ path: n.path, title: n.title, verification: n.verification })) };
}

/** Streams text chunks via onText. Returns {text, model, usage, firstTokenMs}. */
export async function askTutor({ db, vaultDir, question, ctx = {}, history = [], onText, apiKey = process.env.ANTHROPIC_API_KEY, fetchImpl = fetch }) {
  const tier = routeModel(question, ctx), model = MODELS[tier];
  const { contextText, citations } = buildContext(db, vaultDir, question, ctx);
  const conversation = ctx.conversation || 'default';
  const t0 = Date.now();
  if (!apiKey) {
    const text = citations.length
      ? `No Anthropic API key is configured, so I can't generate an explanation. Relevant notes from your vault:\n\n${citations.map(c => `- [[${c.title}]] (${c.verification})`).join('\n')}\n\nAdd a key in Settings → AI to enable the tutor.`
      : 'No Anthropic API key is configured and no vault notes matched. Add a key in Settings → AI.';
    onText?.(text);
    return { text, model: null, tier, citations, offline: true };
  }
  const messages = [...history.slice(-10), { role: 'user', content: `${contextText}\n\n<question>${question}</question>` }];
  const res = await fetchImpl('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model, max_tokens: tier === 'deep' ? 4000 : 1800, stream: true,
      system: [{ type: 'text', text: SYSTEM, cache_control: { type: 'ephemeral' } }], messages }),
  });
  if (!res.ok) throw new Error(`Anthropic API ${res.status}: ${(await res.text()).slice(0, 300)}`);
  let text = '', firstTokenMs = null, usage = {}, buf = '';
  const dec = new TextDecoder();
  for await (const chunk of res.body) {
    buf += dec.decode(chunk, { stream: true });
    let i;
    while ((i = buf.indexOf('\n\n')) >= 0) {
      const evt = buf.slice(0, i); buf = buf.slice(i + 2);
      const data = evt.split('\n').find(l => l.startsWith('data: '))?.slice(6);
      if (!data) continue;
      let j; try { j = JSON.parse(data); } catch { continue; }
      if (j.type === 'message_start') usage.input_tokens = j.message?.usage?.input_tokens;
      if (j.type === 'content_block_delta' && j.delta?.type === 'text_delta') {
        if (firstTokenMs == null) firstTokenMs = Date.now() - t0;
        text += j.delta.text; onText?.(j.delta.text);
      }
      if (j.type === 'message_delta') usage.output_tokens = j.usage?.output_tokens;
      if (j.type === 'error') throw new Error(j.error?.message || 'stream error');
    }
  }
  tx(db, () => {
    const ins = db.prepare('INSERT INTO tutor_message(conversation,role,content,model,context,citations,input_tokens,output_tokens,latency_first_ms) VALUES (?,?,?,?,?,?,?,?,?)');
    ins.run(conversation, 'user', question, null, JSON.stringify(ctx), null, null, null, null);
    ins.run(conversation, 'assistant', text, model, null, JSON.stringify(citations), usage.input_tokens ?? null, usage.output_tokens ?? null, firstTokenMs);
  });
  return { text, model, tier, citations, usage, firstTokenMs };
}

/** Non-streaming JSON call used by the question generator/verifier. */
export async function callJson({ model, system, prompt, apiKey = process.env.ANTHROPIC_API_KEY, fetchImpl = fetch, maxTokens = 3000 }) {
  if (!apiKey) throw Object.assign(new Error('ANTHROPIC_API_KEY not configured'), { status: 412 });
  const res = await fetchImpl('https://api.anthropic.com/v1/messages', {
    method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model, max_tokens: maxTokens, system, messages: [{ role: 'user', content: prompt }] }),
  });
  if (!res.ok) throw new Error(`Anthropic API ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const j = await res.json();
  const t = j.content.filter(c => c.type === 'text').map(c => c.text).join('');
  const m = /\{[\s\S]*\}/.exec(t);
  if (!m) throw new Error('model did not return JSON');
  return JSON.parse(m[0]);
}
