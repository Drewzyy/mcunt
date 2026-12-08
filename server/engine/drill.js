// End-of-day weak-topic drill. Weak concepts come from stored question attempts; questions are written fresh by the AI (never qbank text)
// on a 1-5 difficulty ladder. Correct -> up one level, miss -> down one level + a short explanation. Two correct in a row at level 5
// = concept mastered for this session, then the drill moves on to the next weak concept. Every answer is stored in drill_attempt.
import crypto from 'node:crypto';
import { getMeta, setMeta } from '../db.js';
import { ValidationError, conceptMastery } from './services.js';

const need = (c, m) => { if (!c) throw new ValidationError(m); };
export const MAX_LEVEL = 5, MIN_LEVEL = 1, MASTERY_STREAK = 2;
const KEY = 'drill_session';
const LEVELS = {
  1: 'foundation recall: a single definition or fact, one step, no passage',
  2: 'basic application: apply one principle to a simple, concrete scenario',
  3: 'two-step reasoning: combine two ideas in a short experimental or clinical scenario',
  4: 'MCAT-style passage question: 2-3 sentence experimental setup with data described in words, requiring inference',
  5: 'hardest MCAT passage style: a 4-6 sentence passage with an experiment, a twist or confound, and integration of more than one concept; plausible distractors',
};
const SYSTEM = 'You are an MCAT item writer. Write ONE original multiple-choice question from scratch. Never reproduce or paraphrase real exam or question-bank text. Be scientifically exact; exactly one choice is correct. Return only a JSON object, no prose, no code fences.';

/** Strict validation of the model's JSON. Returns the clean question or throws with a reason (fed back on the retry). */
export function parseQuestion(text) {
  const m = /\{[\s\S]*\}/.exec(String(text || ''));
  need(m, 'no JSON object found');
  let j; try { j = JSON.parse(m[0]); } catch { throw new ValidationError('invalid JSON'); }
  const stem = typeof j.stem === 'string' ? j.stem.trim() : '';
  need(stem.length >= 15, 'stem missing or too short');
  let ch = j.choices;
  if (Array.isArray(ch)) ch = Object.fromEntries(ch.slice(0, 4).map((c, i) => ['ABCD'[i], c]));
  need(ch && typeof ch === 'object', 'choices must be an object with keys A-D');
  const choices = {};
  for (const k of ['A', 'B', 'C', 'D']) {
    const v = typeof ch[k] === 'string' ? ch[k].trim() : '';
    need(v, `choice ${k} missing`); choices[k] = v;
  }
  need(new Set(Object.values(choices).map(v => v.toLowerCase())).size === 4, 'choices must be distinct');
  const answer = String(j.answer ?? '').trim().toUpperCase().slice(0, 1);
  need('ABCD'.includes(answer) && answer, 'answer must be A, B, C or D');
  const explanation = typeof j.explanation === 'string' ? j.explanation.trim() : '';
  need(explanation.length >= 10, 'explanation missing');
  return { stem, choices, answer, explanation };
}

