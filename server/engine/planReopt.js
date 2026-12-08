// Plan re-optimizer: re-packs overdue/rollover and future plan items into days within the user's per-weekday hours budget.
// Items are never deleted: they are marked status 'rescheduled' (date changed, orig_date remembers where they came from) or 'dropped'.
import { tx } from '../db.js';
import { getProfile, today as isoToday, weakTopics, sectionSummary } from './services.js';
import { rolloverEligible } from './plan.js';

export const DEFAULT_HOURS = [3, 4, 4, 4, 4, 4, 6]; // Sun..Sat (same numbering as profile.rest_days)
export const DAY_NAMES = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
/** Phase rules. `allow` lists the effective categories that may be scheduled in the window ('life' is always allowed). */
export const DEFAULT_PHASES = [
  { id: 'dec', label: 'December: AAMC QPacks + Anki', from: '2026-12-01', to: '2026-12-31', allow: ['qpack', 'anki'] },
  { id: 'jan', label: 'January: UWorld + Anki', from: '2027-01-01', to: '2027-01-31', allow: ['uworld', 'anki'] },
  { id: 'feb', label: 'February: review + full-lengths', from: '2027-02-01', to: '2027-02-11', allow: null }, // null = existing plan logic, anything goes
];
const QPACK_RE = /q-?packs?\b|question\s*packs?|section\s*bank|aamc[^,;]*\bqb\b/i;
const BASE_PRIORITY = { fl: 60, qpack: 55, uworld: 50, anki: 45, review: 40, cars: 35, read: 25 };
const iso = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '');
const dowOf = d => new Date(d + 'T00:00:00Z').getUTCDay();
const addDays = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);
const bad = m => Object.assign(new Error(m), { status: 400 });

const getSetting = (db, k) => { const r = db.prepare('SELECT value FROM plan_setting WHERE key=?').get(k); try { return r ? JSON.parse(r.value) : null; } catch { return null; } };
const putSetting = (db, k, v) => db.prepare("INSERT INTO plan_setting(key,value,updated_at) VALUES (?,?,strftime('%Y-%m-%dT%H:%M:%fZ','now')) ON CONFLICT(key) DO UPDATE SET value=excluded.value, updated_at=excluded.updated_at").run(k, JSON.stringify(v));

export const effectiveCat = it => (it.cat === 'qpack' || QPACK_RE.test(it.label || '')) ? 'qpack' : (it.cat || 'other');
const isDueReviews = it => it.cat === 'anki' && /due reviews/i.test(it.label || '');

/** Estimated minutes for a task, from its label and category (heuristic; there is no stored duration). */
export function estMinutes(it) {
  const c = effectiveCat(it), l = it.label || '';
  if (c === 'life') return 0;
  if (isDueReviews(it)) return 45;
  const qs = /(\d+)\s*Qs?\b/i.exec(l);
  const passages = /(\d+)\s*passages?/i.exec(l);
  switch (c) {
    case 'uworld': return qs ? Math.round(+qs[1] * 2.25) : 90; // timed + review
    case 'qpack': return passages ? +passages[1] * 30 : qs ? Math.round(+qs[1] * 2.25) : 60;
    case 'anki': return 30;
    case 'cars': return passages ? +passages[1] * 30 : 30;
    case 'read': return 60;
    case 'review': return 45;
    case 'fl': return 480;
    default: return 30;
  }
}

// ---------- settings ----------
export function normalizeHours(h) {
  let arr;
  if (Array.isArray(h)) arr = h;
  else if (h && typeof h === 'object') arr = DAY_NAMES.map((n, i) => h[n] ?? h[String(i)] ?? null);
  else throw bad('hours must be an array of 7 numbers (Sun..Sat) or an object keyed sun..sat');
  if (arr.length !== 7) throw bad('hours must have 7 entries (Sun..Sat)');
  return arr.map(v => { if (v == null) return null; if (!(+v >= 0 && +v <= 16)) throw bad('each daily hours value must be 0-16'); return +v; });
}
export function getPlanHours(db) {
  const stored = getSetting(db, 'hours');
  return DEFAULT_HOURS.map((d, i) => (Array.isArray(stored) && stored[i] != null) ? +stored[i] : d);
}
function normalizePhases(ph) {
  if (!Array.isArray(ph)) throw bad('phases must be an array');
  return ph.map(p => {
    if (!iso(p?.from) || !iso(p?.to) || p.from > p.to) throw bad('each phase needs from/to as YYYY-MM-DD with from <= to');
    if (p.allow != null && !(Array.isArray(p.allow) && p.allow.every(x => typeof x === 'string'))) throw bad('phase allow must be null or an array of category names');
    return { id: String(p.id || p.from), label: String(p.label || p.id || p.from).slice(0, 80), from: p.from, to: p.to, allow: p.allow ? p.allow.map(x => x.toLowerCase()) : null };
  });
}
export const getPlanPhases = db => getSetting(db, 'phases') || DEFAULT_PHASES;

