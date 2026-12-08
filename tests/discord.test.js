import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { openDb } from '../server/db.js';
import { seedCurriculum } from '../server/engine/curriculum.js';
import * as S from '../server/engine/services.js';
import * as N from '../server/engine/notifications.js';
import * as D from '../server/engine/discord.js';
import { writeSyncFile, exportSnapshot } from '../server/engine/sync.js';
import { createApp } from '../server/app.js';

const TOKEN = 'abcDEF_ghiJKL-mnoPQR0123456789abcdefXYZ';
const URL1 = `https://discord.com/api/webhooks/123456789012345678/${TOKEN}`;
const fresh = () => { const db = openDb(':memory:'); seedCurriculum(db); S.updateProfile(db, { daily_hours: 4, rest_days: [] }); return db; };
const tmp = p => fs.mkdtempSync(path.join(os.tmpdir(), p));
const at = (h, m = 0, d = 3) => new Date(2026, 11, d, h, m);            // Thu Dec 3 2026
const noSleep = async () => {};
// stub fetch: records every call; `script` gives the response for each call (last one repeats)
function stub(...script) {
  const calls = []; let i = 0;
  const f = async (url, opts) => {
    calls.push({ url, body: JSON.parse(opts.body), method: opts.method });
    const s = script[Math.min(i++, script.length - 1)] ?? { status: 204 };
    if (s.throw) throw new Error(s.throw);
    return { ok: s.status >= 200 && s.status < 300, status: s.status, headers: { get: k => s.headers?.[k.toLowerCase()] ?? null }, json: async () => s.json ?? {} };
  };
  f.calls = calls; return f;
}
const setup = (extra = {}) => {
  const db = fresh(), dataDir = tmp('dc-data-');
  D.setWebhookUrl(dataDir, URL1); D.saveSettings(db, { enabled: true });
  return { db, dataDir, ...extra };
};

test('migration 10: discord_sent exists', () => {
  assert.ok(fresh().prepare("SELECT 1 FROM sqlite_master WHERE name='discord_sent'").get());
});

test('URL validation: discord.com, discordapp.com, ptb and canary accepted; everything else refused with a helpful message', () => {
  for (const h of ['discord.com', 'discordapp.com', 'ptb.discord.com', 'canary.discord.com', 'ptb.discordapp.com']) {
    assert.equal(D.validateWebhook(`https://${h}/api/webhooks/123456789012345678/${TOKEN}`).id, '123456789012345678');
  }
  assert.ok(D.validateWebhook(`  https://discord.com/api/v10/webhooks/123456789012345678/${TOKEN}  `));   // trimmed, versioned
  for (const bad of ['', 'hello', `http://discord.com/api/webhooks/123456789012345678/${TOKEN}`, `https://discord.com.evil.com/api/webhooks/123456789012345678/${TOKEN}`,
    `https://evil.com/https://discord.com/api/webhooks/123456789012345678/${TOKEN}`, 'https://discord.com/api/webhooks/123456789012345678', 'https://discord.com/api/webhooks/abc/' + TOKEN,
    `https://discord.com/api/webhooks/123456789012345678/${TOKEN}?thread_id=1`, `https://discord.com/api/webhooks/123456789012345678/${TOKEN}/github`, `https://discord.com@evil.com/api/webhooks/123456789012345678/${TOKEN}`, null])
    assert.throws(() => D.validateWebhook(bad), /Discord webhook URL/, String(bad));
});

test('the URL is stored in a local 0600 file only: masked in state, absent from the DB, the JSON export tables and the sync snapshot', () => {
  const { db, dataDir } = setup();
  const f = path.join(dataDir, 'discord.secret.json');
  assert.equal(JSON.parse(fs.readFileSync(f, 'utf8')).webhook_url, URL1);
  if (process.platform !== 'win32') assert.equal(fs.statSync(f).mode & 0o777, 0o600);
  const st = D.state(db, dataDir);
  assert.equal(st.configured, true); assert.ok(!JSON.stringify(st).includes(TOKEN)); assert.ok(!JSON.stringify(st).includes('123456789012345678'));
  assert.equal(st.masked_url, 'https://discord.com/api/webhooks/1234…678/••••••••fXYZ');
  assert.ok(!JSON.stringify(exportSnapshot(db)).includes(TOKEN));
  for (const t of db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all()) assert.ok(!JSON.stringify(db.prepare(`SELECT * FROM "${t.name}"`).all()).includes(TOKEN), t.name);
  D.removeWebhookUrl(dataDir);
  assert.equal(D.getWebhookUrl(dataDir), null); assert.equal(D.state(db, dataDir).configured, false);
});

