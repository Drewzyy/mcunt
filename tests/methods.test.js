import { test } from 'node:test';
import assert from 'node:assert/strict';
import { openDb } from '../server/db.js';
import { seedCurriculum } from '../server/engine/curriculum.js';
import * as S from '../server/engine/services.js';
import * as LM from '../server/engine/methods.js';
import { askTutor } from '../server/engine/tutor.js';

const fresh = () => { const db = openDb(':memory:'); seedCurriculum(db); return db; };
const CONCEPTS = ['glycolysis', 'citric-acid-cycle', 'transcription', 'translation', 'dna-replication', 'memory', 'language', 'emotion', 'attention', 'vision', 'enzyme-inhibition', 'capacitors'];
const use = (db, concept, method, taught_at) => db.prepare('INSERT INTO method_use(concept_id,method,taught_at) VALUES (?,?,?)').run(concept, method, taught_at);
const att = (db, concept, correct, at) => S.recordAttempt(db, { source: 'manual', concept_id: concept, correct, confidence: 3, attempted_at: at });
const u = c => ({ role: 'user', content: c }), a = c => ({ role: 'assistant', content: c });

test('concept resolution: a real id or an exact name; anything else means no record', () => {
  const db = fresh();
  assert.equal(LM.resolveConcept(db, { concept_id: 'glycolysis' }), 'glycolysis');
  assert.equal(LM.resolveConcept(db, { concept_name: 'Citric acid cycle' }), 'citric-acid-cycle');
  assert.equal(LM.resolveConcept(db, { concept_id: 'nope', concept_name: 'also nope' }), null);
  assert.equal(LM.resolveConcept(db, {}), null);
});

test('rotation: every method is used before one repeats on a concept, and counts stay balanced across concepts', () => {
  const db = fresh();
  const seen = [];
  for (let i = 0; i < 4; i++) { const m = LM.pickMethod(db, 'glycolysis'); seen.push(m); LM.recordMethodUse(db, 'glycolysis', m); }
  assert.deepEqual([...seen].sort(), [...LM.METHODS].sort());
  // a fresh concept gets the globally least-used method (all tied -> METHODS order)
  assert.equal(LM.pickMethod(db, 'memory'), 'analogy');
  LM.recordMethodUse(db, 'memory', 'analogy'); LM.recordMethodUse(db, 'language', 'worked_example');
  assert.equal(LM.pickMethod(db, 'emotion'), 'diagram');  // analogy x2, worked_example x2, diagram x1 (tied with mnemonic x1; METHODS order) 
  // all four used on a concept: the one used longest ago comes round again
  const db2 = fresh();
  LM.METHODS.forEach((m, i) => use(db2, 'memory', m, `2026-11-0${i + 1} 10:00:00`));
  assert.equal(LM.pickMethod(db2, 'memory'), 'analogy');
  assert.throws(() => LM.recordMethodUse(db, 'memory', 'osmosis'), /unknown method/);
});

test('the tutor: final turn on a known concept uses a method, tells the model which, and records it; earlier stages and unknown concepts record nothing', async () => {
  const db = fresh();
  const calls = [];
  const runClaude = async o => { calls.push(o); return { text: 'Answer. Reason. Retrieval question?', model: 'm', usage: {} }; };
  const ctx = { concept_name: 'Glycolysis' };
  const r1 = await askTutor({ db, vaultDir: '/nonexistent', question: 'Teach me glycolysis', ctx, history: [], runClaude });
  assert.equal(r1.teaching.stage, 'ask'); assert.equal(r1.method, null);
  assert.doesNotMatch(calls[0].system, /METHOD for the explanation/);
  const r2 = await askTutor({ db, vaultDir: '/nonexistent', question: 'Just tell me', ctx, history: [u('Teach me glycolysis'), a('what do you think?')], runClaude });
  assert.equal(r2.teaching.stage, 'final'); assert.equal(r2.method, 'analogy');
  assert.match(calls[1].system, /METHOD for the explanation in this turn: Explain the reason using one concrete everyday analogy/);
  const rows = db.prepare('SELECT concept_id, method FROM method_use').all();
  assert.deepEqual(rows.map(r => ({ ...r })), [{ concept_id: 'glycolysis', method: 'analogy' }]);
  const r3 = await askTutor({ db, vaultDir: '/nonexistent', question: 'Just tell me', ctx: { concept_name: 'not a concept' }, history: [u('Teach me x'), a('hm')], runClaude });
  assert.equal(r3.method, null); assert.equal(db.prepare('SELECT count(*) n FROM method_use').get().n, 1);
  // offline (no Claude): nothing is recorded
  const off = await askTutor({ db, vaultDir: '/nonexistent', question: 'Just tell me', ctx, history: [u('Teach me glycolysis'), a('hm')], runClaude: async () => { throw Object.assign(new Error('x'), { code: 'not_signed_in' }); } });
  assert.equal(off.offline, true); assert.equal(db.prepare('SELECT count(*) n FROM method_use').get().n, 1);
});

