// AnkiConnect client (https://git.foosoft.net/alex/anki-connect, protocol version 6).
// Reads cards and review logs (revlog) into local tables. Never changes Anki scheduling.
import { tx, getMeta, setMeta } from '../db.js';

export const MACOS_APP_NAP_HINT = 'On macOS, Anki can be put to sleep by App Nap while it is in the background. Run `defaults write net.ankiweb.dtop NSAppSleepDisabled -bool true` in Terminal, restart Anki, and try again.';

/** An AnkiConnect problem with a stable `kind` the UI can act on: not_running | blocked | api_key | timeout | ankiconnect | other. */
export class AnkiError extends Error {
  constructor(kind, message, hint = null, extra = {}) { super(message); this.name = 'AnkiError'; this.kind = kind; this.hint = hint; Object.assign(this, extra); }
}

/** Turn a fetch/HTTP/AnkiConnect failure into an AnkiError that says what to do. */
export function classifyAnkiError(e, url = 'http://127.0.0.1:8765') {
  if (e instanceof AnkiError) return e;
  const code = e?.cause?.code || e?.code;
  if (e?.name === 'TimeoutError' || e?.name === 'AbortError' || code === 'ETIMEDOUT' || code === 'UND_ERR_CONNECT_TIMEOUT')
    return new AnkiError('timeout', 'Anki did not answer in time.', 'Anki is open but not responding. ' + MACOS_APP_NAP_HINT + ' Otherwise close any dialog open in Anki (a sync or profile prompt blocks AnkiConnect).');
  if (['ECONNREFUSED', 'ENOTFOUND', 'EHOSTUNREACH', 'ECONNRESET', 'EAI_AGAIN'].includes(code) || /fetch failed|ECONNREFUSED/i.test(e?.message || ''))
    return new AnkiError('not_running', `Could not connect to Anki at ${url}.`, 'Anki is not running, or the AnkiConnect add-on is not installed. Open Anki desktop, install AnkiConnect (Tools → Add-ons → Get Add-ons, code 2055492159), restart Anki, and keep it open while syncing.');
  return new AnkiError('other', e?.message || String(e));
}

export class AnkiClient {
  constructor(url = 'http://127.0.0.1:8765', fetchImpl = globalThis.fetch, { timeoutMs = 30_000 } = {}) { this.url = url; this.fetch = fetchImpl; this.timeoutMs = timeoutMs; }
  async call(action, params = {}) {
    let res;
    try { res = await this.fetch(this.url, { method: 'POST', body: JSON.stringify({ action, version: 6, params }), signal: AbortSignal.timeout(this.timeoutMs) }); }
    catch (e) { throw classifyAnkiError(e, this.url); }
    if (res.status === 403) throw new AnkiError('blocked', 'AnkiConnect refused the request (HTTP 403).', 'AnkiConnect blocked this app. In Anki open Tools → Add-ons → AnkiConnect → Config and make sure "webBindAddress" is "127.0.0.1" and "webCorsOriginList" contains "http://localhost" (or "*"); then restart Anki. If you set an "apiKey" there, remove it (this app does not send one).');
    if (!res.ok) throw new AnkiError('other', `AnkiConnect HTTP ${res.status}`);
    const j = await res.json();
    if (j.error) {
      if (/api key/i.test(j.error)) throw new AnkiError('api_key', 'AnkiConnect requires an API key.', 'Remove the "apiKey" setting in Tools → Add-ons → AnkiConnect → Config, restart Anki, and sync again.');
      throw new AnkiError('ankiconnect', `AnkiConnect: ${j.error}`, null, { unsupported: /unsupported action/i.test(j.error) });
    }
    return j.result;
  }
  version() { return this.call('version'); }
}

const getJson = (db, key) => { try { return JSON.parse(getMeta(db, key) || 'null'); } catch { return null; } };
const FULL_AFTER_DAYS = 300; // `rated:`/`edited:` look back at most 365 days; beyond ~300 a full pass is cheaper and safer

