// Notification scheduler. The engine decides WHAT is due and WHEN; the desktop shell (or, outside the shell, the web page) polls
// /api/notifications/due once a minute and shows whatever comes back. Everything is in the machine's LOCAL time.
//  - Five types: morning mission summary, study reminder, evening check-in, Anki due, resource expiry. Text comes from stored data only,
//    and a notification with nothing real to say is not sent at all.
//  - Per-type on/off and time, quiet hours, a daily cap (default 4), snooze, pause. Tone is neutral: no streak threats, no guilt.
//  - Each delivered notification is stored with what happened to it. Simple adaptation: if a type was ignored 3 days in a row, its time
//    moves 30 minutes later, never past the user's "latest" bound (or the start of quiet hours); the user's own time is never overwritten.
import { getMeta, setMeta, tx } from '../db.js';
import { ValidationError, today } from './services.js';
import { generateMission, getMission } from './missions.js';
import { ankiSummary } from './anki.js';
import { getArsenal } from './arsenal.js';
import { listResources } from './services.js';
import { planToday } from './plan.js';

export const TYPES = ['morning', 'study', 'evening', 'anki', 'expiry'];
export const TYPE_LABEL = { morning: 'Morning mission summary', study: 'Study reminder', evening: 'Evening check-in', anki: 'Anki due', expiry: 'Resource expiry' };
const PRIORITY = { expiry: 0, anki: 1, morning: 2, study: 3, evening: 4 }; // when several fall due in the same minute and the cap bites
export const EXPIRY_DAYS = [30, 14, 7, 3, 1, 0];
export const STALE_MIN = 180;      // a reminder more than this long after its time is dropped, not delivered late
export const SHIFT_STEP = 30, IGNORE_DAYS = 3, OPENED_WINDOW_MIN = 20;
const REST_SKIPS = new Set(['morning', 'study', 'evening', 'anki']);

export const DEFAULTS = {
  enabled: true, pause_until: null, max_per_day: 4, snooze_minutes: 30,
  quiet: { on: true, start: '22:00', end: '07:00' },
  types: {
    // on = the reminder exists at all; local = show it on this computer (desktop app / in-app banner). Discord routing lives in discord.js.
    morning: { on: true, local: true, time: '08:00' }, study: { on: true, local: true, time: '16:00' }, evening: { on: true, local: true, time: '20:30' },
    anki: { on: true, local: true, time: '12:00' }, expiry: { on: true, local: true, time: '09:00' },
  },
};

const HHMM = /^([01]\d|2[0-3]):([0-5]\d)$/;
export const toMin = s => { const m = HHMM.exec(s); return m ? +m[1] * 60 + +m[2] : null; };
export const fromMin = n => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
const nowMin = d => d.getHours() * 60 + d.getMinutes();
const need = (c, m) => { if (!c) throw new ValidationError(m); };

export function getSettings(db) {
  let saved = {}; try { saved = JSON.parse(getMeta(db, 'notif_settings') || '{}'); } catch {}
  const types = {};
  for (const t of TYPES) types[t] = { ...DEFAULTS.types[t], ...(saved.types?.[t] || {}) };
  return { ...DEFAULTS, ...saved, quiet: { ...DEFAULTS.quiet, ...(saved.quiet || {}) }, types };
}

