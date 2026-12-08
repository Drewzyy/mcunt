// Discord webhook notifications. ONE-WAY: the app posts embeds to a channel through a webhook URL the user pastes. There is no bot, no token,
// nothing is read from Discord, and slash commands are NOT possible without a bot (not built).
//  - The webhook URL is a secret (anyone holding it can post to the channel). It is kept ONLY in <dataDir>/discord.secret.json (mode 0600),
//    never in the database, the backups, the JSON export, or the vault sync snapshot.
//  - What is due comes from notifications.js (`eligible` + `content`), the same source as desktop / in-app delivery. Weekly report and
//    milestones are Discord-only additions built from stored records (reports.js, streakInfo, plan, exams).
//  - Only one device should post a message: every message has a deterministic key (<day>|<type>|<detail>); after a successful post the key is
//    written to the synced `discord_sent` table, and every device checks it (after merging the other devices' sync files) before posting.
//    Residual race: two devices that both pass the check inside the same sync window can both post once; see PROGRESS.md.
//  - Tone: neutral. allowed_mentions.parse = [] on every payload, so nothing here can ping anyone.
import fs from 'node:fs';
import path from 'node:path';
import { getMeta, setMeta } from '../db.js';
import { ValidationError, today, streakInfo } from './services.js';
import * as N from './notifications.js';
import { buildReport } from './reports.js';
import { planToday } from './plan.js';
import { deviceInfo, importSyncFiles } from './sync.js';

export const ACCENT = 0x4fb3c9;
export const DISCORD_TYPES = ['morning', 'study', 'evening', 'anki', 'expiry', 'weekly', 'milestone'];
export const DISCORD_LABEL = { ...N.TYPE_LABEL, weekly: 'Weekly report (Sunday evening)', milestone: 'Milestones (streaks, plan phases, full-length scores)' };
export const WEEKLY_AT = '19:00';          // Sunday, local time
export const STREAK_MILESTONES = [7, 14, 30];
const LOG_MAX = 30;
const SECRET_FILE = 'discord.secret.json';
const MAX_RETRY_WAIT_S = 30;               // a 429 asking for longer than this is deferred, not slept on
export const USER_AGENT = 'MCATAscend/0.13 (local notifications; webhook client)'; // Discord's CDN (Cloudflare) answers 403 to requests with no User-Agent
const BACKOFF_MIN = [1, 2, 4, 8, 16, 30];  // minutes, after consecutive failures

// https://discord.com/api/webhooks/<id>/<token>, also discordapp.com, ptb. and canary., with an optional /v<N>
export const WEBHOOK_RE = /^https:\/\/(?:(?:ptb|canary)\.)?(?:discord|discordapp)\.com\/api\/(?:v\d+\/)?webhooks\/(\d{15,25})\/([A-Za-z0-9._-]{20,120})$/;
// TEST ONLY: lets an integration test point the webhook at a local capture server (http://127.0.0.1:<port>/api/webhooks/<id>/<token>).
let testOrigin = null;
export function _allowTestOrigin(origin) { testOrigin = origin || null; }
const testRe = () => testOrigin ? new RegExp('^' + testOrigin.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '/api/webhooks/(\\d{15,25})/([A-Za-z0-9._-]{20,120})$') : null;
const matchWebhook = u => WEBHOOK_RE.exec(u) || testRe()?.exec(u) || null;
export function validateWebhook(url) {
  const u = String(url ?? '').trim();
  const m = matchWebhook(u);
  if (!m) throw new ValidationError('That does not look like a Discord webhook URL. It should be https://discord.com/api/webhooks/<id>/<token> (Channel settings → Integrations → Webhooks → Copy Webhook URL).');
  return { url: u, id: m[1], token: m[2] };
}
export function maskUrl(url) {
  const m = WEBHOOK_RE.exec(url || ''); if (!m) return null;
  return `https://discord.com/api/webhooks/${m[1].slice(0, 4)}…${m[1].slice(-3)}/${'•'.repeat(8)}${m[2].slice(-4)}`;
}

// ---------- secret storage (local file, not the DB) ----------
const secretPath = dir => path.join(dir, SECRET_FILE);
export function getWebhookUrl(dir) {
  try { const u = JSON.parse(fs.readFileSync(secretPath(dir), 'utf8')).webhook_url; return matchWebhook(u) ? u : null; } catch { return null; }
}
export function setWebhookUrl(dir, url) {
  const { url: ok } = validateWebhook(url);
  fs.mkdirSync(dir, { recursive: true });
  const f = secretPath(dir), tmp = f + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify({ webhook_url: ok }), { mode: 0o600 }); fs.renameSync(tmp, f);
  try { fs.chmodSync(f, 0o600); } catch {}
}
export function removeWebhookUrl(dir) { try { fs.rmSync(secretPath(dir), { force: true }); } catch {} }

