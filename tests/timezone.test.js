// Separate file: node:test runs each file in its own process, so TZ applies before any Date is created.
process.env.TZ = 'America/New_York';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { openDb } from '../server/db.js';
import { seedCurriculum } from '../server/engine/curriculum.js';
import { today, streakInfo } from '../server/engine/services.js';
import { importCommandCenter, planToday, setItemDone } from '../server/engine/plan.js';

const FIXTURE = fs.readFileSync(new URL('./fixtures/command-center.html', import.meta.url), 'utf8');

test('"today" is the local date, not UTC (9pm Eastern on Dec 30 is still Dec 30)', () => {
  const eveningET = new Date('2026-12-31T02:00:00Z'); // Dec 30, 21:00 in New York
  assert.equal(today(eveningET), '2026-12-30');
  const db = openDb(':memory:'); seedCurriculum(db);
  importCommandCenter(db, FIXTURE, {});
  const t = planToday(db, null, eveningET);
  assert.equal(t.day.date, '2026-12-30');
  assert.equal(t.rollovers.length, 0);
});

test('checking off plan items counts toward the streak', () => {
  const db = openDb(':memory:'); seedCurriculum(db);
  importCommandCenter(db, FIXTURE, {});
  setItemDone(db, db.prepare('SELECT id FROM plan_item LIMIT 1').get().id, true);
  assert.equal(streakInfo(db).streak, 1);
});
