// Video / audio / reading library. Honest by construction:
//  - seed rows carry the date and method with which their link was actually fetched (see mediaSeed.js); nothing is claimed beyond that
//  - rows the user adds are labelled "added by you"; the app never says they work unless the user presses "Check link" and the fetch succeeds
//  - start times are only ever what the user typed
//  - recommendations come from the stored attempt history (weak concepts) and say why
import crypto from 'node:crypto';
import { tx } from '../db.js';
import { ValidationError, conceptMastery } from './services.js';
import { SEED_READING, SEED_VERIFIED_AT, SEED_VERIFIED_HOW } from './mediaSeed.js';
import { callJson } from './tutor.js';
import { MODELS } from './claude.js';

const need = (c, m) => { if (!c) throw new ValidationError(m); };
export const KINDS = ['video', 'audio', 'reading'];
const sha = s => crypto.createHash('sha1').update(s).digest('hex');

/** Insert seed rows that are not there yet. A seed row the user deleted stays deleted (soft delete keeps the uid). */
export function seedMedia(db) {
  const ins = db.prepare(`INSERT OR IGNORE INTO media_item(uid,kind,url,title,concept_id,origin,verified_at,verified_how) VALUES (?,?,?,?,?,'seed',?,?)`);
  let n = 0;
  for (const [concept, title, url] of SEED_READING) {
    if (!db.prepare('SELECT 1 FROM concept WHERE id=?').get(concept)) continue;
    n += ins.run('seed:' + sha(url), 'reading', url, title, concept, SEED_VERIFIED_AT, SEED_VERIFIED_HOW).changes;
  }
  return n;
}

