// Learning-method experiments (lightweight). The tutor's final teaching turn uses one of four methods, chosen in rotation so every
// method gets used; each use is stored with the concept. Later, attempts on that concept made at least 2 days afterwards are the
// "delayed retrieval" measure. This is an observational comparison inside one learner: concepts differ in difficulty and nothing is
// randomised or tested for significance, so the card says what was measured and never claims a method "works".
export const METHODS = ['analogy', 'worked_example', 'diagram', 'mnemonic'];
export const METHOD_LABEL = { analogy: 'Analogy', worked_example: 'Worked example', diagram: 'Diagram description', mnemonic: 'Mnemonic' };
export const METHOD_PROMPT = {
  analogy: 'Explain the reason using one concrete everyday analogy, then say in one sentence where the analogy stops being accurate.',
  worked_example: 'Explain the reason through one short worked example with specific numbers or steps the student can follow.',
  diagram: 'Explain the reason by describing in words a simple diagram the student could sketch (what is drawn, the axes or arrows, and what each shows). Text only, no ASCII art.',
  mnemonic: 'Explain the reason, then give one short, memorable mnemonic for the key fact. The science must stay exact; do not bend facts to fit the mnemonic.',
};
export const DELAY_DAYS = 2;       // delayed retrieval = attempts at least this long after the teaching
export const MIN_CONCEPTS = 5;     // per method, before any number is shown
export const CLEAR_GAP = 0.10;     // smaller differences are reported as "no clear difference"

/** Concept the teaching is about, only if it is a real concept row (id, or an exact name match). */
export function resolveConcept(db, ctx = {}) {
  if (ctx.concept_id && db.prepare('SELECT 1 FROM concept WHERE id=?').get(String(ctx.concept_id))) return String(ctx.concept_id);
  const n = String(ctx.concept_name || '').trim();
  if (n) return db.prepare('SELECT id FROM concept WHERE lower(name)=lower(?)').get(n)?.id || null;
  return null;
}

/**
 * Rotation: prefer a method this concept has not been taught with; among those, the one used least overall (so counts stay balanced
 * across concepts); ties break in METHODS order. Once all four were used on the concept, the one used longest ago on it.
 */
export function pickMethod(db, concept_id) {
  const total = Object.fromEntries(METHODS.map(m => [m, 0])), mine = Object.fromEntries(METHODS.map(m => [m, null]));
  for (const r of db.prepare('SELECT method, count(*) n FROM method_use GROUP BY method').all()) total[r.method] = r.n;
  for (const r of db.prepare('SELECT method, max(taught_at) at FROM method_use WHERE concept_id=? GROUP BY method').all(concept_id)) mine[r.method] = r.at;
  const unused = METHODS.filter(m => mine[m] == null);
  if (unused.length) return unused.reduce((best, m) => total[m] < total[best] ? m : best, unused[0]);
  return METHODS.reduce((best, m) => mine[m] < mine[best] ? m : best, METHODS[0]);
}

export function recordMethodUse(db, concept_id, method, conversation = null) {
  if (!METHODS.includes(method)) throw new Error('unknown method');
  return db.prepare('INSERT INTO method_use(concept_id,method,conversation) VALUES (?,?,?)').run(concept_id, method, conversation).lastInsertRowid;
}

/** Per-method delayed-retrieval numbers, straight from method_use and question_attempt. */
export function methodReport(db) {
  const rows = db.prepare(`
    SELECT u.id, u.method, u.concept_id, u.taught_at,
      (SELECT count(*) FROM question_attempt a JOIN question_record q ON q.id=a.question_id
        WHERE q.concept_id=u.concept_id AND julianday(a.attempted_at) >= julianday(u.taught_at) + ?
          AND julianday(a.attempted_at) < coalesce((SELECT julianday(min(n.taught_at)) FROM method_use n WHERE n.concept_id=u.concept_id AND n.taught_at > u.taught_at), 1e9)) n,
      (SELECT coalesce(sum(a.correct),0) FROM question_attempt a JOIN question_record q ON q.id=a.question_id
        WHERE q.concept_id=u.concept_id AND julianday(a.attempted_at) >= julianday(u.taught_at) + ?
          AND julianday(a.attempted_at) < coalesce((SELECT julianday(min(n.taught_at)) FROM method_use n WHERE n.concept_id=u.concept_id AND n.taught_at > u.taught_at), 1e9)) k
    FROM method_use u`).all(DELAY_DAYS, DELAY_DAYS);
  const methods = METHODS.map(m => {
    const mine = rows.filter(r => r.method === m);
    // one number per concept (its delayed attempts pooled across the times it was taught this way), so no concept counts twice
    const by = new Map();
    for (const r of mine) { const c = by.get(r.concept_id) || { k: 0, n: 0 }; c.k += r.k; c.n += r.n; by.set(r.concept_id, c); }
    const measured = [...by.values()].filter(c => c.n > 0);
    const enough = measured.length >= MIN_CONCEPTS;
    return { method: m, label: METHOD_LABEL[m], times_used: mine.length, concepts_taught: by.size, concepts_measured: measured.length, delayed_attempts: measured.reduce((a, c) => a + c.n, 0),
      enough, need: MIN_CONCEPTS, delayed_accuracy: enough ? measured.reduce((a, c) => a + c.k / c.n, 0) / measured.length : null };
  });
  const ready = methods.filter(m => m.enough);
  let verdict = null;
  if (ready.length >= 2) {
    const s = [...ready].sort((a, b) => b.delayed_accuracy - a.delayed_accuracy), gap = s[0].delayed_accuracy - s[1].delayed_accuracy;
    verdict = gap >= CLEAR_GAP
      ? `So far ${s[0].label} has the highest delayed accuracy, ${Math.round(gap * 100)} points above the next. That is a pattern in your own records, not proof: concepts differ in difficulty and nothing was randomised.`
      : 'No clear difference between the methods that have enough data (under 10 points apart).';
  }
  return { ready: ready.length >= 2, verdict, methods, delay_days: DELAY_DAYS, min_concepts: MIN_CONCEPTS,
    message: ready.length >= 2 ? null : 'Not enough data yet.',
    explain: `Each concept the tutor teaches is explained with one of four methods in rotation. Attempts you log on that concept at least ${DELAY_DAYS} days later are the delayed check. Numbers appear for a method after ${MIN_CONCEPTS} concepts with such attempts, and a comparison only when two methods have that.` };
}