export function aamcExpiry(db) {
  const rows = db.prepare("SELECT id, name, kind, expires_on FROM resource WHERE lower(provider) LIKE '%aamc%' AND expires_on IS NOT NULL AND expires_on != '' ORDER BY expires_on").all();
  return { date: rows[0]?.expires_on || null, resources: rows };
}

export function getPlanSettings(db) {
  const hours = getPlanHours(db), p = getProfile(db), last = getSetting(db, 'last_reoptimize');
  return {
    hours, hours_by_day: Object.fromEntries(DAY_NAMES.map((n, i) => [n, hours[i]])), default_hours: DEFAULT_HOURS, rest_days: p.rest_days,
    phases: getPlanPhases(db), default_phases: DEFAULT_PHASES, aamc_expiry: aamcExpiry(db).date, notes: last?.notes || aamcNotes(db).notes, last_reoptimize: last,
  };
}
export function setPlanSettings(db, b = {}) {
  if (b.hours !== undefined) {
    const cur = getPlanHours(db), n = normalizeHours(b.hours);
    putSetting(db, 'hours', n.map((v, i) => v ?? cur[i])); // null entries keep the current value
  }
  if (b.phases !== undefined) b.phases === null ? db.prepare("DELETE FROM plan_setting WHERE key='phases'").run() : putSetting(db, 'phases', normalizePhases(b.phases));
  return getPlanSettings(db);
}

function aamcNotes(db) {
  const e = aamcExpiry(db), notes = [];
  notes.push(e.date
    ? { code: 'aamc_expiry', date: e.date, text: `AAMC resources (QPacks, section banks, full-lengths) expire ${e.date}; finish them before then.` }
    : { code: 'aamc_expiry_unknown', date: null, text: 'AAMC resources (QPacks, section banks, full-lengths) should be finished by their expiry. No AAMC expiry date is recorded; add it under Resources so the plan can enforce it.' });
  return { notes, expiry: e.date };
}

// ---------- priority ----------
function priorityModel(db) {
  const weak = weakTopics(db, 20).filter(w => w.label);
  const secs = Object.fromEntries(sectionSummary(db).filter(s => s.n >= 5 && s.accuracy != null).map(s => [String(s.section).toUpperCase(), s.accuracy]));
  const secOf = l => /\bcars\b/i.test(l) ? 'CARS' : /bio\s*chem|biolog|\bbb\b/i.test(l) ? 'BB' : /psych|sociol|\bps\b/i.test(l) ? 'PS' : /chem|phys|\bcp\b/i.test(l) ? 'CP' : null;
  return (it, overdue) => {
    const c = effectiveCat(it), l = (it.label || '').toLowerCase(), why = [];
    let s = BASE_PRIORITY[c] ?? 15;
    const hit = weak.find(w => l.includes(w.label.toLowerCase()));
    if (hit) { s += 15 + Math.round((1 - hit.accuracy) * 10); why.push(`weak topic: ${hit.label}`); }
    const sec = secOf(it.label || '');
    if (sec && secs[sec] != null) { const b = Math.round((1 - secs[sec]) * 20); if (b) { s += b; why.push(`weak section ${sec}`); } }
    if (overdue) s += 8;
    return { score: s, why };
  };
}

// ---------- the optimizer ----------
/**
 * @param {object} opts { dryRun, now, includeDropped (re-consider items dropped earlier), hours (override for this run only) }
 * Candidate items: not done, status != dropped (unless includeDropped), and either dated today or later, or overdue and rollover-eligible
 * (or a QPack). Pinned (never moved or dropped): life items, "Anki due reviews", items on/after the exam date, and anything already done
 * (they still count against that day's budget).
 */
