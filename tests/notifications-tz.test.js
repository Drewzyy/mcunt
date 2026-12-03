// Separate file: node:test runs each file in its own process, so TZ applies before any Date is created.
process.env.TZ = 'America/Los_Angeles';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { openDb } from '../server/db.js';
import { seedCurriculum } from '../server/engine/curriculum.js';
import * as S from '../server/engine/services.js';
import * as N from '../server/engine/notifications.js';

const fresh = () => { const db = openDb(':memory:'); seedCurriculum(db); S.updateProfile(db, { daily_hours: 4, rest_days: [] }); return db; };

test('times are local: 08:05 in Los Angeles fires the 08:00 morning summary even though it is 16:05 UTC', () => {
  const db = fresh();
  const now = new Date('2026-12-03T16:05:00Z');
  assert.equal(now.getHours(), 8);
  const r = N.pollDue(db, now);
  assert.deepEqual(r.items.map(i => i.type), ['morning']);
  assert.equal(db.prepare('SELECT day, scheduled_for s FROM notification_event').get().day, '2026-12-03');
  assert.equal(db.prepare('SELECT scheduled_for s FROM notification_event').get().s, '2026-12-03T08:00');
});

test('the day belongs to the local calendar: 21:00 on Dec 3 in Los Angeles is Dec 4 in UTC but still Dec 3 here, and the evening check-in is for Dec 3', () => {
  const db = fresh();
  const now = new Date('2026-12-04T05:00:00Z'); // 21:00 Dec 3 local
  assert.equal(S.today(now), '2026-12-03');
  const r = N.pollDue(db, now);
  assert.ok(r.items.some(i => i.type === 'evening'));
  assert.equal(db.prepare("SELECT day FROM notification_event WHERE type='evening'").get().day, '2026-12-03');
  // 22:30 local is quiet hours, although it is 06:30 UTC (outside quiet hours if UTC were used)
  assert.equal(N.pollDue(db, new Date('2026-12-04T06:30:00Z')).reason, 'quiet');
});

test('quiet hours use local time: 03:00 local is quiet, 07:00 local is not', () => {
  const db = fresh();
  assert.equal(N.pollDue(db, new Date('2026-12-03T11:00:00Z')).reason, 'quiet');       // 03:00 local
  assert.notEqual(N.pollDue(db, new Date('2026-12-03T15:00:00Z')).reason, 'quiet');    // 07:00 local
});

test('the weekday for rest days is the local weekday (Wed 21:00 local is already Thu in UTC)', () => {
  const db = fresh();
  S.updateProfile(db, { rest_days: [4] }); // Thursday rest day
  const wedEvening = new Date('2026-12-03T05:00:00Z'); // Wed Dec 2, 21:00 in Los Angeles; Thursday in UTC
  assert.equal(wedEvening.getDay(), 3);
  assert.ok(N.pollDue(db, wedEvening).items.some(i => i.type === 'evening'));
});

test('daylight saving: a fixed 08:00 local time stays 08:00 local on both sides of the clock change (Mar 8 2026)', () => {
  const before = new Date('2026-03-07T16:05:00Z'), after = new Date('2026-03-08T15:05:00Z'); // 08:05 PST, 08:05 PDT
  assert.equal(before.getHours(), 8); assert.equal(after.getHours(), 8);
  const db = fresh();
  assert.deepEqual(N.pollDue(db, before).items.map(i => i.type), ['morning']);
  assert.deepEqual(N.pollDue(db, after).items.map(i => i.type), ['morning']);
});