export function createDrill(db, { run, tier = 'standard' } = {}) {
  const load = () => { try { return JSON.parse(getMeta(db, KEY) || 'null'); } catch { return null; } };
  const save = s => setMeta(db, KEY, JSON.stringify(s));
  const conceptRow = id => db.prepare('SELECT c.id, c.name, t.name topic, t.section FROM concept c JOIN topic t ON t.id=c.topic_id WHERE c.id=?').get(id);

  const drillStats = id => db.prepare(`SELECT count(*) attempts, coalesce(sum(correct),0) correct, coalesce(max(level),0) highest_level, coalesce(sum(mastered),0) times_mastered
    FROM drill_attempt WHERE concept_id=?`).get(id);

  /** Weak concepts from stored real-question attempts: >=3 attempts & smoothed accuracy <0.6, or >=2 & <0.5 (same bar as media/Rebuild). Weakest first. */
  function weak({ limit = 10 } = {}) {
    return conceptMastery(db).filter(m => (m.n >= 3 && m.accuracy_smoothed < 0.6) || (m.n >= 2 && m.accuracy_smoothed < 0.5))
      .sort((a, b) => a.accuracy_smoothed - b.accuracy_smoothed).slice(0, limit)
      .map(m => ({ concept_id: m.id, name: m.name, topic_id: m.topic_id, section: m.section, attempts: m.n, correct: m.k,
        accuracy: m.raw_accuracy, accuracy_smoothed: m.accuracy_smoothed, drill: drillStats(m.id) }));
  }

  async function generate(concept, level) {
    need(run, 'AI is not available');
    const base = `Concept: ${concept.name} (${concept.topic}, ${concept.section || 'MCAT'})\nDifficulty level ${level} of 5 (${LEVELS[level]}).\nReturn {"stem": string, "choices": {"A": string, "B": string, "C": string, "D": string}, "answer": "A"|"B"|"C"|"D", "explanation": string (2-3 sentences: why the answer is right and the common trap)}.`;
    let why = null;
    for (let i = 0; i < 2; i++) {
      const prompt = why ? `${base}\nYour previous reply was rejected (${why}). Return strictly valid JSON in the exact shape above.` : base;
      try {
        const r = await run(prompt, { tier, system: SYSTEM });
        return { ...parseQuestion(r?.text ?? r), provider: r?.provider || null };
      } catch (e) { why = e.message; if (e.code === 'not_installed' || e.code === 'not_signed_in') throw e; }
    }
    throw Object.assign(new Error(`The AI did not return a valid question (${why}).`), { status: 502 });
  }

  /** Make sure the active session has a pending question. */
  async function ensureQuestion(s) {
    if (s.done || s.pending) return s;
    const q = await generate(conceptRow(s.concept_id), s.level);
    s.pending = { ...q, level: s.level, concept_id: s.concept_id, issued_at: new Date().toISOString() };
    save(s); return s;
  }

  // The answer and explanation stay server-side until the question is answered.
  const view = (s, extra = {}) => {
    if (!s) return { active: false, session: null };
    const c = s.concept_id ? conceptRow(s.concept_id) : null;
    return { active: !s.done, session_id: s.id, done: !!s.done,
      concept: c && { id: c.id, name: c.name, topic: c.topic, section: c.section }, level: s.level, max_level: MAX_LEVEL,
      streak_at_max: s.streak, mastery_streak_needed: MASTERY_STREAK, mastered: s.mastered, queue: s.queue,
      answered: s.answered, correct: s.correct_n,
      question: s.pending ? { level: s.pending.level, stem: s.pending.stem, choices: s.pending.choices } : null, ...extra };
  };

  async function start({ concept } = {}) {
    let queue;
    if (concept) { need(conceptRow(concept), 'unknown concept'); queue = [concept, ...weak().map(w => w.concept_id).filter(id => id !== concept)]; }
    else queue = weak().map(w => w.concept_id);
    need(queue.length, 'No weak concepts yet. Log more question attempts, or pick a concept to drill.');
    const s = { id: crypto.randomUUID(), started_at: new Date().toISOString(), concept_id: queue[0], queue: queue.slice(1), level: MIN_LEVEL, streak: 0,
      mastered: [], answered: 0, correct_n: 0, pending: null, done: false };
    await ensureQuestion(s);
    return view(s);
  }

  async function state() {
    const s = load();
    if (!s) return view(null);
    if (!s.done && !s.pending) { try { await ensureQuestion(s); } catch (e) { return view(s, { error: e.message }); } }
    return view(s);
  }

  async function answer({ choice, seconds } = {}) {
    const s = load();
    need(s && !s.done, 'No drill in progress. Start one first.');
    need(s.pending, 'No question is waiting; fetch the state to get one.');
    const pick = String(choice ?? '').trim().toUpperCase();
    need(['A', 'B', 'C', 'D'].includes(pick), 'choice must be A, B, C or D');
    const p = s.pending, correct = pick === p.answer;
    const atMax = p.level === MAX_LEVEL;
    s.streak = correct && atMax ? s.streak + 1 : 0;
    const mastered = s.streak >= MASTERY_STREAK;
    db.prepare('INSERT INTO drill_attempt(session_id,concept_id,level,correct,chosen,answer,mastered,stem,explanation) VALUES (?,?,?,?,?,?,?,?,?)')
      .run(s.id, p.concept_id, p.level, correct ? 1 : 0, pick, p.answer, mastered ? 1 : 0, p.stem, p.explanation);
    s.answered++; if (correct) s.correct_n++;
    const result = { correct, chosen: pick, answer: p.answer, level: p.level, mastered_concept: mastered,
      explanation: correct ? null : p.explanation, ...(seconds ? { seconds: +seconds } : {}) };
    const prevConcept = conceptRow(p.concept_id);
    s.pending = null;
    if (mastered) {
      s.mastered.push(p.concept_id);
      const next = s.queue.shift();
      if (next) { s.concept_id = next; s.level = MIN_LEVEL; s.streak = 0; } else { s.done = true; }
    } else s.level = correct ? Math.min(MAX_LEVEL, p.level + 1) : Math.max(MIN_LEVEL, p.level - 1);
    save(s);
    result.advanced_to = mastered && !s.done ? { id: s.concept_id, name: conceptRow(s.concept_id).name } : null;
    result.mastered_name = mastered ? prevConcept.name : null;
    let next = null;
    if (!s.done) { try { await ensureQuestion(s); } catch (e) { result.next_error = e.message; } }
    return { result, ...view(s) };
  }

  /** Mastery stats from stored drill records. */
  function stats() {
    return db.prepare(`SELECT d.concept_id, c.name, count(*) attempts, sum(d.correct) correct, max(d.level) highest_level, sum(d.mastered) times_mastered, max(d.attempted_at) last_at
      FROM drill_attempt d JOIN concept c ON c.id=d.concept_id GROUP BY d.concept_id ORDER BY last_at DESC`).all();
  }

  return { weak, start, state, answer, stats, generate };
}