export function saveSettings(db, b = {}) {
  const cur = getSettings(db), next = structuredClone(cur);
  if ('enabled' in b) next.enabled = !!b.enabled;
  if ('max_per_day' in b) { need(Number.isInteger(+b.max_per_day) && +b.max_per_day >= 1 && +b.max_per_day <= 10, 'max per day must be 1 to 10'); next.max_per_day = +b.max_per_day; }
  if ('snooze_minutes' in b) { need(Number.isInteger(+b.snooze_minutes) && +b.snooze_minutes >= 5 && +b.snooze_minutes <= 240, 'snooze must be 5 to 240 minutes'); next.snooze_minutes = +b.snooze_minutes; }
  if (b.quiet) {
    if ('on' in b.quiet) next.quiet.on = !!b.quiet.on;
    for (const k of ['start', 'end']) if (k in b.quiet) { need(toMin(b.quiet[k]) != null, `quiet hours ${k} must be HH:MM`); next.quiet[k] = b.quiet[k]; }
    need(next.quiet.start !== next.quiet.end || !next.quiet.on, 'quiet hours start and end must differ');
  }
  const shifts = getShifts(db);
  for (const t of TYPES) if (b.types?.[t]) {
    const x = b.types[t];
    if ('on' in x) next.types[t].on = !!x.on;
    if ('local' in x) next.types[t].local = !!x.local;
    if ('time' in x) { need(toMin(x.time) != null, `${TYPE_LABEL[t]}: time must be HH:MM`); if (x.time !== cur.types[t].time) delete shifts[t]; next.types[t].time = x.time; }
    if ('latest' in x) { if (x.latest === '' || x.latest == null) delete next.types[t].latest; else { need(toMin(x.latest) != null, `${TYPE_LABEL[t]}: latest must be HH:MM`); next.types[t].latest = x.latest; } }
    need(next.types[t].latest == null || toMin(next.types[t].latest) >= toMin(next.types[t].time), `${TYPE_LABEL[t]}: latest must not be before the time`);
  }
  setMeta(db, 'notif_settings', JSON.stringify(next));
  setMeta(db, 'notif_shift', JSON.stringify(shifts));
  return getSettings(db);
}

export function getShifts(db) { try { return JSON.parse(getMeta(db, 'notif_shift') || '{}'); } catch { return {}; } }

export const inQuiet = (q, min) => {
  if (!q.on) return false;
  const s = toMin(q.start), e = toMin(q.end);
  return s < e ? min >= s && min < e : min >= s || min < e; // wraps midnight when start > end
};
/**
 * The minute a type may actually fire today, or null if it cannot fire today.
 * Its time (plus the adaptive shift) is used as is; if that lands inside quiet hours on the early-morning side (e.g. 06:00 with quiet
 * until 07:00) it waits for the end of quiet hours. If it lands on the late-evening side (e.g. an 23:00 check-in with quiet from 22:00)
 * it is NOT carried to the next morning: that would deliver "before you wrap up" at 07:00. It does not fire today.
 */
export function effectiveMinute(settings, type, shift = 0) {
  const m = toMin(settings.types[type].time) + shift, q = settings.quiet;
  if (m >= 1440) return null;
  if (!inQuiet(q, m)) return m;
  const s = toMin(q.start), e = toMin(q.end);
  if (s < e) return e;            // quiet window inside one day: wait for its end
  return m >= s ? null : e;       // wrapping window: late side = not today, early side = wait for the end
}
/** Upper bound for the adaptive shift: the user's "latest", else time + 2 h, never reaching quiet hours or midnight. */
export function latestMinute(settings, type) {
  const t = settings.types[type], base = toMin(t.time);
  let hi = t.latest ? toMin(t.latest) : base + 120;
  if (settings.quiet.on) { const qs = toMin(settings.quiet.start); if (qs > base) hi = Math.min(hi, qs - 1); }
  return Math.min(Math.max(hi, base), 23 * 60 + 59);
}

const addDays = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return today(d); };

/**
 * Adaptation. If a type's last 3 calendar days (yesterday backwards) each had a delivered notification that was ignored or dismissed
 * (never opened, acted on or snoozed), shift it 30 minutes later, within bounds. The streak restarts after each move.
 */
export function adapt(db, now, settings = getSettings(db)) {
  const shifts = getShifts(db), day = today(now), changed = [];
  for (const t of TYPES) {
    if (!settings.types[t].on) continue;
    const since = shifts[t]?.since || '0000-00-00', cur = shifts[t]?.minutes || 0;
    const days = [1, 2, 3].map(n => addDays(day, -n));
    if (days.some(d => d <= since)) continue;
    const ignored = d => {
      const ev = db.prepare("SELECT status FROM notification_event WHERE type=? AND day=? AND status!='skipped'").all(t, d);
      return ev.length > 0 && ev.every(e => ['delivered', 'dismissed'].includes(e.status));
    };
    if (!days.every(ignored)) continue;
    const bound = latestMinute(settings, t) - toMin(settings.types[t].time);
    const next = Math.min(cur + SHIFT_STEP, bound);
    if (next > cur) { shifts[t] = { minutes: next, since: day }; changed.push({ type: t, from: cur, to: next }); }
  }
  if (changed.length) setMeta(db, 'notif_shift', JSON.stringify(shifts));
  return changed;
}

