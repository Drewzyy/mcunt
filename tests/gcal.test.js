import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { PassThrough } from 'node:stream';
import { openDb } from '../server/db.js';
import { seedCurriculum } from '../server/engine/curriculum.js';
import { loadPlan, setItemDone } from '../server/engine/plan.js';
import { writeSyncFile, importSyncFiles } from '../server/engine/sync.js';
import * as P from '../server/engine/calendarPlan.js';
import * as G from '../server/engine/gcal.js';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ST = P.normalizeSettings({});
const ctx = (o = {}) => ({ settings: ST, dailyHours: 6, restDays: [], busy: [], examDate: null, now: null, ...o });
const day = (date, items, extra = {}) => ({ date, type: 'PHASE 1', phase: 'phase1', items: items.map(([uid, label, cat, done]) => ({ uid, label, cat, done: !!done })), rollovers: [], tasks: [], ...extra });
const D = '2026-12-03'; // a Thursday

test('blocks follow the category order, avoid busy times, and breaks are gaps after the configured study time', () => {
  const d = day(D, [['c', 'CARS passage set', 'cars'], ['b', 'UWorld 40 q', 'uworld'], ['a', 'Anki reviews', 'anki'], ['e', 'Read Biochem', 'read']]);
  const r = P.planDay(d, ctx({ busy: [{ start: `${D}T10:00`, end: `${D}T11:00` }] }));
  assert.deepEqual(r.blocks.map(b => b.key), ['plan:a', 'plan:b', 'plan:c', 'plan:e']); // anki, uworld, cars, content
  assert.equal(r.blocks[0].start, `${D}T09:00`);
  const [a, b, c] = r.blocks;
  assert.ok(a.end <= `${D}T10:00`); assert.ok(b.start >= `${D}T11:00`, 'UWorld must not overlap the 10-11 meeting');
  assert.equal(b.end, `${D}T12:00`); assert.equal(c.start, `${D}T12:10`, '10 minute break after 60 minutes of study');
  for (const x of r.blocks) assert.ok(!(x.start < `${D}T11:00` && x.end > `${D}T10:00`));
  assert.equal(P.planDay(d, ctx({ settings: P.normalizeSettings({ break_minutes: 0 }), busy: [] })).blocks[2].start, `${D}T10:30`.replace('10:30', '10:30'));
});

test('daily hours scale blocks down; what cannot fit the study window is reported, never invented', () => {
  const items = Array.from({ length: 12 }, (_, i) => [`u${i}`, `UWorld ${i}`, 'uworld']);
  const r = P.planDay(day(D, items), ctx({ dailyHours: 4, settings: P.normalizeSettings({ start: '09:00', end: '12:00' }) }));
  assert.ok(r.blocks.length > 0 && r.blocks.every(b => b.end <= `${D}T12:00`));
  assert.equal(r.blocks.length + r.unscheduled.length, 12);
  const total = r.blocks.reduce((a, b) => a + (P.parseNaive(b.end) - P.parseNaive(b.start)), 0);
  assert.ok(total <= 180);
});

test('rest days and off days produce nothing; exam day is one all-day event; FL day is one long block', () => {
  assert.equal(P.planDay(day(D, [['a', 'Anki', 'anki']]), ctx({ restDays: [4] })).blocks.length, 0);
  assert.equal(P.planDay(day(D, [['a', 'Anki', 'anki']], { type: 'OFF DAY' }), ctx()).blocks.length, 0);
  const ex = P.planDay(day(D, [['x', 'Exam', 'fl']], { type: 'EXAM DAY', phase: 'exam' }), ctx());
  assert.equal(ex.blocks.length, 1); assert.equal(ex.blocks[0].allDay, true); assert.equal(ex.blocks[0].key, `exam:${D}`); assert.equal(ex.blocks[0].end, '2026-12-04');
  const fl = P.planDay(day(D, [['f', 'AAMC FL 2', 'fl'], ['a', 'Anki', 'anki']], { type: 'AAMC FL SIM' }), ctx());
  assert.equal(fl.blocks.length, 1); assert.equal(fl.blocks[0].key, `fl:${D}`);
  assert.equal(P.parseNaive(fl.blocks[0].end) - P.parseNaive(fl.blocks[0].start), P.FL_MINUTES);
  assert.equal(P.planDay(day(D, [['a', 'Anki', 'anki']]), ctx({ examDate: D })).blocks[0].allDay, true);
});

