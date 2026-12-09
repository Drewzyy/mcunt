import { test } from 'node:test';
import assert from 'node:assert/strict';
import os from 'node:os';
import fs from 'node:fs';
import path from 'node:path';
import { openDb } from '../server/db.js';
import { seedCurriculum } from '../server/engine/curriculum.js';
import * as S from '../server/engine/services.js';
import { createDrill, parseQuestion } from '../server/engine/drill.js';
import { createApp } from '../server/app.js';

const q = (answer = 'B') => JSON.stringify({ stem: 'Which statement about the enzyme is correct in this setup?', choices: { A: 'one', B: 'two', C: 'three', D: 'four' }, answer, explanation: 'Because two is right and the others are traps.' });
const setup = () => {
  const db = openDb(':memory:'); seedCurriculum(db);
  const ids = db.prepare('SELECT id FROM concept ORDER BY id LIMIT 3').all().map(r => r.id);
  // ids[0] is weakest (0/4), ids[1] weak (1/3), ids[2] untouched
  for (let i = 0; i < 4; i++) S.recordAttempt(db, { source: 'manual', concept_id: ids[0], correct: false });
  for (let i = 0; i < 3; i++) S.recordAttempt(db, { source: 'manual', concept_id: ids[1], correct: i === 0 });
  return { db, ids };
};
const fakeRun = (log = []) => async (prompt, opts) => { log.push({ prompt, opts }); return { text: q('B'), provider: 'fake' }; };

test('weak concepts come from stored attempts, weakest first; untouched ones are excluded', () => {
  const { db, ids } = setup();
  const w = createDrill(db, { run: fakeRun() }).weak();
  assert.deepEqual(w.map(x => x.concept_id), [ids[0], ids[1]]);
  assert.equal(w[0].attempts, 4);
});

test('parseQuestion validates strictly', () => {
  assert.equal(parseQuestion('```json\n' + q('c') + '\n```').answer, 'C');
  assert.equal(parseQuestion(q('Answer: C')).answer, 'C');
  assert.throws(() => parseQuestion('nope'));
  assert.throws(() => parseQuestion(JSON.stringify({ stem: 'a long enough stem here', choices: { A: 'x', B: 'y', C: 'z' }, answer: 'A', explanation: 'long enough text' })));
  assert.throws(() => parseQuestion(q('E')));
  assert.throws(() => parseQuestion(JSON.stringify({ stem: 'a long enough stem here', choices: { A: 'x', B: 'x', C: 'z', D: 'w' }, answer: 'A', explanation: 'long enough text' })), /distinct/);
});

test('invalid JSON is retried once with the reason; second failure surfaces an error', async () => {
  const { db } = setup(); const prompts = [];
  let n = 0;
  const run = async p => { prompts.push(p); return { text: n++ === 0 ? 'garbage' : q() }; };
  const d = createDrill(db, { run });
  const st = await d.start({});
  assert.ok(st.question); assert.equal(prompts.length, 2); assert.match(prompts[1], /rejected/);
  const bad = createDrill(db, { run: async () => ({ text: 'still garbage' }) });
  await assert.rejects(() => bad.start({}), /valid question/);
});

test('ladder: correct steps up, miss steps down with explanation; answer is hidden until answered', async () => {
  const { db, ids } = setup(); const log = [];
  const d = createDrill(db, { run: fakeRun(log) });
  let st = await d.start({});
  assert.equal(st.concept.id, ids[0]); assert.equal(st.level, 1);
  assert.equal(JSON.stringify(st).includes('explanation'), false); assert.equal('answer' in st.question, false);
  st = await d.answer({ choice: 'B' }); assert.equal(st.result.correct, true); assert.equal(st.result.explanation, null); assert.equal(st.level, 2);
  st = await d.answer({ choice: 'B' }); assert.equal(st.level, 3);
  st = await d.answer({ choice: 'A' }); assert.equal(st.result.correct, false); assert.match(st.result.explanation, /traps/); assert.equal(st.level, 2);
  assert.match(log.at(-1).prompt, /level 2 of 5/);
  st = await d.answer({ choice: 'A' }); assert.equal(st.level, 1);
  st = await d.answer({ choice: 'A' }); assert.equal(st.level, 1, 'floor at 1');
  await assert.rejects(() => d.answer({ choice: 'Z' }), /choice must be/);
});