const upsertCard = db => db.prepare(`INSERT INTO flashcard(anki_card_id,anki_note_id,deck,note_type,tags,front,back,lapses,reps,interval,due,card_type,queue,synced_at)
  VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,datetime('now')) ON CONFLICT(anki_card_id) DO UPDATE SET deck=excluded.deck,note_type=excluded.note_type,tags=excluded.tags,
  front=excluded.front,back=excluded.back,lapses=excluded.lapses,reps=excluded.reps,interval=excluded.interval,due=excluded.due,card_type=excluded.card_type,queue=excluded.queue,synced_at=excluded.synced_at`);
const insertReview = db => db.prepare('INSERT OR IGNORE INTO flashcard_review(anki_review_id,anki_card_id,reviewed_at,ease,ivl,last_ivl,factor,time_ms,review_type) VALUES (?,?,?,?,?,?,?,?,?)');

/**
 * Pull cards and review history. Idempotent by revlog id. Never changes Anki.
 *  - First run (or `full: true`): every card in `query` with its complete history.
 *  - After that: only reviews newer than the last one seen (AnkiConnect `cardReviews` with startID per deck, falling back to
 *    `rated:N` cards) and `cardsInfo` only for cards that were rated, edited or added since the last sync.
 * Incremental sync does not notice cards deleted or moved between decks in Anki; "Full resync" does.
 */
export async function syncAnki(db, client, { query = 'deck:*', batch = 500, full = false, now = new Date() } = {}) {
  const started = now.toISOString();
  const job = Number(db.prepare("INSERT INTO import_job(source,method,started_at,status) VALUES ('anki','ankiconnect',?, 'running')").run(started).lastInsertRowid);
  try {
    await client.version();
    const state = getJson(db, 'anki_sync_state');
    const sinceDays = state?.at ? Math.ceil((now - new Date(state.at)) / 86400000) + 1 : null;
    const incremental = !full && !!state && state.query === query && sinceDays != null && sinceDays <= FULL_AFTER_DAYS;
    const summary = incremental ? await incrementalSync(db, client, { query, batch, sinceDays, lastReviewId: state.last_review_id }) : await fullSync(db, client, { query, batch });
    const dueIds = await client.call('findCards', { query: `(${query}) is:due` });
    summary.due_today = dueIds.length;
    // Cursor = newest review id AnkiConnect delivered (not the DB maximum: a file import may hold newer rows AnkiConnect has not sent yet).
    const maxId = summary._max || 0; delete summary._max;
    setMeta(db, 'anki_sync_state', JSON.stringify({ at: started, last_review_id: Math.max(maxId, incremental ? state.last_review_id : 0), query, mode: summary.mode, last_full_at: summary.mode === 'full' ? started : state?.last_full_at || started }));
    setMeta(db, 'anki_due', JSON.stringify({ count: dueIds.length, at: new Date().toISOString() }));
    setMeta(db, 'anki_error', 'null');
    db.prepare("UPDATE import_job SET finished_at=datetime('now'), status='ok', imported=?, summary=? WHERE id=?").run(summary.new_reviews, JSON.stringify(summary), job);
    db.prepare("INSERT INTO integration(id,enabled,status,last_sync) VALUES('anki',1,'connected',datetime('now')) ON CONFLICT(id) DO UPDATE SET status='connected',last_sync=datetime('now'),last_error=NULL").run();
    return summary;
  } catch (raw) {
    const e = classifyAnkiError(raw, client.url);
    setMeta(db, 'anki_error', JSON.stringify({ kind: e.kind, message: e.message, hint: e.hint, at: new Date().toISOString() }));
    db.prepare("UPDATE import_job SET finished_at=datetime('now'), status='error', errors=? WHERE id=?").run(JSON.stringify([e.message]), job);
    db.prepare("INSERT INTO integration(id,status,last_error) VALUES('anki','error',?) ON CONFLICT(id) DO UPDATE SET status='error',last_error=excluded.last_error").run(e.message);
    throw e;
  }
}