// ---------- settings (per device; no secret in here) ----------
export const DEFAULT_SETTINGS = { enabled: false, types: Object.fromEntries(DISCORD_TYPES.map(t => [t, true])) };
export function getSettings(db) {
  let saved = {}; try { saved = JSON.parse(getMeta(db, 'discord_settings') || '{}'); } catch {}
  return { enabled: !!saved.enabled, types: Object.fromEntries(DISCORD_TYPES.map(t => [t, saved.types?.[t] ?? true])) };
}
export function saveSettings(db, b = {}) {
  const s = getSettings(db);
  if ('enabled' in b) s.enabled = !!b.enabled;
  for (const t of DISCORD_TYPES) if (b.types && t in b.types) s.types[t] = !!b.types[t];
  setMeta(db, 'discord_settings', JSON.stringify(s));
  return s;
}

// ---------- delivery log + backoff (per device, small, visible in Settings) ----------
export function getLog(db) { try { return JSON.parse(getMeta(db, 'discord_log') || '[]'); } catch { return []; } }
function addLog(db, e) { setMeta(db, 'discord_log', JSON.stringify([e, ...getLog(db)].slice(0, LOG_MAX))); }
export function getBackoff(db) { try { return JSON.parse(getMeta(db, 'discord_backoff') || '{}'); } catch { return {}; } }
export const transport = () => (globalThis.fetch?.name === 'httpFetch' ? 'node:https fallback' : 'fetch');
const setBackoff = (db, b) => setMeta(db, 'discord_backoff', JSON.stringify(b));

