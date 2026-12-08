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
