import { test } from 'node:test';
import assert from 'node:assert/strict';
import { openDb, setMeta } from '../server/db.js';
import { seedCurriculum } from '../server/engine/curriculum.js';
import * as S from '../server/engine/services.js';
import * as N from '../server/engine/notifications.js';
import { generateMission, setTaskDone } from '../server/engine/missions.js';

const fresh = () => { const db = openDb(':memory:'); seedCurriculum(db); S.updateProfile(db, { daily_hours: 4, rest_days: [] }); return db; };
// local-time constructor: these tests do not depend on the machine's time zone (see notifications-tz.test.js for that)
const at = (h, m = 0, d = 3) => new Date(2026, 11, d, h, m);   // Dec 3 2026 is a Thursday
const types = r => r.items.map(i => i.type);

test('migration 9: notification tables exist and a type can fire once per day', () => {
  const db = fresh();
  assert.ok(db.prepare("SELECT 1 FROM sqlite_master WHERE name='notification_event'").get());
  assert.ok(db.prepare("SELECT 1 FROM sqlite_master WHERE name='media_item'").get());
  assert.ok(db.prepare("SELECT 1 FROM sqlite_master WHERE name='method_use'").get());
});

test('defaults: all five types on, cap 4, quiet hours 22:00-07:00, nothing fires before its time', () => {
  const db = fresh();
  const s = N.getSettings(db);
  assert.deepEqual(Object.keys(s.types), ['morning', 'study', 'evening', 'anki', 'expiry']);
  assert.equal(s.max_per_day, 4); assert.deepEqual(s.quiet, { on: true, start: '22:00', end: '07:00' });
  assert.deepEqual(N.pollDue(db, at(7, 59)).items, []);
});

test('settings: validation and per-type changes persist; changing a time clears its adaptive shift', () => {
  const db = fresh();
  assert.throws(() => N.saveSettings(db, { max_per_day: 0 }), /1 to 10/);
  assert.throws(() => N.saveSettings(db, { types: { morning: { time: '8am' } } }), /HH:MM/);
  assert.throws(() => N.saveSettings(db, { quiet: { start: '07:00', end: '07:00' } }), /differ/);
  assert.throws(() => N.saveSettings(db, { snooze_minutes: 1 }), /5 to 240/);
  assert.throws(() => N.saveSettings(db, { types: { morning: { time: '09:00', latest: '08:00' } } }), /latest/);
  const s = N.saveSettings(db, { max_per_day: 2, types: { morning: { on: false, time: '06:30' }, evening: { time: '19:15' } }, quiet: { on: false } });
  assert.equal(s.max_per_day, 2); assert.equal(s.types.morning.on, false); assert.equal(s.types.morning.time, '06:30'); assert.equal(s.types.evening.time, '19:15'); assert.equal(s.quiet.on, false);
  assert.equal(N.getSettings(db).types.study.time, '16:00');
});

test('morning summary: fires at its time with the real mission, once per day', () => {
  const db = fresh();
  const r = N.pollDue(db, at(8, 1));
  assert.deepEqual(types(r), ['morning']);
  const mission = generateMission(db, at(8, 1));
  assert.match(r.items[0].body, new RegExp(`${mission.tasks.length} task`)); assert.match(r.items[0].body, /First: /);
  assert.deepEqual(N.pollDue(db, at(8, 2)).items, []);          // not twice
  assert.equal(db.prepare('SELECT count(*) n FROM notification_event').get().n, 1);
  assert.equal(db.prepare('SELECT delivered_via v FROM notification_event').get().v, 'web');
  assert.equal(N.pollDue(db, at(8, 3, 4), { via: 'shell' }).items[0].type, 'morning'); // next day, again; via recorded
  assert.equal(db.prepare("SELECT delivered_via v FROM notification_event WHERE day='2026-12-04'").get().v, 'shell');
});

test('nothing real to say means nothing is sent: no tasks, no Anki due, no expiring resource', () => {
  const db = fresh();
  S.updateProfile(db, { daily_hours: 0 });
  assert.deepEqual(N.pollDue(db, at(9, 30)).items.filter(i => ['morning', 'study', 'anki', 'expiry'].includes(i.type)), []);
});