// ---------- content (stored data only; null = nothing worth saying, so nothing is sent) ----------
export function content(db, type, now, key) {
  const day = today(now);
  if (type === 'morning') {
    const m = generateMission(db, now);
    if (!m?.tasks?.length) return null;
    const open = m.tasks.filter(t => !t.done), min = m.tasks.reduce((a, t) => a + (t.minutes || 0), 0);
    return { title: 'Today\'s mission', body: `${m.tasks.length} task${m.tasks.length > 1 ? 's' : ''}, about ${min} min. ${open[0] ? `First: ${open[0].title}.` : 'All done.'}`,
      fields: open.length ? [{ name: 'Top tasks', value: open.slice(0, 3).map(t => `• ${t.title}${t.minutes ? ` (${t.minutes} min)` : ''}`).join('\n') }] : [] };
  }
  if (type === 'study') {
    const m = getMission(db, day) || generateMission(db, now);
    const open = (m?.tasks || []).filter(t => !t.done);
    let plan = null; try { plan = planToday(db, null, now); } catch {}
    const planLeft = plan?.is_real_today ? plan.today.filter(i => !i.done_at && i.cat !== 'life').length : 0;
    if (!open.length && !planLeft) return null;
    const parts = [planLeft ? `${planLeft} plan item${planLeft > 1 ? 's' : ''}` : null, open.length ? `${open.length} adaptive task${open.length > 1 ? 's' : ''}` : null].filter(Boolean).join(' and ');
    return { title: 'Study block', body: `${parts} open today${open[0] ? `. Next: ${open[0].title}` : ''}.` };
  }
  if (type === 'evening') {
    const m = getMission(db, day);
    const done = (m?.tasks || []).filter(t => t.done).length, total = m?.tasks?.length || 0;
    const q = db.prepare(`SELECT count(*) n FROM question_attempt WHERE date(attempted_at,'localtime')=?`).get(day).n;
    const body = !total && !q ? 'Nothing is logged for today. Add anything you did, or leave it; tomorrow\'s mission adapts either way.'
      : `Today: ${q} question${q === 1 ? '' : 's'} logged${total ? `, ${done} of ${total} mission tasks done` : ''}. Anything left to log before you wrap up?`;
    return { title: 'Evening check-in', body, fields: [{ name: 'Questions logged', value: String(q), inline: true }, ...(total ? [{ name: 'Mission tasks', value: `${done} of ${total} done`, inline: true }] : [])] };
  }
  if (type === 'anki') {
    const a = ankiSummary(db, now);
    if (!(a.due_today > 0)) return null;
    return { title: 'Anki reviews due', body: `${a.due_today} card${a.due_today > 1 ? 's' : ''} due (as of your last Anki sync).` };
  }
  if (type === 'expiry') {
    const k = (key || '').split('|'), prov = k[0];
    return prov ? { title: 'Resource access ending', body: k[1] } : null;
  }
  return null;
}

/** Expiry candidates: one per resource group / tracker resource whose access ends on a threshold day with work still open. */
export function expiryKeys(db, now) {
  const out = [];
  const a = getArsenal(db, now);
  for (const g of a.groups) if (g.days_left != null && EXPIRY_DAYS.includes(g.days_left)) {
    const left = g.rows.reduce((s, r) => s + r.pace.remaining, 0);
    if (left > 0) out.push(`${g.provider}|${g.provider} access ends ${g.expires_on} (${g.days_left === 0 ? 'today' : `${g.days_left} day${g.days_left > 1 ? 's' : ''}`}). ${left} planned task${left > 1 ? 's' : ''} still open.`);
  }
  for (const r of listResources(db, now)) if (!r.origin && r.expires_on && EXPIRY_DAYS.includes(r.days_left) && r.remaining > 0)
    out.push(`${r.provider} ${r.name}|${r.provider} ${r.name} ends ${r.expires_on} (${r.days_left === 0 ? 'today' : `${r.days_left} day${r.days_left > 1 ? 's' : ''}`}); ${r.remaining} item${r.remaining > 1 ? 's' : ''} remaining.`);
  return out;
}