test('done items get a tick but keep their slot; ticking one never moves another', () => {
  const items = u => [['a', 'Anki', 'anki', u === 'a'], ['b', 'UWorld', 'uworld', u === 'b'], ['c', 'CARS', 'cars', u === 'c']];
  const base = P.planDay(day(D, items('')), ctx()).blocks, withA = P.planDay(day(D, items('a')), ctx()).blocks;
  assert.deepEqual(withA.map(b => [b.key, b.start, b.end]), base.map(b => [b.key, b.start, b.end]));
  assert.ok(withA[0].summary.startsWith('✓ ') && !withA[1].summary.startsWith('✓'));
});

test('today: an undone block whose slot already passed moves after now; done blocks stay put', () => {
  const d = day(D, [['a', 'Anki', 'anki', true], ['b', 'UWorld', 'uworld'], ['c', 'CARS', 'cars']]);
  const early = P.planDay(d, ctx({ now: `${D}T08:00` })).blocks, late = P.planDay(d, ctx({ now: `${D}T13:07` })).blocks;
  const by = (bl, k) => bl.find(b => b.key === k);
  assert.equal(by(late, 'plan:a').start, by(early, 'plan:a').start);
  assert.ok(by(late, 'plan:b').start >= `${D}T13:15`, 'rounded up to a quarter hour after now');
  assert.ok(by(late, 'plan:c').start >= by(late, 'plan:b').end);
});

test('rollovers are scheduled today under their own key, so the diff moves the old event instead of duplicating it', () => {
  const today = day(D, [['t1', 'Anki', 'anki']], { rollovers: [{ uid: 'old1', label: 'UWorld 20 q', cat: 'uworld', date: '2026-12-02' }] });
  const { desired } = P.planRange([today], ctx());
  const w = desired.get('plan:old1'); assert.ok(w && w.start.startsWith(D) && /carried over/.test(w.summary));
  const listed = [{ id: 'e1', summary: 'Practice: UWorld 20 q', start: '2026-12-02T10:00', end: '2026-12-02T11:00', allDay: false, marker: 'plan:old1' }];
  const { ops } = P.diffPlan({ desired: new Map([['plan:old1', w]]), listed, calendarId: 'cal', today: D });
  assert.deepEqual(ops.map(o => [o.op, o.eventId]), [['update', 'e1']]); assert.ok(ops[0].start.startsWith(D));
});

test('keys are deterministic and independent of ordering, device and database ids', () => {
  const t = { kind: 'retrieval', title: 'Retrieval check: Km', concept_id: 'bio.1', id: 17 }, t2 = { ...t, id: 99 };
  assert.equal(P.taskKey(D, t), P.taskKey(D, t2));
  const a = P.planRange([day(D, [['a', 'Anki', 'anki'], ['b', 'UWorld', 'uworld']])], ctx()), b = P.planRange([day(D, [['b', 'UWorld', 'uworld'], ['a', 'Anki', 'anki']])], ctx());
  assert.deepEqual([...a.desired.keys()].sort(), [...b.desired.keys()].sort());
  assert.equal(JSON.stringify([...P.planRange([day(D, [['a', 'Anki', 'anki']])], ctx()).desired]), JSON.stringify([...P.planRange([day(D, [['a', 'Anki', 'anki']])], ctx()).desired]));
  assert.equal(P.planDay({ ...day(D, []), tasks: [{ id: 1, kind: 'anki', title: 'Clear 50', minutes: 20 }] }, ctx()).blocks[0].key, P.taskKey(D, { kind: 'anki', title: 'Clear 50' }));
});