async function fullSync(db, client, { query, batch }) {
  const ids = await client.call('findCards', { query });
  let cards = 0, newReviews = 0, max = 0;
  for (let i = 0; i < ids.length; i += batch) {
    const slice = ids.slice(i, i + batch);
    const info = await client.call('cardsInfo', { cards: slice });
    const revs = await client.call('getReviewsOfCards', { cards: slice });
    max = Math.max(max, maxReviewId(revs));
    tx(db, () => { cards += writeCards(db, info); newReviews += writeReviewsByCard(db, revs); });
  }
  return { mode: 'full', cards, new_reviews: newReviews, changed_cards: ids.length, _max: max };
}

async function incrementalSync(db, client, { query, batch, sinceDays, lastReviewId }) {
  const n = Math.max(1, sinceDays);
  const changed = new Set(await client.call('findCards', { query: `(${query}) (rated:${n} OR edited:${n} OR added:${n})` }));
  let reviews = [], viaCardReviews = true;
  try {
    // cardReviews rows: [reviewTime(id), cardID, usn, buttonPressed, newInterval, previousInterval, newFactor, reviewDuration, reviewType]
    const decks = await client.call('deckNames');
    for (const deck of decks) for (const r of await client.call('cardReviews', { deck, startID: lastReviewId })) reviews.push(r);
  } catch (e) {
    if (!e.unsupported) throw e;
    viaCardReviews = false; // older AnkiConnect: re-read the history of just the recently rated cards
  }
  if (viaCardReviews) for (const r of reviews) if (r[0] > lastReviewId) changed.add(r[1]); // a review always refreshes its card's counters
  const ids = [...changed];
  let cards = 0, newReviews = 0, max = viaCardReviews ? reviews.reduce((m, r) => Math.max(m, r[0]), 0) : 0;
  for (let i = 0; i < ids.length; i += batch) {
    const slice = ids.slice(i, i + batch);
    const info = await client.call('cardsInfo', { cards: slice });
    const revs = viaCardReviews ? null : await client.call('getReviewsOfCards', { cards: slice });
    if (revs) max = Math.max(max, maxReviewId(revs));
    tx(db, () => { cards += writeCards(db, info); if (revs) newReviews += writeReviewsByCard(db, revs); });
  }
  if (viaCardReviews) {
    const known = new Set(db.prepare('SELECT anki_card_id FROM flashcard').all().map(r => r.anki_card_id));
    const ins = insertReview(db);
    tx(db, () => { for (const [id, cid, , ease, ivl, lastIvl, factor, time, type] of reviews) if (known.has(cid)) newReviews += ins.run(id, cid, new Date(id).toISOString(), ease, ivl, lastIvl, factor, time, type).changes; });
  }
  return { mode: 'incremental', cards, new_reviews: newReviews, changed_cards: ids.length, via: viaCardReviews ? 'cardReviews' : 'rated', _max: max };
}

const maxReviewId = revs => Object.values(revs || {}).reduce((m, l) => l.reduce((a, r) => Math.max(a, r.id), m), 0);
function writeCards(db, info) {
  const up = upsertCard(db); let n = 0;
  for (const c of info) {
    if (!c || c.cardId == null) continue; // cardsInfo returns {} for ids deleted since findCards
    up.run(c.cardId, c.note, c.deckName, c.modelName, JSON.stringify(c.tags || []), stripHtml(c.question).slice(0, 500), stripHtml(c.answer).slice(0, 500),
      c.lapses ?? 0, c.reps ?? 0, c.interval ?? null, c.due ?? null, c.type ?? null, c.queue ?? null); n++;
  }
  return n;
}
function writeReviewsByCard(db, revs) {
  const ins = insertReview(db); let n = 0;
  for (const [cardId, list] of Object.entries(revs || {})) for (const r of list) n += ins.run(r.id, Number(cardId), new Date(r.id).toISOString(), r.ease, r.ivl, r.lastIvl, r.factor, r.time, r.type).changes;
  return n;
}

