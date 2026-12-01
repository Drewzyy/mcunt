// AnkiConnect client (https://git.foosoft.net/alex/anki-connect, protocol version 6).
// Reads cards and review logs (revlog) into local tables. Never changes Anki scheduling.
import { tx } from '../db.js';

export class AnkiClient {
  constructor(url = 'http://127.0.0.1:8765', fetchImpl = globalThis.fetch) { this.url = url; this.fetch = fetchImpl; }
  async call(action, params = {}) {
    const res = await this.fetch(this.url, { method: 'POST', body: JSON.stringify({ action, version: 6, params }) });
    if (!res.ok) throw new Error(`AnkiConnect HTTP ${res.status}`);
    const j = await res.json();
    if (j.error) throw new Error(`AnkiConnect: ${j.error}`);
    return j.result;
  }
  version() { return this.call('version'); }
}

/** Pull cards in matching decks and their full review history. Idempotent by revlog id. */
export async function syncAnki(db, client, { query = 'deck:*', batch = 500 } = {}) {
  const started = new Date().toISOString();
  const job = Number(db.prepare("INSERT INTO import_job(source,method,started_at,status) VALUES ('anki','ankiconnect',?, 'running')").run(started).lastInsertRowid);
  try {
    await client.version();
    const ids = await client.call('findCards', { query });
    let cardsUpserted = 0, newReviews = 0;
    for (let i = 0; i < ids.length; i += batch) {
      const slice = ids.slice(i, i + batch);
      const info = await client.call('cardsInfo', { cards: slice });
      const revs = await client.call('getReviewsOfCards', { cards: slice });
      tx(db, () => {
        const up = db.prepare(`INSERT INTO flashcard(anki_card_id,anki_note_id,deck,note_type,tags,front,back,lapses,reps,interval,due,card_type,queue,synced_at)
          VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,datetime('now')) ON CONFLICT(anki_card_id) DO UPDATE SET deck=excluded.deck,note_type=excluded.note_type,tags=excluded.tags,
          front=excluded.front,back=excluded.back,lapses=excluded.lapses,reps=excluded.reps,interval=excluded.interval,due=excluded.due,card_type=excluded.card_type,queue=excluded.queue,synced_at=excluded.synced_at`);
        for (const c of info) {
          up.run(c.cardId, c.note, c.deckName, c.modelName, JSON.stringify(c.tags || []), stripHtml(c.question).slice(0, 500), stripHtml(c.answer).slice(0, 500),
            c.lapses ?? 0, c.reps ?? 0, c.interval ?? null, c.due ?? null, c.type ?? null, c.queue ?? null);
          cardsUpserted++;
        }
        const ins = db.prepare('INSERT OR IGNORE INTO flashcard_review(anki_review_id,anki_card_id,reviewed_at,ease,ivl,last_ivl,factor,time_ms,review_type) VALUES (?,?,?,?,?,?,?,?,?)');
        for (const [cardId, list] of Object.entries(revs || {})) for (const r of list) {
          newReviews += ins.run(r.id, Number(cardId), new Date(r.id).toISOString(), r.ease, r.ivl, r.lastIvl, r.factor, r.time, r.type).changes;
        }
      });
    }
    const dueIds = await client.call('findCards', { query: `(${query}) is:due` });
    const summary = { cards: cardsUpserted, new_reviews: newReviews, due_today: dueIds.length };
    db.prepare("INSERT INTO app_meta(key,value) VALUES('anki_due',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").run(JSON.stringify({ count: dueIds.length, at: new Date().toISOString() }));
    db.prepare("UPDATE import_job SET finished_at=datetime('now'), status='ok', imported=?, summary=? WHERE id=?").run(newReviews, JSON.stringify(summary), job);
    db.prepare("INSERT INTO integration(id,enabled,status,last_sync) VALUES('anki',1,'connected',datetime('now')) ON CONFLICT(id) DO UPDATE SET status='connected',last_sync=datetime('now'),last_error=NULL").run();
    return summary;
  } catch (e) {
    db.prepare("UPDATE import_job SET finished_at=datetime('now'), status='error', errors=? WHERE id=?").run(JSON.stringify([e.message]), job);
    db.prepare("INSERT INTO integration(id,status,last_error) VALUES('anki','error',?) ON CONFLICT(id) DO UPDATE SET status='error',last_error=excluded.last_error").run(e.message);
    throw e;
  }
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
  return { ...cards, due_today: due?.count ?? 0, due_as_of: due?.at ?? null, reviews_30d: all.n,
    retention_30d: rev.n ? rev.passed / rev.n : null, avg_seconds: all.avg_ms ? all.avg_ms / 1000 : null, daily, leeches, slow, byDeck,
    connected: !!db.prepare("SELECT 1 FROM integration WHERE id='anki' AND status='connected'").get() };
}

const stripHtml = s => String(s || '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