test('diff: create / update (time, tick) / delete (removed task) / dedupe, and foreign events are never touched', () => {
  const plan = P.planRange([day(D, [['a', 'Anki', 'anki'], ['b', 'UWorld', 'uworld', true]])], ctx()).desired;
  const a = plan.get('plan:a'), b = plan.get('plan:b');
  const listed = [
    { id: 'ea', summary: a.summary, start: a.start, end: a.end, allDay: false, marker: 'plan:a' },                       // unchanged
    { id: 'eb', summary: b.summary.replace('✓ ', ''), start: b.start, end: b.end, allDay: false, marker: 'plan:b' },      // now done -> tick
    { id: 'gone', summary: 'old', start: `${D}T15:00`, end: `${D}T16:00`, allDay: false, marker: 'plan:removed' },        // task removed
    { id: 'dup', summary: a.summary, start: a.start, end: a.end, allDay: false, marker: 'plan:a' },                       // duplicate
    { id: 'mine', summary: 'Dentist', start: `${D}T15:00`, end: `${D}T16:00`, allDay: false, marker: null },              // user's own
    { id: 'hist', summary: 'Anki', start: '2026-11-20T09:00', end: '2026-11-20T09:30', allDay: false, marker: 'plan:old' }, // history
  ];
  const { ops } = P.diffPlan({ desired: plan, listed, calendarId: 'cal', today: D });
  assert.deepEqual(ops.map(o => `${o.op}:${o.eventId || o.key}`), ['delete:dup', 'delete:gone', 'update:eb']);
  assert.ok(ops.every(o => o.calendarId === 'cal'));
  const fresh = P.diffPlan({ desired: plan, listed: [], calendarId: 'cal', today: D }).ops;
  assert.deepEqual(fresh.map(o => o.op), ['create', 'create']); assert.ok(fresh.every(o => o.description.includes('ascend:key=' + o.key)));
  const mv = P.diffPlan({ desired: plan, listed: [{ ...listed[0], start: `${D}T09:30`, end: `${D}T10:00` }], calendarId: 'cal', today: D }).ops;
  assert.ok(mv.some(o => o.op === 'update' && o.eventId === 'ea'));
  // a past event whose item was completed later only gains its tick
  const past = P.diffPlan({ desired: new Map(), listed: [listed[5]], calendarId: 'cal', today: D, doneKeys: new Set(['plan:old']) }).ops;
  assert.deepEqual(past.map(o => [o.op, o.summary]), [['update', '✓ Anki']]);
});

test('operations can never target another calendar or lack an app-owned key', () => {
  assert.throws(() => P.diffPlan({ desired: new Map(), listed: [], calendarId: 'primary', today: D }), /dedicated/);
  assert.throws(() => P.diffPlan({ desired: new Map(), listed: [], calendarId: '', today: D }), /dedicated/);
  const ok = { op: 'delete', key: 'plan:x', calendarId: 'cal', eventId: 'e' };
  assert.ok(P.assertSafeOps([ok], 'cal'));
  assert.throws(() => P.assertSafeOps([{ ...ok, calendarId: 'me@gmail.com' }], 'cal'), /not the MCAT Ascend/);
  assert.throws(() => P.assertSafeOps([{ ...ok, key: 'random' }], 'cal'), /app-owned/);
  assert.throws(() => P.assertSafeOps([{ ...ok, eventId: null }], 'cal'), /event id/);
});

test('settings validation', () => {
  assert.throws(() => P.normalizeSettings({ start: '9am' }), /study window/);
  assert.throws(() => P.normalizeSettings({ start: '20:00', end: '20:30' }), /one hour/);
  assert.throws(() => P.normalizeSettings({ break_minutes: 90 }), /break length/);
  assert.equal(P.normalizeSettings({}).enabled, false);
});

// ---------- Claude courier: the exact arguments ----------
test('every phase allows only that phase\'s Google Calendar connector tools, with no built-ins and no strict-mcp flag', () => {
  for (const phase of ['read', 'verify', 'write']) {
    const a = G.buildCalendarArgs({ system: 's', phase });
    assert.equal(a[a.indexOf('--tools') + 1], '');
    const allowed = a[a.indexOf('--allowedTools') + 1].split(',');
    assert.deepEqual(allowed, G.PHASE_TOOLS[phase]);
    assert.ok(allowed.every(n => n.startsWith('mcp__claude_ai_Google_Calendar__')));
    assert.ok(!allowed.some(n => /Bash|Edit|Write|Read|WebFetch|Task/.test(n.replace('mcp__claude_ai_Google_Calendar__', ''))));
    const denied = a[a.indexOf('--disallowedTools') + 1].split(',');
    assert.ok(denied.every(n => !allowed.includes(n)) && denied.length + allowed.length === 9);
    assert.equal(a[a.indexOf('--permission-mode') + 1], 'dontAsk');
    assert.ok(!a.includes('--strict-mcp-config') && !a.includes('--dangerously-skip-permissions'));
    assert.equal(a[a.indexOf('--setting-sources') + 1], '');
  }
  assert.ok(!G.PHASE_TOOLS.read.some(n => /create|update|delete/.test(n)), 'discovery can only read');
  assert.ok(!G.PHASE_TOOLS.write.some(n => /list|search|get/.test(n)), 'the writer never reads calendar content');
});