/** Add a note after duplicate check. Never overwrites an existing note. */
export async function addCard(client, { deck = 'MCAT Ascend', front, back, tags = [] }) {
  if (!front?.trim() || !back?.trim()) throw new Error('front and back required');
  if (front.length > 400 || back.length > 600) throw new Error('card too long; keep it atomic');
  const note = { deckName: deck, modelName: 'Basic', fields: { Front: front, Back: back }, tags: ['mcat-ascend', ...tags], options: { allowDuplicate: false, duplicateScope: 'deck' } };
  await client.call('createDeck', { deck });
  const [ok] = await client.call('canAddNotes', { notes: [note] });
  if (!ok) return { added: false, reason: 'duplicate or invalid note' };
  return { added: true, note_id: await client.call('addNote', { note }) };
}

export function ankiSummary(db, now = new Date()) {
  const cards = db.prepare(`SELECT count(*) total, sum(card_type=2 AND interval>=21) mature, sum(card_type=2 AND interval<21) young,
    sum(card_type IN (1,3)) learning, sum(card_type=0) new_cards, coalesce(sum(lapses),0) lapses FROM flashcard`).get();
  const since30 = new Date(now - 30 * 86400000).toISOString();
  // review_type 1 = review (not learning/relearn/cram). Retention = share of review answers not "Again".
  const rev = db.prepare(`SELECT count(*) n, sum(ease>1) passed, avg(time_ms) avg_ms FROM flashcard_review WHERE reviewed_at>=? AND review_type=1`).get(since30);
  const all = db.prepare(`SELECT count(*) n, avg(time_ms) avg_ms FROM flashcard_review WHERE reviewed_at>=?`).get(since30);
  const daily = db.prepare(`SELECT date(reviewed_at) d, count(*) n FROM flashcard_review WHERE reviewed_at>=? GROUP BY d ORDER BY d`).all(since30);
  // slow / repeatedly-failed cards: median-based so one long pause doesn't dominate; times > 60s capped as idle
  const leeches = db.prepare(`SELECT f.anki_card_id, f.deck, f.front, f.lapses, f.reps FROM flashcard f WHERE f.lapses>=4 ORDER BY f.lapses DESC LIMIT 15`).all();
  const slow = db.prepare(`SELECT r.anki_card_id, f.front, f.deck, count(*) n, avg(min(r.time_ms,60000)) avg_ms FROM flashcard_review r JOIN flashcard f ON f.anki_card_id=r.anki_card_id
    WHERE r.reviewed_at>=? GROUP BY r.anki_card_id HAVING n>=3 ORDER BY avg_ms DESC LIMIT 10`).all(since30);
  const byDeck = db.prepare(`SELECT f.deck, count(*) n, sum(r.ease>1) passed FROM flashcard_review r JOIN flashcard f ON f.anki_card_id=r.anki_card_id
    WHERE r.reviewed_at>=? AND r.review_type=1 GROUP BY f.deck ORDER BY n DESC`).all(since30).map(d => ({ ...d, retention: d.n ? d.passed / d.n : null }));
  let due = null; try { due = JSON.parse(db.prepare("SELECT value FROM app_meta WHERE key='anki_due'").get()?.value || 'null'); } catch {}
  const textOnly = db.prepare("SELECT count(*) n FROM flashcard WHERE source='text'").get().n;
  return { ...cards, text_only_cards: textOnly, due_known: !!due, due_today: due?.count ?? 0, due_as_of: due?.at ?? null, reviews_30d: all.n,
    retention_30d: rev.n ? rev.passed / rev.n : null, avg_seconds: all.avg_ms ? all.avg_ms / 1000 : null, daily, leeches, slow, byDeck,
    connected: !!db.prepare("SELECT 1 FROM integration WHERE id='anki' AND status='connected'").get(),
    sync: { ...(getJson(db, 'anki_sync_state') || {}), error: getJson(db, 'anki_error') } };
}

export const stripHtml = s => String(s || '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