export const isRestDay = (db, now) => { try { return JSON.parse(db.prepare('SELECT rest_days FROM user_profile WHERE id=1').get()?.rest_days || '[]').includes(now.getDay()); } catch { return false; } };
export const pausedNow = (s, now) => s.pause_until === 'indefinite' || (s.pause_until && new Date(s.pause_until) > now);

/** Today's schedule as the user sees it: effective time per type, and what happened. */
export function preview(db, now = new Date()) {
  const s = getSettings(db), shifts = getShifts(db), day = today(now);
  return {
    day, local_time: fromMin(nowMin(now)), paused: pausedNow(s, now), pause_until: s.pause_until, rest_day: isRestDay(db, now),
    types: TYPES.map(t => {
      const sh = shifts[t]?.minutes || 0, ev = db.prepare('SELECT id,status,key FROM notification_event WHERE type=? AND day=?').all(t, day);
      return { type: t, label: TYPE_LABEL[t], on: s.types[t].on, time: s.types[t].time, shift_minutes: sh, effective_time: (m => m == null ? null : fromMin(m))(effectiveMinute(s, t, sh)), blocked_by_quiet: effectiveMinute(s, t, sh) == null,
        latest: fromMin(latestMinute(s, t)), today: ev.map(e => e.status) };
    }),
  };
}

/**
 * Which reminders have reached their time today (before dedupe and caps). The ONE place that decides "is this type due": the local
 * poll (desktop / in-app) and the Discord scheduler both call it, so they can never disagree about what is due.
 * channel 'local' skips types whose "show on this computer" box is off; any other value returns every type that is on.
 */
export function eligible(db, now, s = getSettings(db), shifts = getShifts(db), channel = 'all') {
  const min = nowMin(now), out = [];
  for (const t of TYPES) {
    const cfg = s.types[t]; if (!cfg.on) continue;
    if (channel === 'local' && cfg.local === false) continue;
    if (REST_SKIPS.has(t) && isRestDay(db, now)) continue;
    const at = effectiveMinute(s, t, shifts[t]?.minutes || 0);
    if (at == null || min < at) continue;
    const keys = t === 'expiry' ? expiryKeys(db, now) : [''];
    for (const key of keys) out.push({ t, key, k: t === 'expiry' ? key.split('|')[0] : '', at });
  }
  return out;
}

/**
 * What to show right now. Marks everything it returns as delivered (so the shell and the web page can both poll without doubling up).
 * Order of checks: master switch, pause, quiet hours, then per type: on, rest day, reached its time, not stale, content, daily cap.
 */
export function pollDue(db, now = new Date(), { via = 'web' } = {}) {
  const s = getSettings(db), day = today(now), min = nowMin(now);
  if (!s.enabled) return { items: [], reason: 'off' };
  if (pausedNow(s, now)) return { items: [], reason: 'paused' };
  if (inQuiet(s.quiet, min)) return { items: [], reason: 'quiet' };
  return tx(db, () => {
    const adapted = adapt(db, now, s), shifts = getShifts(db), items = [];
    const counted = () => db.prepare("SELECT count(*) n FROM notification_event WHERE day=? AND status!='skipped'").get(day).n;
    const ins = db.prepare('INSERT INTO notification_event(type,day,key,title,body,scheduled_for,status,delivered_at,delivered_via) VALUES (?,?,?,?,?,?,?,?,?)');
    const due = eligible(db, now, s, shifts, 'local').filter(d => !db.prepare('SELECT 1 FROM notification_event WHERE type=? AND day=? AND key=?').get(d.t, day, d.k));
    due.sort((a, b) => PRIORITY[a.t] - PRIORITY[b.t] || a.at - b.at);
    for (const d of due) {
      const when = `${day}T${fromMin(d.at % 1440)}`;
      if (min - d.at > STALE_MIN) { ins.run(d.t, day, d.k, TYPE_LABEL[d.t], 'missed its window', when, 'skipped', null, null); continue; }
      const c = content(db, d.t, now, d.key);
      if (!c) continue; // nothing real to say; may be re-evaluated on the next poll until the window closes
      if (counted() >= s.max_per_day) { ins.run(d.t, day, d.k, c.title, c.body, when, 'skipped', null, null); continue; }
      const id = ins.run(d.t, day, d.k, c.title, c.body, when, 'delivered', now.toISOString(), via).lastInsertRowid;
      items.push({ id: Number(id), type: d.t, title: c.title, body: c.body });
    }
    // snoozed ones come back once their time has passed (the same event, so the daily cap is not charged twice)
    for (const r of db.prepare("SELECT * FROM notification_event WHERE status='snoozed' AND snoozed_until<=?").all(now.toISOString())) {
      db.prepare("UPDATE notification_event SET status='delivered', delivered_at=?, delivered_via=?, snoozed_until=NULL WHERE id=?").run(now.toISOString(), via, r.id);
      items.push({ id: r.id, type: r.type, title: r.title, body: r.body, snoozed_back: true });
    }
    return { items, adapted, remaining_today: Math.max(0, s.max_per_day - counted()) };
  });
}