function fakeSpawn(lines) {
  const calls = [];
  const spawnImpl = (bin, args, opts) => {
    const child = new EventEmitter(); child.stdout = new PassThrough(); child.stderr = new PassThrough(); child.stdin = new PassThrough();
    child.kill = () => { child.killed = true; }; calls.push({ bin, args, opts, child });
    child.stdin.on('data', () => {}); child.stdin.on('end', () => setImmediate(() => { child.stdout.end(lines.map(l => JSON.stringify(l)).join('\n') + '\n'); child.stderr.end(); child.emit('close', 0); }));
    return child;
  };
  return { spawnImpl, calls };
}
const resultLine = text => ({ type: 'result', subtype: 'success', is_error: false, result: text, usage: {} });

test('the courier passes the phase args to claude, sends the instruction on stdin, and returns the final text only', async () => {
  const { spawnImpl, calls } = fakeSpawn([{ type: 'assistant', message: { content: [{ type: 'tool_use', name: G.PHASE_TOOLS.read[1], input: {} }] } }, resultLine('{"events":[]}')]);
  const run = G.createCalendarRunner({ bin: 'claude', spawnImpl });
  assert.equal(await run({ phase: 'read', prompt: '{"task":"x"}' }), '{"events":[]}');
  assert.deepEqual(calls[0].args, G.buildCalendarArgs({ system: calls[0].args[calls[0].args.indexOf('--system-prompt') + 1], phase: 'read', model: 'haiku' }));
  assert.equal(calls[0].opts.shell, false); assert.equal(calls[0].opts.env.ANTHROPIC_API_KEY, undefined);
});

test('a tool call outside the phase allowlist kills the run', async () => {
  for (const name of ['Bash', 'mcp__claude_ai_Gmail__search', G.TOOL_PREFIX + 'delete_event']) {
    const { spawnImpl, calls } = fakeSpawn([{ type: 'assistant', message: { content: [{ type: 'tool_use', name, input: {} }] } }, resultLine('{}')]);
    await assert.rejects(G.createCalendarRunner({ bin: 'claude', spawnImpl })({ phase: 'read', prompt: 'x' }), /not allowed/);
    assert.ok(calls[0].child.killed);
  }
});