/** "83", "1:23", "1:02:03", "1m23s", "1h2m3s" -> seconds. Empty -> null. Anything else is rejected rather than guessed. */
export function parseStart(v) {
  if (v == null || String(v).trim() === '') return null;
  const s = String(v).trim().toLowerCase();
  let sec;
  if (/^\d+$/.test(s)) sec = +s;
  else if (/^\d{1,3}(:\d{1,2}){1,2}$/.test(s)) {
    const p = s.split(':').map(Number);
    need(p.slice(1).every(x => x < 60), 'start time: minutes and seconds must be under 60');
    sec = p.length === 2 ? p[0] * 60 + p[1] : p[0] * 3600 + p[1] * 60 + p[2];
  } else {
    const m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(s);
    need(m && (m[1] || m[2] || m[3]), 'start time: use 83, 1:23, 1:02:03 or 1m23s');
    sec = (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0);
  }
  need(sec <= 24 * 3600, 'start time is longer than a day');
  return sec;
}
export const fmtStart = sec => sec == null ? null : sec >= 3600 ? `${Math.floor(sec / 3600)}:${String(Math.floor(sec % 3600 / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}` : `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

const PRIVATE_HOST = /^(localhost|.*\.local|.*\.internal|0\.0\.0\.0|\[?::1?\]?|127\.\d+\.\d+\.\d+|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|169\.254\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+)$/i;
/** http(s) only, no credentials, no loopback/private hosts (the engine fetches these when you press Check link). Returns the normalised URL. */
export function cleanUrl(v) {
  let u;
  try { u = new URL(String(v || '').trim()); } catch { throw new ValidationError('that is not a web address (include https://)'); }
  need(['http:', 'https:'].includes(u.protocol), 'only http and https links are allowed');
  need(!u.username && !u.password, 'remove the user name/password from the link');
  need(!PRIVATE_HOST.test(u.hostname), 'links to your own machine or network are not allowed');
  need(u.href.length <= 2000, 'link is too long');
  return u.href;
}

/** Link the person can open. Start time is appended only for YouTube links, where the t= parameter is a documented, stable convention. */
export function openUrl(r) {
  if (r.start_seconds != null) {
    try {
      const u = new URL(r.url);
      if (/(^|\.)youtube\.com$|^youtu\.be$/.test(u.hostname)) { u.searchParams.set('t', r.start_seconds + 's'); return u.href; }
    } catch {}
  }
  return r.url;
}

const label = r => r.origin === 'user'
  ? (r.check_status === 'reachable' ? `Added by you; reachable when last checked ${r.checked_at?.slice(0, 10)}` : r.check_status ? `Added by you; ${r.check_note || 'could not be confirmed'} (${r.checked_at?.slice(0, 10)})` : 'Added by you (link not checked)')
  : `Curated; link fetched and confirmed on ${r.verified_at}`;

const shape = (r, names) => ({ id: r.id, kind: r.kind, url: r.url, open_url: openUrl(r), title: r.title, concept_id: r.concept_id, concept_name: names.get(r.concept_id) || null,
  start_seconds: r.start_seconds, start_label: fmtStart(r.start_seconds), origin: r.origin, added_by_you: r.origin === 'user', verified_at: r.verified_at,
  check_status: r.check_status, checked_at: r.checked_at, trust_label: label(r), question: r.question, question_model: r.question_model });

const conceptNames = db => new Map(db.prepare('SELECT id,name FROM concept').all().map(c => [c.id, c.name]));

export function listMedia(db, { kind, concept_id } = {}) {
  const names = conceptNames(db);
  const rows = db.prepare(`SELECT * FROM media_item WHERE deleted_at IS NULL ${kind ? 'AND kind=?' : ''} ${concept_id ? 'AND concept_id=?' : ''} ORDER BY (origin='user') DESC, concept_id, title`)
    .all(...[kind, concept_id].filter(Boolean));
  return rows.map(r => shape(r, names));
}

export function addMedia(db, b = {}) {
  need(KINDS.includes(b.kind), 'kind must be video, audio or reading');
  const title = String(b.title || '').trim();
  need(title && title.length <= 200, 'give it a title (up to 200 characters)');
  const url = cleanUrl(b.url);
  const concept = b.concept_id || null;
  if (concept) need(db.prepare('SELECT 1 FROM concept WHERE id=?').get(concept), 'unknown concept');
  const start = parseStart(b.start);
  const dupe = db.prepare('SELECT id FROM media_item WHERE url=? AND origin=? AND deleted_at IS NULL AND coalesce(concept_id,\'\')=?').get(url, 'user', concept || '');
  need(!dupe, 'you already added this link for that concept');
  const id = db.prepare(`INSERT INTO media_item(uid,kind,url,title,concept_id,start_seconds,origin) VALUES (?,?,?,?,?,?,'user')`)
    .run('user:' + crypto.randomUUID(), b.kind, url, title, concept, start).lastInsertRowid;
  return shape(db.prepare('SELECT * FROM media_item WHERE id=?').get(id), conceptNames(db));
}

export function deleteMedia(db, id) {
  const r = db.prepare("UPDATE media_item SET deleted_at=datetime('now'), updated_at=datetime('now') WHERE id=? AND deleted_at IS NULL").run(id);
  need(r.changes, 'not found');
  return { deleted: 1 };
}

// Some sites (Wikipedia) refuse requests with no user agent, and the jitless HTTP fallback sends none. Generic, no personal details.
export const LINK_CHECK_UA = 'MCAT-Ascend link check (local desktop app)';
const CHALLENGE = /client challenge|just a moment|attention required|are you a robot|verify you are human|access denied/i;
/**
 * "Check link": fetches the page from THIS machine and records what happened. 'reachable' means a 2xx page whose title is not a bot
 * challenge; a challenge page or any other answer is recorded as 'unconfirmed' (never as working). Only the status and a short note are kept.
 */
export async function checkMedia(db, id, { fetchImpl = globalThis.fetch, now = new Date() } = {}) {
  const r = db.prepare('SELECT * FROM media_item WHERE id=? AND deleted_at IS NULL').get(id);
  need(r, 'not found');
  cleanUrl(r.url);
  let status, note;
  try {
    const res = await fetchImpl(r.url, { redirect: 'follow', signal: AbortSignal.timeout(15000), headers: { accept: 'text/html,*/*', 'user-agent': LINK_CHECK_UA } });
    const text = (await res.text()).slice(0, 200_000);
    const title = (/<title[^>]*>([^<]*)<\/title>/i.exec(text)?.[1] || '').trim();
    if (!res.ok) { status = 'unconfirmed'; note = `the site answered HTTP ${res.status}`; }
    else if (CHALLENGE.test(title)) { status = 'unconfirmed'; note = 'the site showed a bot check, so the page itself could not be confirmed'; }
    else { status = 'reachable'; note = title ? `page title: ${title.slice(0, 80)}` : 'page answered'; }
  } catch (e) { status = 'error'; note = `could not fetch: ${String(e.message || e).slice(0, 80)}`; }
  db.prepare("UPDATE media_item SET check_status=?, check_note=?, checked_at=?, updated_at=datetime('now') WHERE id=?").run(status, note, now.toISOString(), id);
  return shape(db.prepare('SELECT * FROM media_item WHERE id=?').get(id), conceptNames(db));
}

/**
 * Audio: one short retrieval question for after listening. Written by the tutor from the CONCEPT only (the app cannot hear the audio),
 * and only when the Claude CLI is available; otherwise there is no question and nothing is invented.
 */
export async function makeQuestion(db, id, { runClaude } = {}) {
  const r = db.prepare('SELECT * FROM media_item WHERE id=? AND deleted_at IS NULL').get(id);
  need(r, 'not found');
  need(r.kind === 'audio', 'retrieval questions are for audio entries');
  need(r.concept_id, 'pick a concept for this entry first, so the question has something to test');
  if (!runClaude) return { question: null, reason: 'Claude is not available, so no question was written.' };
  const concept = db.prepare('SELECT c.name, t.name topic FROM concept c JOIN topic t ON t.id=c.topic_id WHERE c.id=?').get(r.concept_id);
  try {
    const j = await callJson({ model: MODELS.fast, runClaude,
      system: 'You write ONE short free-recall question (no multiple choice, under 200 characters) that a student answers from memory right after listening to an audio lecture on a given MCAT concept. Test understanding of the concept, not recall of what the speaker said. Be scientifically exact. Return only JSON.',
      prompt: `Concept: ${concept.name} (${concept.topic})\nAudio title: ${r.title}\nReturn {"question": string}` });
    const q = String(j.question || '').trim().slice(0, 300);
    if (!q) return { question: null, reason: 'The tutor did not return a question.' };
    db.prepare("UPDATE media_item SET question=?, question_model=?, question_at=datetime('now') WHERE id=?").run(q, MODELS.fast, id);
    return { question: q, model: MODELS.fast, note: 'Written from the concept, not from the audio.' };
  } catch (e) {
    return { question: null, reason: ['not_installed', 'not_signed_in'].includes(e.code) ? 'Claude Code is not installed or not signed in, so no question was written.' : `The tutor could not write a question (${String(e.message).slice(0, 80)}).` };
  }
}

/**
 * Items for the student's weakest concepts, each with the reason (from stored attempts). Prefers items the user added, then curated.
 * A concept qualifies with >= 3 attempts and smoothed accuracy < 0.6 (same bar as the Rebuild task), else >= 2 attempts and < 0.5.
 */
export function recommendMedia(db, { limit = 3, now = new Date() } = {}) {
  const names = conceptNames(db);
  const weak = conceptMastery(db, now).filter(m => (m.n >= 3 && m.accuracy_smoothed < 0.6) || (m.n >= 2 && m.accuracy_smoothed < 0.5))
    .sort((a, b) => a.accuracy_smoothed - b.accuracy_smoothed);
  const out = [];
  for (const m of weak) {
    const item = db.prepare(`SELECT * FROM media_item WHERE concept_id=? AND deleted_at IS NULL ORDER BY (origin='user') DESC, (kind='video') DESC, id LIMIT 1`).get(m.id);
    if (!item) continue;
    out.push({ ...shape(item, names), reason: `You have ${m.k}/${m.n} correct on ${m.name} (${Math.round(m.raw_accuracy * 100)}%). ${item.origin === 'user' ? 'You added this one for it.' : 'This is a curated reference for the concept.'}`, accuracy: m.raw_accuracy });
    if (out.length >= limit) break;
  }
  return out;
}

/** Mission candidate (priority 3, so it only fills time left over): the single best item for the weakest concept that has one. */
export function mediaCandidate(db, now = new Date()) {
  const rec = recommendMedia(db, { limit: 1, now })[0];
  if (!rec) return null;
  const verb = rec.kind === 'video' ? 'Watch' : rec.kind === 'audio' ? 'Listen to' : 'Read';
  return { kind: 'media', priority: 3, concept_id: rec.concept_id, title: `${verb}: ${rec.title}`, minutes: 10, question_count: null, resource: 'Video Library',
    objective: `Refresh ${rec.concept_name} from a second source, then answer without it`, success_criteria: 'Close it and explain the idea in two sentences from memory',
    reason: rec.reason };
}