test('the API never returns the URL, validates on save, and Remove deletes it and turns Discord off', async () => {
  const dataDir = tmp('dc-api-'), sent = stub({ status: 204 });
  const app = createApp({ dataDir, vaultDir: tmp('dc-v-'), fetchImpl: sent, claude: { run: async () => { throw new Error('x'); }, status: async () => ({}) } });
  await new Promise(r => app.server.listen(0, '127.0.0.1', r));
  const api = async (m, p, body) => { const r = await fetch(`http://127.0.0.1:${app.server.address().port}/api${p}`, { method: m, headers: { 'x-ascend-token': app.token, 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }); return { status: r.status, j: await r.json() }; };
  try {
    assert.equal((await api('PUT', '/discord', { url: 'https://example.com/x' })).status, 400);
    assert.equal((await api('POST', '/discord/test')).status, 400);                                  // nothing saved yet
    const r = await api('PUT', '/discord', { url: URL1, enabled: true });
    assert.equal(r.status, 200); assert.equal(r.j.configured, true); assert.ok(!JSON.stringify(r.j).includes(TOKEN));
    const t = await api('POST', '/discord/test');
    assert.equal(t.j.ok, true); assert.equal(sent.calls.length, 1); assert.equal(sent.calls[0].url, URL1); assert.equal(sent.calls[0].body.embeds[0].title, 'Test message');
    assert.equal(t.j.log[0].status, 'sent');
    assert.ok(!JSON.stringify((await api('GET', '/export')).j).includes(TOKEN));
    const rm = await api('DELETE', '/discord/url');
    assert.equal(rm.j.configured, false); assert.equal(rm.j.settings.enabled, false); assert.equal(D.getWebhookUrl(dataDir), null);
  } finally { app.server.close(); app.stopSync(); }
});

test('payload: neutral embed in the accent colour, allowed_mentions.parse is empty, no content field, mention text defanged, lengths capped', () => {
  const p = D.buildPayload({ title: 'Today @everyone', body: '@here ' + 'x'.repeat(2000), fields: [{ name: 'Top tasks', value: '• hello <@123>' }], now: at(8) });
  assert.deepEqual(p.allowed_mentions, { parse: [] });
  assert.equal(p.content, undefined);
  const e = p.embeds[0];
  assert.equal(e.color, 0x4fb3c9); assert.ok(!/@everyone/.test(e.title) && !/@here/.test(e.description) && !/<@123>/.test(e.fields[0].value));
  assert.ok(e.description.length <= 600);
  assert.equal(p.embeds.length, 1);
});

test('morning summary posts the real top tasks once; a second tick and a restart do not repeat it', async () => {
  const { db, dataDir } = setup(), f = stub({ status: 204 });
  const r = await D.tick({ db, dataDir, fetchImpl: f, now: at(8, 5), sleep: noSleep });
  assert.equal(r.sent.length, 1); assert.equal(f.calls.length, 1);
  const e = f.calls[0].body.embeds[0];
  assert.equal(e.title, "Today's mission"); assert.equal(f.calls[0].body.allowed_mentions.parse.length, 0);
  assert.equal(e.fields[0].name, 'Top tasks'); assert.match(e.fields[0].value, /^• /);
  assert.equal(r.sent[0], '2026-12-03|morning|');
  await D.tick({ db, dataDir, fetchImpl: f, now: at(8, 6), sleep: noSleep });
  assert.equal(f.calls.length, 1);
  assert.equal(db.prepare('SELECT count(*) n FROM discord_sent').get().n, 1);
  assert.equal(D.getLog(db)[0].status, 'sent');
});

test('quiet hours (shared with notifications), pause, off switch, per-type switch and missing URL all stop delivery', async () => {
  const { db, dataDir } = setup(), f = stub({ status: 204 });
  const go = now => D.tick({ db, dataDir, fetchImpl: f, now, sleep: noSleep });
  assert.equal((await go(at(23, 0))).skipped, 'quiet'); assert.equal((await go(at(6, 30))).skipped, 'quiet');
  N.saveSettings(db, { quiet: { on: true, start: '08:00', end: '09:00' } });
  assert.equal((await go(at(8, 30))).skipped, 'quiet');                       // the notification quiet hours, not a Discord copy
  N.saveSettings(db, { quiet: { on: false } });
  N.pause(db, { minutes: 60 }, at(8, 0)); assert.equal((await go(at(8, 30))).skipped, 'paused'); N.pause(db, { off: true }, at(8, 0));
  D.saveSettings(db, { types: { morning: false } }); await go(at(8, 30)); assert.equal(f.calls.length, 0);
  D.saveSettings(db, { types: { morning: true }, enabled: false }); assert.equal((await go(at(8, 30))).skipped, 'off');
  D.saveSettings(db, { enabled: true }); D.removeWebhookUrl(dataDir); assert.equal((await go(at(8, 30))).skipped, 'no_webhook');
  assert.equal(f.calls.length, 0);
});

test('daily cap: at most max_per_day messages, counted from the synced record', async () => {
  const { db, dataDir } = setup(), f = stub({ status: 204 });
  N.saveSettings(db, { max_per_day: 2 });
  S.saveResource(db, { provider: 'UWorld', name: 'Qbank', total_items: 100, completed_items: 10, expires_on: '2026-12-04' });
  const r = await D.tick({ db, dataDir, fetchImpl: f, now: at(21, 0), sleep: noSleep });         // morning, study, evening, expiry ... all due by 21:00 (stale ones are dropped)
  assert.ok(f.calls.length <= 2, `posted ${f.calls.length}`); assert.equal(db.prepare('SELECT count(*) n FROM discord_sent').get().n, f.calls.length);
  const r2 = await D.tick({ db, dataDir, fetchImpl: f, now: at(21, 1), sleep: noSleep });
  assert.ok(f.calls.length <= 2); assert.ok([r.skipped, r2.skipped].includes('cap') || f.calls.length < 2);
});

test('429: a short retry_after is waited out once and the message is delivered; a long one is deferred with a backoff and nothing more is sent until it passes', async () => {
  const { db, dataDir } = setup();
  const waits = [], sleep = async ms => { waits.push(ms); };
  const f = stub({ status: 429, json: { retry_after: 1.5, global: false } }, { status: 204 });
  const r = await D.tick({ db, dataDir, fetchImpl: f, now: at(8, 5), sleep });
  assert.equal(r.sent.length, 1); assert.equal(f.calls.length, 2); assert.ok(waits[0] >= 1500 && waits[0] < 3000);
  assert.match(D.getLog(db)[0].detail, /rate-limit/);
  // long wait: not slept on, not retried
  const db2 = fresh(), dir2 = tmp('dc-data-'); D.setWebhookUrl(dir2, URL1); D.saveSettings(db2, { enabled: true });
  const f2 = stub({ status: 429, json: { retry_after: 120 } }, { status: 204 });
  const w2 = []; const r2 = await D.tick({ db: db2, dataDir: dir2, fetchImpl: f2, now: at(8, 5), sleep: async ms => w2.push(ms) });
  assert.equal(r2.skipped, 'rate_limited'); assert.equal(f2.calls.length, 1); assert.deepEqual(w2, []);
  assert.equal(D.getLog(db2)[0].status, 'rate_limited'); assert.equal(db2.prepare('SELECT count(*) n FROM discord_sent').get().n, 0);
  assert.equal((await D.tick({ db: db2, dataDir: dir2, fetchImpl: f2, now: at(8, 6), sleep: noSleep })).skipped, 'backoff'); assert.equal(f2.calls.length, 1);   // no spam
  assert.equal((await D.tick({ db: db2, dataDir: dir2, fetchImpl: f2, now: at(8, 8), sleep: noSleep })).sent.length, 1);                                             // after 2 min it tries again
  // Retry-After header is honoured when the body has none
  const f3 = stub({ status: 429, headers: { 'retry-after': '2' } }, { status: 204 });
  const r3 = await D.postWebhook(URL1, {}, { fetchImpl: f3, sleep: noSleep }); assert.equal(r3.ok, true); assert.equal(r3.retried, true);
  // a second 429 is returned, not retried again
  const f4 = stub({ status: 429, json: { retry_after: 1 } });
  const r4 = await D.postWebhook(URL1, {}, { fetchImpl: f4, sleep: noSleep }); assert.equal(r4.ok, false); assert.equal(f4.calls.length, 2);
});

test('network errors and 5xx back off exponentially (1, 2, 4 minutes) and one failure ends the tick; a dead webhook (404) waits hours', async () => {
  const { db, dataDir } = setup();
  const f = stub({ throw: 'ECONNRESET' });
  assert.equal((await D.tick({ db, dataDir, fetchImpl: f, now: at(8, 5), sleep: noSleep })).skipped, 'failed'); assert.equal(f.calls.length, 1);
  const until = () => (new Date(D.getBackoff(db).until) - at(8, 5)) / 60000;
  assert.equal(until(), 1);
  assert.equal((await D.tick({ db, dataDir, fetchImpl: f, now: at(8, 5), sleep: noSleep })).skipped, 'backoff');
  await D.tick({ db, dataDir, fetchImpl: f, now: at(8, 7), sleep: noSleep });
  assert.equal(D.getBackoff(db).fails, 2); assert.equal((new Date(D.getBackoff(db).until) - at(8, 7)) / 60000, 2);
  await D.tick({ db, dataDir, fetchImpl: stub({ status: 500 }), now: at(8, 10), sleep: noSleep });
  assert.equal((new Date(D.getBackoff(db).until) - at(8, 10)) / 60000, 4);
  assert.equal(D.getLog(db)[0].status, 'failed'); assert.ok(D.getLog(db)[0].detail);
  const f404 = stub({ status: 404, json: { message: 'Unknown Webhook' } });
  await D.tick({ db, dataDir, fetchImpl: f404, now: at(8, 30), sleep: noSleep });
  assert.equal((new Date(D.getBackoff(db).until) - at(8, 30)) / 60000, 360); assert.match(D.getBackoff(db).last_error, /not valid/);
  // a successful test message clears the backoff
  assert.equal((await D.sendTest({ db, dataDir, fetchImpl: stub({ status: 204 }), now: at(8, 31) })).ok, true); assert.deepEqual(D.getBackoff(db), {});
});

test('two devices: the second sees "already sent" through sync and stays quiet; the record carries no URL', async () => {
  const vault = tmp('dc-vault-');
  const A = setup(), B = setup();
  const fa = stub({ status: 204 }), fb = stub({ status: 204 });
  const tickA = () => D.tick({ db: A.db, dataDir: A.dataDir, vaultDir: vault, fetchImpl: fa, now: at(8, 5), sleep: noSleep, afterSend: () => writeSyncFile(A.db, vault) });
  const tickB = () => D.tick({ db: B.db, dataDir: B.dataDir, vaultDir: vault, fetchImpl: fb, now: at(8, 6), sleep: noSleep, afterSend: () => writeSyncFile(B.db, vault) });
  writeSyncFile(B.db, vault);                                        // B has announced itself before A posts
  assert.equal((await tickA()).sent.length, 1);
  assert.equal((await tickB()).sent.length, 0);                      // B merges A's file first, finds the key
  assert.equal(fa.calls.length, 1); assert.equal(fb.calls.length, 0);
  const row = B.db.prepare('SELECT * FROM discord_sent').get();
  assert.equal(row.key, '2026-12-03|morning|'); assert.notEqual(row.device, '');
  assert.ok(!fs.readdirSync(path.join(vault, 'MCAT Ascend Sync')).some(f => fs.readFileSync(path.join(vault, 'MCAT Ascend Sync', f), 'utf8').includes(TOKEN)));
  // the cap is shared too: B counts A's post
  N.saveSettings(B.db, { max_per_day: 1 });
  S.saveResource(B.db, { provider: 'UWorld', name: 'Qbank', total_items: 100, completed_items: 10, expires_on: '2026-12-04' });
  assert.equal((await D.tick({ db: B.db, dataDir: B.dataDir, vaultDir: vault, fetchImpl: fb, now: at(11, 30), sleep: noSleep })).skipped, 'cap'); assert.equal(fb.calls.length, 0);
});

test('weekly report: Sunday evening only, from stored data, and silent when nothing was recorded', async () => {
  const { db, dataDir } = setup(), f = stub({ status: 204 });
  N.saveSettings(db, { types: { morning: { on: false }, study: { on: false }, evening: { on: false }, anki: { on: false }, expiry: { on: false } } });
  const sun = (h, m = 0) => at(h, m, 6);                                   // Sun Dec 6 2026
  assert.equal(sun(19).getDay(), 0);
  assert.equal((await D.tick({ db, dataDir, fetchImpl: f, now: sun(19, 5), sleep: noSleep })).sent.length, 0);   // empty week: nothing to say
  for (let i = 0; i < 12; i++) S.recordAttempt(db, { source: 'uworld', external_id: 'w' + i, concept_id: 'titration', correct: i % 3 !== 0, confidence: 3, attempted_at: new Date(2026, 11, 2, 10, i).toISOString() });
  assert.equal((await D.tick({ db, dataDir, fetchImpl: f, now: at(19, 5, 5), sleep: noSleep })).sent.length, 0);   // Saturday
  assert.equal((await D.tick({ db, dataDir, fetchImpl: f, now: sun(18, 55), sleep: noSleep })).sent.length, 0);    // before 19:00
  const r = await D.tick({ db, dataDir, fetchImpl: f, now: sun(19, 5), sleep: noSleep });
  assert.equal(r.sent.length, 1);
  const e = f.calls[0].body.embeds[0];
  assert.match(e.title, /^Week in review, 2026-11-30 to 2026-12-06$/); assert.match(e.fields[0].value, /^12 logged, 67% correct/);
  await D.tick({ db, dataDir, fetchImpl: f, now: sun(19, 20), sleep: noSleep }); assert.equal(f.calls.length, 1);
});

test('milestones: streak 7/14/30, a finished plan phase, a logged full-length; each once, none when old, none for a short streak', async () => {
  const { db, dataDir } = setup(), f = stub({ status: 204 });
  N.saveSettings(db, { types: { morning: { on: false }, study: { on: false }, evening: { on: false }, anki: { on: false }, expiry: { on: false } }, max_per_day: 10 });
  const now = at(15, 0);
  const study = n => { for (let i = 0; i < n; i++) { const d = new Date(2026, 11, 3 - i, 10); S.recordAttempt(db, { source: 'uworld', external_id: `s${n}-${i}`, concept_id: 'titration', correct: true, attempted_at: d.toISOString() }); } };
  study(6); assert.deepEqual(D.milestones(db, now).filter(m => /streak/.test(m.key)), []);
  study(7);
  let m = D.milestones(db, now).filter(m => /streak/.test(m.key)); assert.equal(m.length, 1); assert.match(m[0].title, /^7 days/); assert.equal(m[0].key, 'milestone|streak7|2026-11-27');
  await D.tick({ db, dataDir, fetchImpl: f, now, sleep: noSleep }); await D.tick({ db, dataDir, fetchImpl: f, now: at(15, 5), sleep: noSleep });
  assert.equal(f.calls.length, 1); assert.doesNotMatch(JSON.stringify(f.calls[0].body), /lose|behind|don.t break/i);
  // an old crossing is not announced late (streak 10 > 7 + 2)
  study(10); assert.deepEqual(D.milestones(db, now).filter(m => /streak/.test(m.key)), []);
  // full-length logged today, with a previous one for the delta; an old one is ignored
  S.saveExam(db, { taken_on: '2026-10-01', provider: 'AAMC', name: 'FL1', total: 500 });
  S.saveExam(db, { taken_on: '2026-12-02', provider: 'AAMC', name: 'FL3', cp: 128, cars: 127, bb: 129, ps: 128 });
  const fl = D.milestones(db, now).filter(x => /\|fl\|/.test(x.key)); assert.equal(fl.length, 1); assert.match(fl[0].body, /AAMC FL3: 512 \(\+12 vs the previous one\)/); assert.equal(fl[0].fields.length, 4);
  // plan phase complete: all items done, last checkmark within 2 days
  const day = db.prepare("INSERT INTO plan_day(date,dow,type,phase,note) VALUES ('2026-12-02','Wed','PHASE 1 · TEST','phase1','')").run();
  db.prepare("INSERT INTO plan_item(uid,date,idx,label,cat,done_at,updated_at) VALUES ('u1','2026-12-02',0,'Do the thing','qbank',?,?)").run(at(9).toISOString(), at(9).toISOString());
  const ph = D.milestones(db, now).filter(x => /\|phase\|/.test(x.key)); assert.equal(ph.length, 1); assert.equal(ph[0].key, 'milestone|phase|phase1');
  db.prepare("UPDATE plan_item SET done_at=?").run(new Date(2026, 10, 20).toISOString());
  assert.equal(D.milestones(db, now).filter(x => /\|phase\|/.test(x.key)).length, 0);
  // switching the milestone type off silences them
  D.saveSettings(db, { types: { milestone: false } }); const n0 = f.calls.length;
  await D.tick({ db, dataDir, fetchImpl: f, now: at(15, 10), sleep: noSleep }); assert.equal(f.calls.length, n0);
});

test('notification routing: a type can be Discord-only (local box off) and the local poll no longer shows it; Discord still uses the same due logic', async () => {
  const { db, dataDir } = setup(), f = stub({ status: 204 });
  N.saveSettings(db, { types: { morning: { local: false } } });
  assert.deepEqual(N.pollDue(db, at(8, 5)).items.filter(i => i.type === 'morning'), []);
  assert.ok(N.eligible(db, at(8, 5), N.getSettings(db), N.getShifts(db), 'all').some(d => d.t === 'morning'));
  assert.equal((await D.tick({ db, dataDir, fetchImpl: f, now: at(8, 5), sleep: noSleep })).sent[0], '2026-12-03|morning|');
  assert.equal(N.getSettings(db).types.study.local, true);
});

test('sync merge keeps the earliest post for a key and ignores nothing else', async () => {
  const { mergeSnapshot } = await import('../server/engine/sync.js');
  const db = fresh();
  const snap = (device, sent_at) => ({ format: 1, device, discord_sent: [{ key: 'k', type: 'morning', day: '2026-12-03', title: 'x', device, sent_at, updated_at: sent_at }] });
  mergeSnapshot(db, snap('b', '2026-12-03T13:00:10.000Z')); mergeSnapshot(db, snap('a', '2026-12-03T13:00:05.000Z')); mergeSnapshot(db, snap('c', '2026-12-03T13:00:30.000Z'));
  assert.equal(db.prepare('SELECT device FROM discord_sent').get().device, 'a');
});

// ---------- real HTTP delivery (local capture server stands in for discord.com) ----------
import http from 'node:http';
import { httpFetch } from '../server/engine/httpFetch.js';

async function capture(handler) {
  const posts = [];
  const srv = http.createServer((req, res) => {
    let b = ''; req.on('data', c => (b += c));
    req.on('end', () => { posts.push({ url: req.url, headers: req.headers, raw: b }); handler ? handler(req, res, posts.length) : res.writeHead(204).end(); });
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const origin = `http://127.0.0.1:${srv.address().port}`;
  D._allowTestOrigin(origin);
  return { posts, origin, url: `${origin}/api/webhooks/123456789012345678/${TOKEN}`, close: () => { D._allowTestOrigin(null); srv.close(); } };
}

test('delivery over real HTTP: test message and scheduled tick both arrive with JSON, content-length and a User-Agent (httpFetch = the jitless transport)', async () => {
  const cap = await capture();
  try {
    const dataDir = tmp('dc-int-'), vault = tmp('dc-vault-');
    const app = createApp({ dataDir, vaultDir: vault, fetchImpl: httpFetch });
    S.updateProfile(app.db, { daily_hours: 4, rest_days: [] });
    seedCurriculum(app.db);
    D.setWebhookUrl(dataDir, cap.url);
    const base = await new Promise(r => app.server.listen(0, '127.0.0.1', () => r(`http://127.0.0.1:${app.server.address().port}`)));
    const api = async (m, p, body) => (await fetch(base + '/api' + p, { method: m, headers: { 'content-type': 'application/json', 'x-ascend-token': app.token, authorization: `Bearer ${app.token}` }, body: body ? JSON.stringify(body) : undefined })).json();
    const t = await api('POST', '/discord/test');
    assert.equal(t.ok, true, JSON.stringify(t));
    assert.equal(cap.posts.length, 1);
    const p = cap.posts[0];
    assert.equal(p.headers['content-type'], 'application/json'); assert.ok(p.headers['user-agent'], 'Discord/Cloudflare reject requests without a User-Agent');
    assert.equal(+p.headers['content-length'], Buffer.byteLength(p.raw)); assert.equal(JSON.parse(p.raw).embeds[0].title, 'Test message');
    D.saveSettings(app.db, { enabled: true });
    const r = await app.discordTick(at(8, 5));
    assert.ok(r.sent.length >= 1, JSON.stringify(r));
    assert.equal(cap.posts.length, 1 + r.sent.length);
    const st = await api('GET', '/discord');
    assert.equal(st.log[0].status, 'sent'); assert.equal(st.log.at(-1).type, 'test'); assert.ok(st.log.every(l => l.http === 204 || l.http === 200));
    app.stopSync(); app.server.close();
  } finally { cap.close(); }
});

test('failures are explained: Cloudflare-style 403 (HTML) is not treated as a dead webhook; 404 JSON is; network error says it could not reach Discord', async () => {
  let mode = 'cf';
  const cap = await capture((req, res) => mode === 'cf' ? res.writeHead(403, { 'content-type': 'text/html' }).end('error code: 1010') : res.writeHead(404, { 'content-type': 'application/json' }).end('{"message":"Unknown Webhook","code":10015}'));
  try {
    const { db, dataDir } = setup(); D.setWebhookUrl(dataDir, cap.url);
    let r = await D.sendTest({ db, dataDir, fetchImpl: httpFetch, now: at(8) });
    assert.equal(r.ok, false); assert.match(r.message, /network refused the request \(HTTP 403/);
    const tk = await D.tick({ db, dataDir, fetchImpl: httpFetch, now: at(8, 5) });
    assert.equal(tk.skipped, 'failed');
    const bo = D.getBackoff(db); assert.ok(new Date(bo.until) - at(8, 5) <= 60000, 'a 403 from the CDN must not park delivery for 6 hours');
    mode = 'dead';
    r = await D.sendTest({ db, dataDir, fetchImpl: httpFetch, now: at(9) });
    assert.match(r.message, /webhook is not valid/);
    const dead = D.state(db, dataDir, at(9));
    assert.ok(dead.log[0].detail && dead.log[0].via, 'log carries detail and transport');
  } finally { cap.close(); }
  const { db, dataDir } = setup(); D.setWebhookUrl(dataDir, URL1);
  const r = await D.sendTest({ db, dataDir, fetchImpl: () => Promise.reject(new Error('getaddrinfo ENOTFOUND discord.com')), now: at(8) });
  assert.match(r.message, /Could not reach Discord: getaddrinfo ENOTFOUND/);
});

test('scheduler run records last_tick so a silent scheduler is visible in GET /api/discord', async () => {
  const { db, dataDir } = setup(); const f = stub({ status: 204 });
  const sch = D.createDiscordScheduler({ db, dataDir, getVaultDir: () => null }, { fetchImpl: f });
  await sch.tick(at(3, 0));
  const lt = D.state(db, dataDir).last_tick; assert.equal(lt.skipped, 'quiet'); assert.ok(lt.at);
});

test('httpFetch default User-Agent, and HTTPS_PROXY makes it CONNECT through the proxy', async () => {
  const seen = []; const srv = http.createServer((q, s) => { seen.push(q.headers['user-agent']); s.end('ok'); });
  const proxyHits = []; const proxy = http.createServer(); proxy.on('connect', (req, sock) => { proxyHits.push(req.url); sock.end('HTTP/1.1 502 Bad Gateway\r\n\r\n'); });
  await Promise.all([srv, proxy].map(x => new Promise(r => x.listen(0, '127.0.0.1', r))));
  const old = process.env.HTTPS_PROXY;
  try {
    await (await httpFetch(`http://127.0.0.1:${srv.address().port}/`)).text(); assert.match(seen[0], /MCATAscend/);
    process.env.HTTPS_PROXY = `http://127.0.0.1:${proxy.address().port}`;
    await assert.rejects(httpFetch('https://discord.com/api/webhooks/x'), /proxy refused the tunnel \(HTTP 502\)/);
    assert.deepEqual(proxyHits, ['discord.com:443']);
  } finally { if (old === undefined) delete process.env.HTTPS_PROXY; else process.env.HTTPS_PROXY = old; srv.close(); proxy.close(); }
});