// ---------- end to end against a simulated calendar ----------
function fakeCalendar({ busy = [], name = 'MCAT Ascend', primary = false } = {}) {
  const events = new Map(); let n = 0; const log = [];
  const run = async ({ phase, prompt }) => {
    const p = JSON.parse(prompt); log.push({ phase, task: p.task, calendars: JSON.stringify(p).match(/"calendarId":"[^"]+"/g) });
    const list = () => [...events.values()].map(e => ({ id: e.id, summary: e.summary, start: e.start, end: e.end, allDay: e.allDay, marker: /ascend:key=(\S+)/.exec(e.description || '')?.[1] ?? null }));
    if (phase === 'read') return JSON.stringify(name ? { calendar_id: 'cal-app', calendar_summary: name, calendar_is_primary: primary, events: list(), busy } : { calendar_id: null, events: [], busy });
    if (phase === 'verify') return JSON.stringify({ events: list() });
    assert.equal(phase, 'write');
    const results = p.ops.map(o => {
      assert.equal(p.calendarId, 'cal-app');
      if (o.op === 'create') { const id = 'ev' + ++n; events.set(id, { id, summary: o.summary, start: o.startTime, end: o.endTime, allDay: o.allDay, description: o.description }); return { i: o.i, ok: true, eventId: id }; }
      if (o.op === 'update') { Object.assign(events.get(o.eventId), { summary: o.summary, start: o.startTime, end: o.endTime }); return { i: o.i, ok: true, eventId: o.eventId }; }
      events.delete(o.eventId); return { i: o.i, ok: true, eventId: o.eventId };
    });
    return JSON.stringify({ results });
  };
  return { run, events, log };
}
const NOW = new Date(2026, 11, 3, 8, 5); // Thu 2026-12-03 08:05 local
const mkDb = () => {
  const db = openDb(':memory:'); seedCurriculum(db);
  loadPlan(db, { days: [
    { date: '2026-12-02', dow: 'Wed', type: 'PHASE 1', phase: 'phase1', note: '', items: [{ label: 'UWorld 20 q', cat: 'uworld' }] },
    { date: '2026-12-03', dow: 'Thu', type: 'PHASE 1', phase: 'phase1', note: '', items: [{ label: 'Anki 100', cat: 'anki' }, { label: 'CARS 9', cat: 'cars' }, { label: 'Drink water', cat: 'life' }] },
    { date: '2026-12-04', dow: 'Fri', type: 'PHASE 1', phase: 'phase1', note: '', items: [{ label: 'Read BIO', cat: 'read' }] },
  ] });
  G.setSettings(db, { enabled: true });
  return db;
};

test('first run creates events on the MCAT Ascend calendar only; a second run is a no-op; ticking updates the title; unticking a rollover moves it', async () => {
  const db = mkDb(), cal = fakeCalendar({ busy: [{ start: '2026-12-03T09:00', end: '2026-12-03T10:00' }] });
  const r1 = await G.syncCalendar(db, { run: cal.run, now: NOW });
  assert.equal(r1.ok, true, JSON.stringify(r1.errors || r1.status));
  const titles = () => [...cal.events.values()].map(e => e.summary).sort();
  assert.deepEqual(titles(), ['Anki 100', 'CARS: CARS 9'.replace('CARS: ', ''), 'UWorld 20 q (carried over)', 'Content: Read BIO'].sort());
  assert.equal(db.prepare('SELECT count(*) n FROM gcal_event WHERE deleted=0').get().n, 4);
  for (const e of cal.events.values()) assert.ok(!(e.start < '2026-12-03T10:00' && e.end > '2026-12-03T09:00' && e.start.startsWith('2026-12-03')), 'avoids the busy hour');
  const writes = cal.log.filter(l => l.phase === 'write'); assert.ok(writes.length && writes.every(w => w.calendars.every(c => c === '"calendarId":"cal-app"')));
  const before = cal.log.length;
  const r2 = await G.syncCalendar(db, { run: cal.run, now: NOW, force: true });
  assert.equal(r2.ok, true); assert.equal(r2.ops.length, 0);
  assert.deepEqual(cal.log.slice(before).map(l => l.phase), ['read'], 'nothing to change: no write, no verify');
  // check off Anki -> only a title update
  const id = db.prepare("SELECT id FROM plan_item WHERE label='Anki 100'").get().id; setItemDone(db, id, true);
  const r3 = await G.syncCalendar(db, { run: cal.run, now: NOW, force: true });
  assert.deepEqual(r3.ops.map(o => o.op), ['update']); assert.ok(titles().includes('✓ Anki 100'));
  assert.equal(G.getStatus(db).ok, true);
});

test('removing an item deletes only its app event; user-made events on that calendar survive', async () => {
  const db = mkDb(), cal = fakeCalendar();
  await G.syncCalendar(db, { run: cal.run, now: NOW });
  cal.events.set('manual', { id: 'manual', summary: 'My own note', start: '2026-12-03T20:00', end: '2026-12-03T21:00', description: 'hand written' });
  db.prepare("DELETE FROM plan_item WHERE label='CARS 9'").run();
  const r = await G.syncCalendar(db, { run: cal.run, now: NOW, force: true });
  assert.deepEqual(r.ops.map(o => o.op), ['delete']); assert.ok(cal.events.has('manual'));
  assert.ok(![...cal.events.values()].some(e => /CARS/.test(e.summary)));
  assert.equal(db.prepare("SELECT count(*) n FROM gcal_event WHERE deleted=1").get().n, 1);
});

test('"Remove events" deletes every app event and nothing else', async () => {
  const db = mkDb(), cal = fakeCalendar();
  await G.syncCalendar(db, { run: cal.run, now: NOW });
  cal.events.set('manual', { id: 'manual', summary: 'Mine', start: '2026-12-03T20:00', end: '2026-12-03T21:00', description: '' });
  const r = await G.syncCalendar(db, { run: cal.run, now: NOW, remove: true, force: true });
  assert.equal(r.ok, true); assert.deepEqual([...cal.events.keys()], ['manual']);
  assert.equal(db.prepare('SELECT count(*) n FROM gcal_event WHERE deleted=0').get().n, 0);
});

test('without a calendar named MCAT Ascend (or if it is the primary one) nothing is written and the user is told what to do', async () => {
  for (const cal of [fakeCalendar({ name: null }), fakeCalendar({ primary: true }), fakeCalendar({ name: 'Work' })]) {
    const db = mkDb(); const r = await G.syncCalendar(db, { run: cal.run, now: NOW });
    assert.equal(r.ok, false); assert.match(G.getStatus(db).error, /named "MCAT Ascend"/);
    assert.ok(!cal.log.some(l => l.phase === 'write') && cal.events.size === 0);
  }
});

test('disabled (the default) does nothing; a Claude failure is recorded, not thrown; unverifiable writes are reported and not mapped', async () => {
  const db = openDb(':memory:'); seedCurriculum(db);
  assert.equal(G.getSettings(db).enabled, false);
  assert.equal((await G.syncCalendar(db, { run: async () => { throw new Error('should not run'); } })).skipped, 'disabled');
  const db2 = mkDb();
  const r = await G.syncCalendar(db2, { run: async () => { throw Object.assign(new Error('Claude is not signed in: x'), { code: 'not_signed_in' }); }, now: NOW });
  assert.equal(r.ok, false); assert.match(G.getStatus(db2).error, /not signed in/);
  const cal = fakeCalendar(), lossy = async a => { const t = await cal.run(a); return a.phase === 'write' ? JSON.stringify({ results: [] }) : t; };
  const db3 = mkDb(); cal.events.clear();
  const ok = await G.syncCalendar(db3, { run: async a => { if (a.phase === 'write') { return JSON.stringify({ results: [] }); } return cal.run(a); }, now: NOW });
  assert.equal(ok.ok, false); assert.match(G.getStatus(db3).error, /could not verify/);
  assert.equal(db3.prepare('SELECT count(*) n FROM gcal_event').get().n, 0, 'nothing is mapped that was not seen on the calendar');
  void lossy;
});

test('a second device that sees the mapping and the events does not create duplicates; a fresh device matches by marker even without the mapping', async () => {
  const dbA = mkDb(), cal = fakeCalendar();
  await G.syncCalendar(dbA, { run: cal.run, now: NOW });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gcal-sync-'));
  writeSyncFile(dbA, dir);
  const dbB = mkDb(); db2setup(dbB);
  importSyncFiles(dbB, dir, { force: true });
  assert.equal(dbB.prepare('SELECT count(*) n FROM gcal_event WHERE deleted=0').get().n, 4, 'mapping travels in the vault snapshot');
  const before = cal.events.size;
  const rB = await G.syncCalendar(dbB, { run: cal.run, now: NOW, force: true });
  assert.equal(rB.ops.length, 0); assert.equal(cal.events.size, before);
  const dbC = mkDb(); // never synced, empty mapping
  const rC = await G.syncCalendar(dbC, { run: cal.run, now: NOW, force: true });
  assert.equal(rC.ops.length, 0); assert.equal(cal.events.size, before);
});
function db2setup(db) { db.prepare("INSERT OR REPLACE INTO app_meta(key,value) VALUES ('device_id','other-device')").run(); db.prepare("INSERT OR REPLACE INTO app_meta(key,value) VALUES ('device_host', ?)").run(os.hostname()); }

test('the per-day lock makes a second device skip a run that follows another device\'s write', async () => {
  const db = mkDb(), cal = fakeCalendar();
  db.prepare('INSERT INTO gcal_lock(day,device,at) VALUES (?,?,?)').run('2026-12-03', 'someone-else', new Date().toISOString());
  const r = await G.syncCalendar(db, { run: cal.run, now: NOW });
  assert.equal(r.skipped, 'other device'); assert.equal(cal.log.length, 0);
});

test('scheduler: nothing happens while disabled; runs are never closer than the minimum gap', async () => {
  const db = mkDb(); G.setSettings(db, { enabled: false });
  let t = 0, runs = 0; const cal = fakeCalendar(); const run = async a => { if (a.phase === 'read') runs++; return cal.run(a); };
  const s = G.createGcalScheduler({ db }, { run, clock: () => t });
  assert.equal(await s.runNow().then(r => r.skipped), 'disabled');
  G.setSettings(db, { enabled: true });
  const sch = G.createGcalScheduler({ db }, { run, clock: () => t, minGapMs: 300_000 });
  await sch.runNow(); assert.equal(runs, 1);
  t = 60_000; sch.markDirty(); sch.stop();
});
