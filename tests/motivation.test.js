import { test } from 'node:test';
import assert from 'node:assert/strict';
import { openDb } from '../server/db.js';
import { seedCurriculum } from '../server/engine/curriculum.js';
import * as S from '../server/engine/services.js';
import { motivation } from '../server/engine/motivation.js';

test('empty db gives zeros and nulls, no invented wins', () => {
  const db = openDb(':memory:'); seedCurriculum(db);
  const m = motivation(db);
  assert.equal(m.this_week.questions, 0); assert.equal(m.this_week.accuracy, null);
  assert.equal(m.best_day, null); assert.deepEqual(m.wins, []);
  assert.match(m.next, /No questions logged today/);
});

test('counts come from stored attempts', () => {
  const db = openDb(':memory:'); seedCurriculum(db);
  const cid = db.prepare('SELECT id FROM concept LIMIT 1').get().id;
  for (let i = 0; i < 4; i++) S.recordAttempt(db, { source: 'manual', concept_id: cid, correct: i < 3 });
  const m = motivation(db);
  assert.equal(m.today.questions, 4); assert.equal(m.this_week.questions, 4); assert.equal(m.this_week.accuracy, 75);
  assert.equal(m.best_day.n, 4);
  assert.ok(m.wins.some(w => /best question day/.test(w)));
});

test('evening study counts on the local day, not the UTC day', () => {
  const prev = process.env.TZ; process.env.TZ = 'America/Los_Angeles';
  try {
    const db = openDb(':memory:'); seedCurriculum(db);
    const cid = db.prepare('SELECT id FROM concept LIMIT 1').get().id;
    const evening = new Date(2026, 11, 8, 22, 30); // 10:30pm local = next day in UTC
    const id = S.recordAttempt(db, { source: 'manual', concept_id: cid, correct: true });
    db.prepare('UPDATE question_attempt SET attempted_at=?').run(evening.toISOString());
    const m = motivation(db, evening);
    assert.equal(m.today.questions, 1);
    assert.equal(m.best_day.d, S.today(evening));
    assert.equal(m.streak, 1);
  } finally { if (prev === undefined) delete process.env.TZ; else process.env.TZ = prev; }
});