/** action: 'acted' | 'dismissed' | 'snooze'. */
export function respond(db, id, { action } = {}, now = new Date()) {
  const e = db.prepare('SELECT * FROM notification_event WHERE id=?').get(id);
  need(e, 'notification not found');
  need(['acted', 'dismissed', 'snooze'].includes(action), 'action must be acted, dismissed or snooze');
  if (action === 'snooze') {
    const until = new Date(now.getTime() + getSettings(db).snooze_minutes * 60000).toISOString();
    db.prepare("UPDATE notification_event SET status='snoozed', snoozed_until=?, responded_at=? WHERE id=?").run(until, now.toISOString(), id);
    return { id, status: 'snoozed', snoozed_until: until };
  }
  db.prepare('UPDATE notification_event SET status=?, responded_at=? WHERE id=?').run(action, now.toISOString(), id);
  return { id, status: action };
}

/** The app window was opened or focused: shell notifications delivered in the last 20 minutes and still unanswered count as acted on. */
export function opened(db, now = new Date()) {
  const since = new Date(now.getTime() - OPENED_WINDOW_MIN * 60000).toISOString();
  const r = db.prepare("UPDATE notification_event SET status='acted', responded_at=? WHERE status='delivered' AND delivered_via='shell' AND delivered_at>=?").run(now.toISOString(), since);
  return { marked: r.changes };
}

/** minutes: pause for that long; until: 'tomorrow' (to the next local midnight) or 'indefinite'; off: true resumes. */
export function pause(db, b = {}, now = new Date()) {
  const s = getSettings(db); let until = null;
  if (b.off) until = null;
  else if (b.until === 'indefinite') until = 'indefinite';
  else if (b.until === 'tomorrow') { const d = new Date(now); d.setDate(d.getDate() + 1); d.setHours(0, 0, 0, 0); until = d.toISOString(); }
  else { need(Number.isInteger(+b.minutes) && +b.minutes >= 1 && +b.minutes <= 7 * 1440, 'minutes must be 1 to 10080'); until = new Date(now.getTime() + +b.minutes * 60000).toISOString(); }
  setMeta(db, 'notif_settings', JSON.stringify({ ...s, pause_until: until }));
  return getSettings(db);
}

export function history(db, days = 14) {
  const rows = db.prepare('SELECT id,type,day,title,body,scheduled_for,status,delivered_via FROM notification_event ORDER BY id DESC LIMIT 200').all();
  const delivered = rows.filter(r => r.status !== 'skipped');
  const by = {};
  for (const r of delivered) { const x = by[r.type] ||= { delivered: 0, acted: 0, dismissed: 0, snoozed: 0, ignored: 0 }; x.delivered++; if (r.status === 'acted') x.acted++; else if (r.status === 'dismissed') x.dismissed++; else if (r.status === 'snoozed') x.snoozed++; else if (r.day < today()) x.ignored++; }
  return { recent: rows.slice(0, 30), by_type: by, shifts: getShifts(db) };
}