export function reoptimizePlan(db, opts = {}) {
  const now = opts.now || new Date(), dryRun = !!opts.dryRun, today = isoToday(now);
  const prof = getProfile(db);
  const hours = opts.hours ? getPlanHours(db).map((d, i) => normalizeHours(opts.hours)[i] ?? d) : getPlanHours(db);
  const phases = opts.phases ? normalizePhases(opts.phases) : getPlanPhases(db);
  const days = db.prepare('SELECT * FROM plan_day ORDER BY date').all();
  if (!days.length) throw bad('no plan imported yet');
  const exam = prof.exam_date && iso(prof.exam_date) ? prof.exam_date : null;
  let end = exam ? addDays(exam, -1) : days.at(-1).date;
  if (end < today) throw bad('the exam date has already passed; nothing to re-optimize');
  if (end > addDays(today, 400)) end = addDays(today, 400);
  const dayRow = Object.fromEntries(days.map(d => [d.date, d]));
  const items = db.prepare('SELECT * FROM plan_item ORDER BY date, idx').all();

  const phaseOf = d => phases.find(p => d >= p.from && d <= p.to) || null;
  const allowed = (d, c) => { if (c === 'life') return true; const p = phaseOf(d); return !p || !p.allow || p.allow.includes(c); };
  const cap = {}, used = {}, dayList = [];
  for (let d = today; d <= end; d = addDays(d, 1)) {
    const rest = prof.rest_days.includes(dowOf(d)) || /^(off|exam)$/.test(dayRow[d]?.phase || '');
    cap[d] = rest ? 0 : Math.round(hours[dowOf(d)] * 60); used[d] = 0; dayList.push(d);
  }
  const aamc = aamcNotes(db), expiry = aamc.expiry;
  const isCandidate = it => {
    if (it.done_at || it.cat === 'life' || isDueReviews(it)) return false;
    if (exam && it.date >= exam) return false;
    if (it.status === 'dropped' && !opts.includeDropped) return false;
    if (it.date >= today) return true;
    return rolloverEligible(it) || effectiveCat(it) === 'qpack';
  };
  const cands = items.filter(isCandidate);
  const candIds = new Set(cands.map(c => c.id));
  // everything else on a budgeted day (done items, due reviews, pinned) uses up that day's time
  for (const it of items) if (!candIds.has(it.id) && it.date in used && it.status !== 'dropped' && it.cat !== 'life') used[it.date] += estMinutes(it);

  const prio = priorityModel(db), mins = it => estMinutes(it);
  const before = { open_items: cands.length, open_minutes: cands.reduce((a, c) => a + mins(c), 0),
    days_over_budget: dayList.filter(d => items.filter(i => i.date === d && i.status !== 'dropped' && i.cat !== 'life').reduce((a, i) => a + mins(i), 0) > cap[d]).length,
    overdue_items: cands.filter(c => c.date < today).length };
  const order = cands.map(c => ({ it: c, overdue: c.date < today, ...prio(c, c.date < today) }))
    .sort((a, b) => b.score - a.score || a.it.date.localeCompare(b.it.date) || a.it.idx - b.it.idx);

  const placed = []; // {it, to, score, why}
  const dropped = [];
  for (const o of order) {
    const it = o.it, c = effectiveCat(it), est = mins(it);
    const from = it.date < today ? today : it.date;
    const latest = (c === 'qpack' && expiry && expiry < end) ? expiry : end;
    let to = null, anyAllowed = false;
    for (let d = from; d <= latest && !to; d = addDays(d, 1)) {
      if (!allowed(d, c) || cap[d] <= 0) continue;
      anyAllowed = true;
      if (used[d] + est <= cap[d] || used[d] === 0) to = d; // an item bigger than a whole day may take an empty day
    }
    if (to) { used[to] += est; placed.push({ ...o, to }); }
    else dropped.push({ ...o, reason: anyAllowed ? (latest < end ? `no room before AAMC expiry ${expiry}` : 'no room left before the exam within the hours budget') : `${c} is not scheduled in any remaining phase` });
  }

  const moves = [];
  let kept = 0;
  const nextIdx = {};
  const placedSorted = placed.sort((a, b) => a.to.localeCompare(b.to) || a.it.date.localeCompare(b.it.date) || a.it.idx - b.it.idx);
  for (const p of placedSorted) {
    const it = p.it;
    if (p.to === it.date && it.status !== 'dropped') { kept++; continue; }
    moves.push({ id: it.id, uid: it.uid, label: it.label, cat: it.cat, effective_cat: effectiveCat(it), from: it.date, to: p.to,
      action: it.status === 'dropped' ? 'restored' : 'rescheduled', priority: p.score, reasons: p.why, overdue: p.overdue, minutes: mins(it) });
  }
  const drops = dropped.filter(d => d.it.status !== 'dropped').map(d => ({ id: d.it.id, uid: d.it.uid, label: d.it.label, cat: d.it.cat, effective_cat: effectiveCat(d.it),
    from: d.it.date, action: 'dropped', priority: d.score, reasons: d.why, reason: d.reason, overdue: d.overdue, minutes: mins(d.it) }));
  const stillDropped = dropped.length - drops.length;

  const warnings = [];
  const flAfter = expiry ? items.filter(i => i.cat === 'fl' && !i.done_at && i.status !== 'dropped' && i.date > expiry && (!exam || i.date < exam)) : [];
  if (flAfter.length) warnings.push(`${flAfter.length} full-length item(s) are scheduled after the AAMC expiry ${expiry}.`);
  if (drops.length) warnings.push(`${drops.length} item(s) could not fit and were dropped (restorable: nothing is deleted).`);

  const dayUse = dayList.map(d => ({ date: d, dow: DAY_NAMES[dowOf(d)], budget_minutes: cap[d], planned_minutes: used[d], phase: phaseOf(d)?.id || null })).filter(d => d.budget_minutes || d.planned_minutes);
  const summary = {
    dry_run: dryRun, today, exam_date: exam, horizon_end: end, hours, considered: cands.length,
    kept, moved: moves.length, rescheduled: moves.filter(m => m.action === 'rescheduled').length, restored: moves.filter(m => m.action === 'restored').length,
    dropped: drops.length, still_dropped: stillDropped,
    before, after: { open_items: placed.length, open_minutes: placed.reduce((a, p) => a + mins(p.it), 0), days_over_budget: dayList.filter(d => cap[d] > 0 && used[d] > cap[d]).length, overdue_items: 0 },
    moves, drops, days: dayUse, notes: aamc.notes, warnings, phases,
  };
  if (!dryRun) {
    tx(db, () => {
      const insDay = db.prepare('INSERT OR IGNORE INTO plan_day(date,dow,type,phase,note) VALUES (?,?,?,?,?)');
      const maxIdx = db.prepare('SELECT coalesce(max(idx),-1) m FROM plan_item WHERE date=?');
      const upd = db.prepare("UPDATE plan_item SET date=?, idx=?, status=?, orig_date=coalesce(orig_date, ?), status_note=?, updated_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id=?");
      const fmt = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'UTC' });
      for (const m of moves) {
        if (!dayRow[m.to] && !nextIdx['_d' + m.to]) { insDay.run(m.to, fmt.format(new Date(m.to + 'T00:00:00Z')), 'STUDY', 'reopt', ''); nextIdx['_d' + m.to] = 1; }
        nextIdx[m.to] ??= maxIdx.get(m.to).m + 1;
        upd.run(m.to, nextIdx[m.to]++, 'rescheduled', m.from, `moved from ${m.from} by re-optimize on ${today}${m.reasons.length ? ' (' + m.reasons.join(', ') + ')' : ''}`, m.id);
      }
      for (const d of drops) db.prepare("UPDATE plan_item SET status='dropped', orig_date=coalesce(orig_date, date), status_note=?, updated_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id=?").run(`dropped by re-optimize on ${today}: ${d.reason}`, d.id);
      const { moves: _m, drops: _d, days: _days, phases: _p, ...lite } = summary;
      putSetting(db, 'last_reoptimize', { ...lite, at: new Date().toISOString() });
    });
  }
  return summary;
}