// ---------- payload ----------
const clip = (s, n) => { s = String(s ?? ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
// zero-width space after "@" so user-authored text (task titles) can never read as a mention; allowed_mentions already prevents pings
const safe = s => String(s ?? '').replace(/@/g, '@​');
export function buildPayload({ title, body, fields = [], now = new Date() }) {
  return {
    username: 'MCAT Ascend',
    allowed_mentions: { parse: [] },
    embeds: [{
      title: clip(safe(title), 120), ...(body ? { description: clip(safe(body), 600) } : {}), color: ACCENT,
      ...(fields.length ? { fields: fields.slice(0, 6).map(f => ({ name: clip(safe(f.name), 60), value: clip(safe(f.value), 300), ...(f.inline ? { inline: true } : {}) })) } : {}),
      footer: { text: 'MCAT Ascend' }, timestamp: now.toISOString(),
    }],
  };
}

/**
 * POST one payload. Returns { ok, status, retry_after?, error? }; never throws. A 429 whose retry_after is <= 30 s is waited out ONCE
 * and retried once; anything longer (or a second 429) is returned for the caller to back off on. No other status is retried here.
 */
export async function postWebhook(url, payload, { fetchImpl, sleep = ms => new Promise(r => setTimeout(r, ms)) } = {}) {
  const f = fetchImpl || globalThis.fetch;
  const once = async () => {
    try {
      const r = await f(url, { method: 'POST', headers: { 'content-type': 'application/json', 'user-agent': USER_AGENT, accept: 'application/json' }, body: JSON.stringify(payload), signal: AbortSignal.timeout(15000) });
      if (r.ok) return { ok: true, status: r.status };
      let j = {}, json = false; try { j = await r.json(); json = true; } catch {}
      const hdr = Number(r.headers?.get?.('retry-after'));
      const ra = r.status === 429 ? (Number.isFinite(+j.retry_after) && j.retry_after != null ? +j.retry_after : Number.isFinite(hdr) && hdr > 0 ? hdr : 5) : undefined;
      return { ok: false, status: r.status, json, ...(ra != null ? { retry_after: ra } : {}), error: clip(j.message || `HTTP ${r.status}`, 200) };
    } catch (e) { return { ok: false, status: 0, error: clip(e.name === 'TimeoutError' ? 'timed out' : e.message || 'network error', 200) }; }
  };
  let r = await once();
  if (r.status === 429 && r.retry_after <= MAX_RETRY_WAIT_S) { await sleep(Math.ceil(r.retry_after * 1000) + 250); r = await once(); r.retried = true; }
  return r;
}

/** One plain sentence for the Settings page and the test-message endpoint. */
export function explain(r) {
  if (r.ok) return null;
  const d = r.error ? ` (${r.error})` : '';
  if (r.status === 0) return `Could not reach Discord: ${r.error || 'network error'}. Check the internet connection, a VPN/proxy or a firewall blocking discord.com.`;
  if (r.status === 429) return `Discord is rate limiting this webhook; it asked to wait ${Math.ceil(r.retry_after || 0)} s.`;
  if (r.status === 401 || r.status === 404 || (r.status === 403 && r.json)) return `Discord says this webhook is not valid${d}. It was probably deleted: create a new one and paste it here.`;
  if (r.status === 403) return `Discord's network refused the request (HTTP 403, not from the webhook itself)${d}. Usually a VPN, proxy or firewall in the way.`;
  if (r.status === 400) return `Discord rejected the message (HTTP 400)${d}.`;
  return `Discord answered HTTP ${r.status}${d}.`;
}

// ---------- what to send ----------
const dayKey = (day, type, detail = '') => `${day}|${type}|${detail}`;

function weeklyContent(db, now) {
  const r = buildReport(db, { period: 'week', now });
  const fields = [];
  const q = r.questions;
  if (q.n) fields.push({ name: 'Questions', value: `${q.n} logged${q.accuracy != null ? `, ${Math.round(q.accuracy * 100)}% correct` : ''}${q.delta != null ? ` (${q.delta >= 0 ? '+' : ''}${Math.round(q.delta * 100)} points vs the week before)` : ''}`, inline: false });
  if (r.time.any) fields.push({ name: 'Time', value: `${r.time.focus_minutes} min focus blocks, ${r.time.question_minutes} min on questions, ${r.time.anki_minutes} min Anki`, inline: false });
  if (r.plan.imported && r.plan.total >= 3) fields.push({ name: 'Plan', value: `${r.plan.done} of ${r.plan.total} items done`, inline: true });
  if (r.anki.n) fields.push({ name: 'Anki retention', value: `${Math.round(r.anki.retention * 100)}% over ${r.anki.n} reviews`, inline: true });
  const fl = r.full_lengths.in_period.filter(e => e.total).at(-1);
  if (fl) fields.push({ name: 'Full-length', value: `${fl.total}${r.full_lengths.latest_delta ? ` (${r.full_lengths.latest_delta.total >= 0 ? '+' : ''}${r.full_lengths.latest_delta.total} vs ${r.full_lengths.latest_delta.from})` : ''}`, inline: true });
  if (!fields.length) return null; // nothing recorded this week: say nothing
  return { title: `Week in review, ${r.start} to ${r.end}`, body: r.enough_data ? null : 'A light week in the data, so few comparisons are shown. The full report is in the app.', fields };
}

const isoDaysAgo = (now, n) => new Date(now.getTime() - n * 86400000).toISOString();
export function milestones(db, now = new Date()) {
  const out = [];
  // streak: highest threshold reached within the last 2 days of crossing it (never announce an old threshold late)
  const st = streakInfo(db, now);
  const hit = [...STREAK_MILESTONES].reverse().find(n => st.streak >= n && st.streak - n <= 2);
  if (hit) {
    const d = new Date(now); const startsFrom = new Date(d.getFullYear(), d.getMonth(), d.getDate() - (st.streak - 1));
    const studiedToday = st.last7[6]?.active; if (!studiedToday) startsFrom.setDate(startsFrom.getDate() - 1);
    out.push({ key: `milestone|streak${hit}|${today(startsFrom)}`, title: `${hit} days in a row`, body: `You have studied on ${st.streak} consecutive days. Rest days are fine too; this is only a note.` });
  }
  // plan phase complete: every non-life item of a phase done, last checkmark within 2 days
  let plan = null; try { plan = planToday(db, null, now); } catch {}
  for (const p of plan?.phases || []) {
    if (!p.total || p.done < p.total) continue;
    const last = db.prepare("SELECT max(i.done_at) m FROM plan_item i JOIN plan_day d ON d.date=i.date WHERE d.phase IS ? AND i.cat!='life' AND i.done_at IS NOT NULL").get(p.phase === 'other' ? null : p.phase)?.m;
    if (last && last >= isoDaysAgo(now, 2)) out.push({ key: `milestone|phase|${p.phase}`, title: 'Plan phase complete', body: `${p.label || p.phase}: all ${p.total} items are checked off (${p.start} to ${p.end}).` });
  }
  // full-length logged in the last 3 days
  const exams = db.prepare('SELECT uid,taken_on,provider,name,total,cp,cars,bb,ps FROM exam WHERE total IS NOT NULL ORDER BY taken_on, id').all();
  exams.forEach((e, i) => {
    if (e.taken_on < today(new Date(now.getTime() - 3 * 86400000))) return;
    const prev = exams[i - 1];
    out.push({ key: `milestone|fl|${e.uid}`, title: 'Full-length score logged',
      body: `${[e.provider, e.name].filter(Boolean).join(' ')}: ${e.total}${prev ? ` (${e.total - prev.total >= 0 ? '+' : ''}${e.total - prev.total} vs the previous one)` : ''}.`,
      fields: [e.cp, e.cars, e.bb, e.ps].some(x => x != null) ? [['CP', e.cp], ['CARS', e.cars], ['BB', e.bb], ['PS', e.ps]].filter(x => x[1] != null).map(([name, value]) => ({ name, value: String(value), inline: true })) : [] });
  });
  return out;
}

/** Everything Discord could post right now, in priority order, before dedupe/cap. Each: { type, key, title, body, fields }. */
export function candidates(db, now, s = N.getSettings(db)) {
  const day = today(now), min = now.getHours() * 60 + now.getMinutes(), out = [];
  if (now.getDay() === 0 && min >= N.toMin(WEEKLY_AT) && min - N.toMin(WEEKLY_AT) <= N.STALE_MIN) {
    const c = weeklyContent(db, now); if (c) out.push({ type: 'weekly', key: dayKey(day, 'weekly'), ...c });
  }
  for (const m of milestones(db, now)) out.push({ type: 'milestone', ...m });
  const shifts = N.getShifts(db);
  const due = N.eligible(db, now, s, shifts, 'all').sort((a, b) => ({ expiry: 0, anki: 1, morning: 2, study: 3, evening: 4 }[a.t] - { expiry: 0, anki: 1, morning: 2, study: 3, evening: 4 }[b.t]) || a.at - b.at);
  for (const d of due) {
    if (min - d.at > N.STALE_MIN) continue; // a reminder long past its time is dropped, same rule as the desktop
    const c = N.content(db, d.t, now, d.key); if (!c) continue;
    out.push({ type: d.t, key: dayKey(day, d.t, d.k), ...c });
  }
  return out;
}

// ---------- one scheduler tick ----------
const sentToday = (db, day) => db.prepare('SELECT count(*) n FROM discord_sent WHERE day=?').get(day).n;
export const isSent = (db, key) => !!db.prepare('SELECT 1 FROM discord_sent WHERE key=?').get(key);

/**
 * Posts whatever is due and not yet posted by any device. Never throws. Stops at the first failure (no hammering) and records a backoff.
 * `pullSync` (optional) merges the other devices' sync files first, so their "already sent" rows are visible before we decide.
 */
export async function tick({ db, dataDir, vaultDir, fetchImpl, now = new Date(), sleep, afterSend } = {}) {
  const res = { sent: [], skipped: null };
  const ds = getSettings(db);
  if (!ds.enabled) return { ...res, skipped: 'off' };
  const url = getWebhookUrl(dataDir); if (!url) return { ...res, skipped: 'no_webhook' };
  const ns = N.getSettings(db);
  if (N.pausedNow(ns, now)) return { ...res, skipped: 'paused' };
  if (N.inQuiet(ns.quiet, now.getHours() * 60 + now.getMinutes())) return { ...res, skipped: 'quiet' };
  const bo = getBackoff(db); if (bo.until && new Date(bo.until) > now) return { ...res, skipped: 'backoff', until: bo.until };
  if (vaultDir && getMeta(db, 'sync_enabled') !== '0' && fs.existsSync(vaultDir)) { try { importSyncFiles(db, vaultDir); } catch {} }
  const day = today(now), me = deviceInfo(db);
  for (const c of candidates(db, now, ns)) {
    if (!ds.types[c.type]) continue;
    if (isSent(db, c.key)) continue;                                   // already posted, here or on another device
    if (sentToday(db, day) >= ns.max_per_day) { res.skipped = 'cap'; break; }
    const r = await postWebhook(url, buildPayload({ title: c.title, body: c.body, fields: c.fields, now }), { fetchImpl, sleep });
    const entry = { at: now.toISOString(), type: c.type, title: c.title, http: r.status, via: transport() };
    if (r.ok) {
      db.prepare('INSERT OR IGNORE INTO discord_sent(key,type,day,title,device,sent_at) VALUES (?,?,?,?,?,?)').run(c.key, c.type, day, c.title, me.id, now.toISOString());
      addLog(db, { ...entry, status: 'sent', ...(r.retried ? { detail: 'sent after a rate-limit wait' } : {}) }); setBackoff(db, {});
      res.sent.push(c.key); try { afterSend?.(); } catch {}
      continue;
    }
    // failure: record it, back off, stop this tick
    const fails = (bo.fails || 0) + 1;
    let waitMin = BACKOFF_MIN[Math.min(fails - 1, BACKOFF_MIN.length - 1)], status = 'failed', detail = r.error;
    if (r.status === 429) { status = 'rate_limited'; waitMin = Math.max(1, Math.ceil((r.retry_after || 60) / 60)); detail = `Discord asked to wait ${Math.ceil(r.retry_after)} s`; }
    else if ([401, 404].includes(r.status) || (r.status === 403 && r.json)) { waitMin = 360; detail = 'Discord says this webhook is not valid (deleted?). Paste a new one, or press Send test message.'; }
    else detail = explain(r);
    addLog(db, { ...entry, status, detail });
    setBackoff(db, { fails, until: new Date(now.getTime() + waitMin * 60000).toISOString(), last_error: detail });
    res.skipped = status; res.error = detail;
    break;
  }
  return res;
}

/** "Send test message": user-initiated, so it ignores quiet hours, the cap and backoff, and is not recorded as a sent notification. */
export async function sendTest({ db, dataDir, fetchImpl, now = new Date(), sleep } = {}) {
  const url = getWebhookUrl(dataDir);
  if (!url) throw new ValidationError('Save a webhook URL first.');
  const r = await postWebhook(url, buildPayload({ title: 'Test message', body: 'MCAT Ascend can post to this channel. Discord is used for notifications only here: the app sends messages and cannot read or answer anything in Discord.', now }), { fetchImpl, sleep });
  addLog(db, { at: now.toISOString(), type: 'test', title: 'Test message', http: r.status, via: transport(), status: r.ok ? 'sent' : r.status === 429 ? 'rate_limited' : 'failed', ...(r.ok ? {} : { detail: explain(r) }) });
  if (r.ok) setBackoff(db, {});
  return { ...r, message: explain(r) };
}

export function state(db, dataDir, now = new Date()) {
  const url = getWebhookUrl(dataDir), bo = getBackoff(db), ns = N.getSettings(db), day = today(now);
  return {
    configured: !!url, masked_url: maskUrl(url), settings: getSettings(db), labels: DISCORD_LABEL, types: DISCORD_TYPES,
    quiet: ns.quiet, max_per_day: ns.max_per_day, weekly_at: WEEKLY_AT, paused: N.pausedNow(ns, now),
    backoff_until: bo.until && new Date(bo.until) > now ? bo.until : null, last_error: bo.last_error || null,
    log: getLog(db).slice(0, LOG_MAX), last_tick: (() => { try { return JSON.parse(getMeta(db, 'discord_last_tick') || 'null'); } catch { return null; } })(), transport: transport(), sent_today: db.prepare('SELECT type,title,device,sent_at FROM discord_sent WHERE day=? ORDER BY sent_at').all(day).map(r => ({ ...r, this_device: r.device === deviceInfo(db).id })),
    bot: 'not_built',
  };
}

/** Engine timer: one tick a minute while the app runs. */
export function createDiscordScheduler(app, { fetchImpl, intervalMs = 60000, sleep } = {}) {
  let timer = null, running = false;
  const run = async (now = new Date()) => {
    if (running) return null; running = true;
    try { const r = await tick({ db: app.db, dataDir: app.dataDir, vaultDir: app.getVaultDir(), fetchImpl: fetchImpl || globalThis.fetch, now, sleep, afterSend: () => app.syncNow?.() });
      setMeta(app.db, 'discord_last_tick', JSON.stringify({ at: now.toISOString(), sent: r.sent.length, skipped: r.skipped || null, error: r.error || null })); return r; }
    catch (e) { addLog(app.db, { at: new Date().toISOString(), type: 'internal', status: 'failed', detail: clip(e.message, 200) }); return null; }
    finally { running = false; }
  };
  return { tick: run, start() { setTimeout(() => run(), 15000).unref?.(); timer = setInterval(() => run(), intervalMs); timer.unref?.(); }, stop() { clearInterval(timer); } };
}