test('study reminder lists what is open and is silent when everything is done', () => {
  const db = fresh();
  const m = generateMission(db, at(16, 0));
  const r = N.pollDue(db, at(16, 5));
  assert.ok(types(r).includes('study')); assert.match(r.items.find(i => i.type === 'study').body, new RegExp(`${m.tasks.length} adaptive task`));
  const db2 = fresh();
  for (const t of generateMission(db2, at(16, 0)).tasks) setTaskDone(db2, t.id, true);
  assert.ok(!types(N.pollDue(db2, at(16, 5))).includes('study'));
});

test('evening check-in: neutral wording, counts only what is stored', () => {
  const db = fresh();
  let r = N.pollDue(db, at(20, 35));
  const e = r.items.find(i => i.type === 'evening');
  assert.match(e.body, /Nothing is logged for today/); assert.doesNotMatch(e.body + e.title, /\b(streak|missed|behind|lazy|fail\w*|lose|don't|don’t)\b/i);
  const db2 = fresh();
  S.recordAttempt(db2, { source: 'manual', concept_id: 'memory', correct: true, confidence: 3, attempted_at: new Date().toISOString() });
  const today = S.today(); const now = new Date(`${today}T20:35:00`);
  assert.match(N.pollDue(db2, now).items.find(i => i.type === 'evening').body, /1 question logged/);
});

test('Anki due: needs a real due count from the last sync', () => {
  const db = fresh();
  assert.ok(!types(N.pollDue(db, at(12, 5))).includes('anki'));
  setMeta(db, 'anki_due', JSON.stringify({ count: 42, at: '2026-12-03T07:00:00Z' }));
  const r = N.pollDue(db, at(12, 10));
  assert.match(r.items.find(i => i.type === 'anki').body, /42 cards due/);
});

test('resource expiry: only on threshold days (30, 14, 7, 3, 1, 0), only with work left, one per resource per day', () => {
  const db = fresh();
  const day = n => { const d = new Date(2026, 11, 3 + n); return S.today(d); };
  S.saveResource(db, { provider: 'UWorld', name: 'Qbank', kind: 'qbank', expires_on: day(7), total_items: 100, completed_items: 40 });
  S.saveResource(db, { provider: 'Done Co', name: 'Finished', kind: 'qbank', expires_on: day(7), total_items: 10, completed_items: 10 });
  S.saveResource(db, { provider: 'Far', name: 'Later', kind: 'qbank', expires_on: day(20), total_items: 10, completed_items: 0 });
  const r = N.pollDue(db, at(9, 5));
  const ex = r.items.filter(i => i.type === 'expiry');
  assert.equal(ex.length, 1); assert.match(ex[0].body, /UWorld Qbank ends .* \(7 days\); 60 items remaining/);
  assert.deepEqual(N.pollDue(db, at(9, 6)).items.filter(i => i.type === 'expiry'), []);
  assert.deepEqual(N.expiryKeys(db, at(9, 0, 4)), []); // 6 days left is not a threshold day
});

test('quiet hours: nothing is delivered inside them, wrapping past midnight; a reminder set inside them waits for the end', () => {
  const q = { on: true, start: '22:00', end: '07:00' };
  assert.equal(N.inQuiet(q, 23 * 60), true); assert.equal(N.inQuiet(q, 3 * 60), true); assert.equal(N.inQuiet(q, 7 * 60), false); assert.equal(N.inQuiet(q, 21 * 60 + 59), false);
  assert.equal(N.inQuiet({ on: true, start: '13:00', end: '15:00' }, 14 * 60), true); assert.equal(N.inQuiet({ on: false, start: '22:00', end: '07:00' }, 23 * 60), false);
  const db = fresh();
  N.saveSettings(db, { types: { morning: { time: '06:00' } } });
  assert.deepEqual(N.pollDue(db, at(6, 30)).items, []);            // still quiet
  assert.equal(N.pollDue(db, at(6, 30)).reason, 'quiet');
  assert.deepEqual(types(N.pollDue(db, at(7, 5))), ['morning']);   // moved to the end of quiet hours
  assert.equal(N.preview(db, at(7, 5)).types.find(t => t.type === 'morning').effective_time, '07:00');
  N.saveSettings(db, { types: { evening: { time: '21:30' } } });
  assert.deepEqual(N.pollDue(db, at(22, 30)).items, []);          // 21:30 evening was never polled; now it is quiet and later stale
});

test('a late-evening reminder inside quiet hours is not carried to the next morning', () => {
  const db = fresh();
  N.saveSettings(db, { types: { evening: { time: '23:00' } } });
  const s = N.getSettings(db);
  assert.equal(N.effectiveMinute(s, 'evening'), null);
  assert.equal(N.effectiveMinute(s, 'morning'), 8 * 60);
  assert.equal(N.effectiveMinute({ ...s, types: { ...s.types, evening: { ...s.types.evening, time: '03:00' } } }, 'evening'), 7 * 60); // early-morning side waits for the end
  assert.equal(N.effectiveMinute({ ...s, quiet: { on: true, start: '13:00', end: '15:00' }, types: { ...s.types, study: { on: true, time: '14:00' } } }, 'study'), 15 * 60); // same-day window: wait for its end
  const pv = N.preview(db, at(9, 0)).types.find(t => t.type === 'evening');
  assert.equal(pv.effective_time, null); assert.equal(pv.blocked_by_quiet, true);
  // at 07:05 next morning (and all day) it never fires
  assert.ok(!types(N.pollDue(db, at(7, 5))).includes('evening'));
  assert.ok(!types(N.pollDue(db, at(20, 40))).includes('evening'));
  assert.ok(!types(N.pollDue(db, at(23, 30))).includes('evening')); // quiet at that hour anyway
  // a shift past midnight cannot happen either
  assert.equal(N.effectiveMinute({ ...s, quiet: { on: false, start: '22:00', end: '07:00' }, types: { ...s.types, evening: { on: true, time: '23:50' } } }, 'evening', 30), null);
});

test('stale reminders are dropped, not delivered hours late', () => {
  const db = fresh();
  const r = N.pollDue(db, at(12, 0)); // morning was due 08:00 (4 h ago), study 16:00 not yet
  assert.ok(!types(r).includes('morning'));
  assert.equal(db.prepare("SELECT status FROM notification_event WHERE type='morning'").get().status, 'skipped');
  assert.deepEqual(N.pollDue(db, at(12, 1)).items.filter(i => i.type === 'morning'), []);
});

test('daily cap: at most max_per_day are delivered; the rest are recorded as skipped and never come back', () => {
  const db = fresh();
  N.saveSettings(db, { max_per_day: 2, types: { morning: { time: '09:00' }, study: { time: '09:00' }, evening: { time: '09:00' }, anki: { time: '09:00' }, expiry: { time: '09:00' } } });
  setMeta(db, 'anki_due', JSON.stringify({ count: 10, at: '2026-12-03T07:00:00Z' }));
  S.saveResource(db, { provider: 'UWorld', name: 'Qbank', kind: 'qbank', expires_on: S.today(new Date(2026, 11, 4)), total_items: 100, completed_items: 0 });
  const r = N.pollDue(db, at(9, 1));
  assert.deepEqual(types(r), ['expiry', 'anki']);                  // highest priority first
  assert.equal(r.remaining_today, 0);
  assert.deepEqual(N.pollDue(db, at(9, 2)).items, []);
  assert.deepEqual(N.pollDue(db, at(9, 30)).items, []);
  assert.equal(db.prepare("SELECT count(*) n FROM notification_event WHERE status='skipped'").get().n, 3);
  assert.equal(db.prepare("SELECT count(*) n FROM notification_event WHERE status!='skipped'").get().n, 2);
  // next day the cap is fresh
  N.saveSettings(db, { max_per_day: 4 });
  assert.ok(N.pollDue(db, at(9, 1, 4)).items.length >= 1);
});

test('master switch, per-type switch, pause and resume', () => {
  const db = fresh();
  N.saveSettings(db, { enabled: false });
  assert.deepEqual(N.pollDue(db, at(8, 5)), { items: [], reason: 'off' });
  N.saveSettings(db, { enabled: true, types: { morning: { on: false } } });
  assert.ok(!types(N.pollDue(db, at(8, 5))).includes('morning'));
  N.saveSettings(db, { types: { morning: { on: true } } });
  N.pause(db, { minutes: 60 }, at(8, 0));
  assert.equal(N.pollDue(db, at(8, 30)).reason, 'paused');
  assert.equal(N.preview(db, at(8, 30)).paused, true);
  N.pause(db, { off: true }, at(8, 40));
  assert.deepEqual(types(N.pollDue(db, at(8, 45))), ['morning']);
  N.pause(db, { until: 'tomorrow' }, at(10, 0));
  assert.equal(N.pollDue(db, at(23, 0)).reason, 'paused');
  assert.equal(new Date(N.getSettings(db).pause_until).getTime(), new Date(2026, 11, 4).getTime());
  N.pause(db, { until: 'indefinite' }, at(10, 0));
  assert.equal(N.pollDue(db, at(8, 0, 20)).reason, 'paused');
  assert.throws(() => N.pause(db, { minutes: 0 }), /1 to 10080/);
});

test('rest day: no mission, study, evening or Anki reminders (resource expiry still counts)', () => {
  const db = fresh();
  S.updateProfile(db, { rest_days: [4] }); // Thursday
  setMeta(db, 'anki_due', JSON.stringify({ count: 10, at: '2026-12-03T07:00:00Z' }));
  assert.deepEqual(N.pollDue(db, at(20, 40)).items, []);
  assert.equal(N.preview(db, at(20, 40)).rest_day, true);
});

test('snooze: the same notification returns after the snooze, without using another slot of the daily cap', () => {
  const db = fresh();
  N.saveSettings(db, { snooze_minutes: 30 });
  const first = N.pollDue(db, at(8, 1)).items[0];
  const used = () => db.prepare("SELECT count(*) n FROM notification_event WHERE status!='skipped'").get().n;
  assert.equal(N.respond(db, first.id, { action: 'snooze' }, at(8, 2)).status, 'snoozed');
  assert.deepEqual(N.pollDue(db, at(8, 20)).items, []);
  const back = N.pollDue(db, at(8, 33)).items;
  assert.equal(back.length, 1); assert.equal(back[0].id, first.id); assert.equal(back[0].snoozed_back, true);
  assert.equal(used(), 1);
  assert.deepEqual(N.pollDue(db, at(8, 40)).items, []);
  assert.throws(() => N.respond(db, first.id, { action: 'nope' }), /action/); assert.throws(() => N.respond(db, 9999, { action: 'acted' }), /not found/);
});

test('acted and dismissed are stored; opening the app marks recent shell notifications as acted (web ones are not guessed)', () => {
  const db = fresh();
  const shell = N.pollDue(db, at(8, 1), { via: 'shell' }).items[0];
  assert.equal(N.opened(db, at(8, 10)).marked, 1);
  assert.equal(db.prepare('SELECT status FROM notification_event WHERE id=?').get(shell.id).status, 'acted');
  const web = N.pollDue(db, at(8, 1, 4)).items[0];
  assert.equal(N.opened(db, at(8, 10, 4)).marked, 0);
  assert.equal(N.respond(db, web.id, { action: 'dismissed' }, at(8, 11, 4)).status, 'dismissed');
  const old = N.pollDue(db, at(8, 1, 5), { via: 'shell' }).items[0];
  assert.equal(N.opened(db, at(9, 30, 5)).marked, 0); // more than 20 minutes later: not attributed
  assert.equal(db.prepare('SELECT status FROM notification_event WHERE id=?').get(old.id).status, 'delivered');
  const h = N.history(db);
  assert.equal(h.by_type.morning.delivered, 3); assert.equal(h.by_type.morning.acted, 1); assert.equal(h.by_type.morning.dismissed, 1);
});

test('adaptation: ignored 3 days in a row moves a reminder 30 minutes later; acted, snoozed or missing days do not; bounded by the latest time', () => {
  const ev = (db, type, day, status) => db.prepare("INSERT INTO notification_event(type,day,key,title,body,scheduled_for,status,delivered_at) VALUES (?,?,'','t','b',?,?,?)").run(type, day, day + 'T08:00', status, day + 'T08:00:00Z');
  const db = fresh();
  for (const [d, st] of [['2026-12-02', 'delivered'], ['2026-12-01', 'dismissed'], ['2026-11-30', 'delivered']]) ev(db, 'morning', d, st);
  assert.deepEqual(types(N.pollDue(db, at(8, 5))), []);                       // 08:00 became 08:30
  assert.deepEqual(N.preview(db, at(8, 5)).types.find(t => t.type === 'morning').shift_minutes, 30);
  assert.deepEqual(types(N.pollDue(db, at(8, 31))), ['morning']);
  assert.equal(N.getSettings(db).types.morning.time, '08:00');                // the user's time is never overwritten
  // streak restarts after a move: three more ignored days are needed
  assert.deepEqual(N.adapt(db, at(9, 0, 4)), []);
  // one acted day in the window prevents a shift
  const db2 = fresh();
  for (const [d, st] of [['2026-12-02', 'delivered'], ['2026-12-01', 'acted'], ['2026-11-30', 'delivered']]) ev(db2, 'morning', d, st);
  assert.deepEqual(N.adapt(db2, at(8, 5)), []);
  const db3 = fresh();
  for (const [d, st] of [['2026-12-02', 'delivered'], ['2026-12-01', 'snoozed'], ['2026-11-30', 'delivered']]) ev(db3, 'morning', d, st);
  assert.deepEqual(N.adapt(db3, at(8, 5)), []);
  const db4 = fresh(); // a day with no notification breaks "in a row"
  for (const [d, st] of [['2026-12-02', 'delivered'], ['2026-11-30', 'delivered'], ['2026-11-29', 'delivered']]) ev(db4, 'morning', d, st);
  assert.deepEqual(N.adapt(db4, at(8, 5)), []);
  // bound: latest 08:30 allows one shift only
  const db5 = fresh();
  N.saveSettings(db5, { types: { morning: { latest: '08:30' } } });
  for (const d of ['2026-12-02', '2026-12-01', '2026-11-30']) ev(db5, 'morning', d, 'delivered');
  assert.equal(N.adapt(db5, at(8, 5))[0].to, 30);
  for (const d of ['2026-12-05', '2026-12-04', '2026-12-03']) ev(db5, 'morning', d, 'delivered');
  assert.deepEqual(N.adapt(db5, at(8, 5, 6)), []);                              // already at the bound
  // changing the time resets the shift
  N.saveSettings(db5, { types: { morning: { time: '07:30' } } });
  assert.equal(N.preview(db5, at(8, 5, 6)).types.find(t => t.type === 'morning').shift_minutes, 0);
  // the shift never reaches quiet hours: evening 20:30, quiet from 22:00, default bound = start - 1 min
  const db6 = fresh();
  assert.equal(N.latestMinute(N.getSettings(db6), 'evening'), 22 * 60 - 1);
});

test('the shell polls with its own secret on exactly one route', async () => {
  const { createApp } = await import('../server/app.js');
  process.env.ASCEND_SHELL_TOKEN = 'shell-secret-xyz';
  const app = createApp({ dbFile: ':memory:', vaultDir: '/tmp/ascend-test-vault-notif' });
  await new Promise(r => app.server.listen(0, '127.0.0.1', r));
  const port = app.server.address().port;
  const call = (p, token, method = 'GET') => fetch(`http://127.0.0.1:${port}${p}`, { method, headers: { 'x-ascend-token': token, host: `127.0.0.1:${port}` } });
  try {
    assert.equal((await call('/api/notifications/due?via=shell', 'shell-secret-xyz')).status, 200);
    assert.equal((await call('/api/notifications/due?via=shell', 'wrong')).status, 401);
    assert.equal((await call('/api/profile', 'shell-secret-xyz')).status, 401);
    assert.equal((await call('/api/notifications/settings', 'shell-secret-xyz')).status, 401);
    assert.equal((await call('/api/notifications/settings', app.token)).status, 200);
    assert.equal((await call('/api/notifications/due', app.token)).status, 200);
  } finally { delete process.env.ASCEND_SHELL_TOKEN; app.server.close(); }
});