test('mastery: 2 consecutive correct at level 5, then auto-advance; a miss at 5 resets the streak', async () => {
  const { db, ids } = setup();
  const d = createDrill(db, { run: fakeRun() });
  await d.start({});
  for (let i = 0; i < 4; i++) await d.answer({ choice: 'B' }); // 1->5
  let st = await d.state(); assert.equal(st.level, 5);
  st = await d.answer({ choice: 'B' }); assert.equal(st.result.mastered_concept, false); assert.equal(st.level, 5); assert.equal(st.streak_at_max, 1);
  st = await d.answer({ choice: 'C' }); assert.equal(st.level, 4); assert.equal(st.streak_at_max, 0);
  st = await d.answer({ choice: 'B' }); assert.equal(st.level, 5);
  await d.answer({ choice: 'B' });
  st = await d.answer({ choice: 'B' });
  assert.equal(st.result.mastered_concept, true); assert.deepEqual(st.mastered, [ids[0]]);
  assert.equal(st.concept.id, ids[1]); assert.equal(st.level, 1); assert.equal(st.result.advanced_to.id, ids[1]);
  // finish the second concept: session ends
  for (let i = 0; i < 4; i++) await d.answer({ choice: 'B' });
  await d.answer({ choice: 'B' });
  st = await d.answer({ choice: 'B' });
  assert.equal(st.done, true); assert.equal(st.question, null); assert.deepEqual(st.mastered, [ids[0], ids[1]]);
  await assert.rejects(async () => d.answer({ choice: 'A' }), /No drill in progress/);
});

test('attempts are persisted and drive the stats', async () => {
  const { db, ids } = setup();
  const d = createDrill(db, { run: fakeRun() });
  await d.start({ concept: ids[2] });
  await d.answer({ choice: 'B' }); await d.answer({ choice: 'A' });
  const rows = db.prepare('SELECT concept_id, level, correct, attempted_at FROM drill_attempt ORDER BY id').all();
  assert.equal(rows.length, 2);
  assert.deepEqual(rows.map(r => [r.concept_id, r.level, r.correct]), [[ids[2], 1, 1], [ids[2], 2, 0]]);
  assert.ok(rows[0].attempted_at);
  const s = d.stats()[0]; assert.equal(s.attempts, 2); assert.equal(s.correct, 1); assert.equal(s.highest_level, 2);
  assert.equal(db.prepare('SELECT count(*) n FROM question_attempt').get().n, 7, 'drills do not touch real-question attempts');
  // state survives a new drill object over the same db (restart)
  const st = await createDrill(db, { run: fakeRun() }).state(); assert.equal(st.concept.id, ids[2]);
});

test('start with nothing weak and no concept is a clear error', async () => {
  const db = openDb(':memory:'); seedCurriculum(db);
  await assert.rejects(() => createDrill(db, { run: fakeRun() }).start({}), /No weak concepts/);
});

test('HTTP routes with a fake AI', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'drill-'));
  const app = createApp({ dataDir: dir, dbFile: ':memory:', vaultDir: dir, claude: { run: async () => ({ text: q('B') }), status: async () => ({}) } });
  await new Promise(r => app.server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${app.server.address().port}`;
  const call = (m, p, body) => fetch(base + p, { method: m, headers: { 'x-ascend-token': app.token, 'content-type': 'application/json' }, body: body && JSON.stringify(body) }).then(async r => ({ status: r.status, j: await r.json() }));
  try {
    assert.equal((await call('POST', '/api/drill/start', {})).status, 400);
    const cid = (await call('GET', '/api/curriculum')).j[0].concepts[0].id;
    const s = await call('POST', '/api/drill/start', { concept: cid });
    assert.equal(s.status, 200); assert.equal(s.j.question.level, 1);
    assert.equal((await call('GET', '/api/drill/state')).j.concept.id, cid);
    const a = await call('POST', '/api/drill/answer', { choice: 'B' });
    assert.equal(a.j.result.correct, true); assert.equal(a.j.level, 2);
    const w = await call('GET', '/api/drill/weak'); assert.equal(w.j.stats[0].attempts, 1);
  } finally { app.server.close(); }
});