test('delayed retrieval: only attempts at least 2 days after teaching count, and only until the concept is taught again', () => {
  const db = fresh();
  use(db, 'glycolysis', 'analogy', '2026-11-01 10:00:00');
  att(db, 'glycolysis', 1, '2026-11-01T12:00:00Z');   // same day: not delayed
  att(db, 'glycolysis', 0, '2026-11-02T09:00:00Z');   // 23 h: not delayed
  att(db, 'glycolysis', 1, '2026-11-03T11:00:00Z');   // 2 d 1 h: counts
  att(db, 'glycolysis', 1, '2026-11-10T11:00:00Z');   // counts
  use(db, 'glycolysis', 'mnemonic', '2026-11-12 10:00:00'); // taught again: later attempts belong to the new method
  att(db, 'glycolysis', 0, '2026-11-20T11:00:00Z');
  const r = LM.methodReport(db), an = r.methods.find(m => m.method === 'analogy'), mn = r.methods.find(m => m.method === 'mnemonic');
  assert.equal(an.delayed_attempts, 2); assert.equal(an.concepts_measured, 1); assert.equal(mn.delayed_attempts, 1);
  assert.equal(an.times_used, 1);
});

test('"What works for you": no numbers before 5 concepts per method, no comparison before two methods qualify', () => {
  const db = fresh();
  let r = LM.methodReport(db);
  assert.equal(r.ready, false); assert.equal(r.message, 'Not enough data yet.'); assert.equal(r.verdict, null);
  assert.ok(r.methods.every(m => m.delayed_accuracy === null && m.enough === false));
  // 4 concepts with delayed attempts for analogy: still no numbers
  CONCEPTS.slice(0, 4).forEach((c, i) => { use(db, c, 'analogy', '2026-10-01 10:00:00'); att(db, c, 1, '2026-10-10T10:00:00Z'); });
  r = LM.methodReport(db);
  assert.equal(r.methods.find(m => m.method === 'analogy').concepts_measured, 4);
  assert.equal(r.methods.find(m => m.method === 'analogy').delayed_accuracy, null);
  // the 5th concept: analogy gets a number, but one method alone is not a comparison
  use(db, CONCEPTS[4], 'analogy', '2026-10-01 10:00:00'); att(db, CONCEPTS[4], 0, '2026-10-10T10:00:00Z');
  r = LM.methodReport(db);
  assert.equal(r.methods.find(m => m.method === 'analogy').delayed_accuracy, 0.8); assert.equal(r.ready, false); assert.equal(r.verdict, null);
  // a concept taught but never tested later does not count as measured
  use(db, CONCEPTS[5], 'mnemonic', '2026-10-01 10:00:00');
  assert.equal(LM.methodReport(db).methods.find(m => m.method === 'mnemonic').concepts_measured, 0);
});

test('comparison: a clear gap is described as a pattern in your records, a small gap as no clear difference; accuracy is per concept, not per attempt', () => {
  const db = fresh();
  // analogy: 5 concepts, all correct; worked_example: 5 concepts, 2 of 5 correct
  CONCEPTS.slice(0, 5).forEach(c => { use(db, c, 'analogy', '2026-10-01 10:00:00'); att(db, c, 1, '2026-10-10T10:00:00Z'); });
  CONCEPTS.slice(5, 10).forEach((c, i) => { use(db, c, 'worked_example', '2026-10-01 10:00:00'); att(db, c, i < 2 ? 1 : 0, '2026-10-10T10:00:00Z'); });
  let r = LM.methodReport(db);
  assert.equal(r.ready, true); assert.equal(r.message, null);
  assert.equal(r.methods.find(m => m.method === 'analogy').delayed_accuracy, 1); assert.equal(r.methods.find(m => m.method === 'worked_example').delayed_accuracy, 0.4);
  assert.match(r.verdict, /Analogy has the highest delayed accuracy, 60 points above/); assert.match(r.verdict, /not proof/); assert.match(r.verdict, /nothing was randomised/);
  // many attempts on one analogy concept do not outweigh the others (equal weight per concept)
  for (let i = 0; i < 20; i++) att(db, CONCEPTS[0], 0, '2026-10-11T10:00:00Z');
  assert.ok(Math.abs(LM.methodReport(db).methods.find(m => m.method === 'analogy').delayed_accuracy - (1 / 21 + 4) / 5) < 1e-9);
  const db2 = fresh();
  CONCEPTS.slice(0, 5).forEach((c, i) => { use(db2, c, 'analogy', '2026-10-01 10:00:00'); att(db2, c, i < 4 ? 1 : 0, '2026-10-10T10:00:00Z'); });
  CONCEPTS.slice(5, 10).forEach((c, i) => { use(db2, c, 'diagram', '2026-10-01 10:00:00'); att(db2, c, i < 4 ? 1 : 0, '2026-10-10T10:00:00Z'); });
  r = LM.methodReport(db2);
  assert.equal(r.ready, true); assert.match(r.verdict, /No clear difference/); assert.doesNotMatch(r.verdict, /highest/);
});
