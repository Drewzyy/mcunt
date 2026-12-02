// Anki collection package importer (.apkg / .colpkg / a bare collection file). Read-only: the package is unzipped in memory, the
// SQLite collection is written to a private temp file, opened READ-ONLY with node:sqlite, copied into flashcard / flashcard_review
// with the same columns and ids the AnkiConnect sync uses (so both sources dedup on Anki's own card and review ids), and the temp
// file is always deleted. Nothing is ever written back to Anki, and Anki scheduling is never touched.
import zlib from 'node:zlib';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { tx } from '../db.js';
import { unzip } from './xlsx.js';
import { stripHtml } from './anki.js';

export const HAS_ZSTD = typeof zlib.zstdDecompressSync === 'function'; // Node >= 22.15
export const LIMITS = { maxPackage: 512 * 1024 * 1024, maxCollection: 1024 * 1024 * 1024 };
const COLLECTION_NAMES = ['collection.anki21b', 'collection.anki21', 'collection.anki2'];

export class ImportError extends Error { constructor(status, message) { super(message); this.status = status; } }

const OLDER_VERSIONS_HELP = 'In Anki choose File → Export → "Anki Collection Package (*.colpkg)" or "Anki Deck Package (*.apkg)", tick "Support older Anki versions", and drop the new file here.';
const isZstd = b => b.length > 4 && b[0] === 0x28 && b[1] === 0xb5 && b[2] === 0x2f && b[3] === 0xfd;
export const isSqlite = b => b.length > 16 && b.toString('latin1', 0, 15) === 'SQLite format 3';
const unzstd = b => zlib.zstdDecompressSync(b, { maxOutputLength: LIMITS.maxCollection });

/** Names inside a package that mean "this is an Anki package", or null. */
export function ankiPackageEntries(names) { const have = COLLECTION_NAMES.filter(n => names.includes(n)); return have.length ? have : null; }

/** Find the SQLite bytes of the collection inside a package (decompressing the newer zstd format when this runtime can). */
export function extractCollection(buf, { zstd = HAS_ZSTD } = {}) {
  if (isSqlite(buf)) return { format: 'collection', bytes: buf };
  if (isZstd(buf)) { needZstd(zstd); return { format: 'anki21b', bytes: unzstd(buf) }; }
  let z;
  try { z = unzip(buf, { maxFile: LIMITS.maxPackage, maxEntry: LIMITS.maxCollection }); } catch (e) { throw new ImportError(400, `Could not read the Anki package: ${e.message}`); }
  const have = ankiPackageEntries(z.names());
  if (!have) throw new ImportError(415, 'This zip file does not contain an Anki collection (collection.anki21b, collection.anki21 or collection.anki2).');
  // Newest readable format wins. When anki21b exists, collection.anki2 beside it is only a stub, so it is never used in its place.
  let pick = have[0];
  if (pick === 'collection.anki21b' && !zstd) { if (have.includes('collection.anki21')) pick = 'collection.anki21'; else needZstd(zstd); }
  try { const raw = z.bytes(pick); return pick === 'collection.anki21b' ? { format: 'anki21b', bytes: unzstd(raw) } : { format: pick.split('.').pop(), bytes: raw }; }
  catch (e) { throw new ImportError(422, `Could not read ${pick}: ${e.message}`); }
}
function needZstd(zstd) {
  if (!zstd) throw new ImportError(422, `This Anki package uses the newer compressed format (collection.anki21b), and this app's runtime (Node ${process.versions.node}) cannot decompress it. ${OLDER_VERSIONS_HELP}`);
}

const clozeRe = /\{\{c(\d+)::([\s\S]*?)(?:::[\s\S]*?)?\}\}/g;
/** Front/back text for a card. Basic-like: field 1 / field 2. Cloze: the sentence with this card's blank, and the sentence completed. */
export function renderCard(fields, ord) {
  const first = fields[0] || '';
  if (/\{\{c\d+::/.test(first)) {
    const front = first.replace(clozeRe, (_, n, t) => (+n === ord + 1 ? '[...]' : t));
    const back = first.replace(clozeRe, (_, n, t) => t) + (fields[1] ? ` ${fields[1]}` : '');
    return { front: stripHtml(front).slice(0, 500), back: stripHtml(back).slice(0, 500) };
  }
  return { front: stripHtml(first).slice(0, 500), back: stripHtml(fields[1] || '').slice(0, 500) };
}

const tablesOf = db => new Set(db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map(r => r.name));
const safe = (fn, fallback) => { try { return fn(); } catch { return fallback; } };

/**
 * Read decks and note types from either schema. Older: JSON in `col`. Newer (schema 18): `decks` / `notetypes` tables, deck path
 * separator is \x1f. (The newer `fields` table and `ORDER BY name` need Anki's custom `unicase` collation, so they are never queried.)
 */
function readCatalog(db, tables) {
  const decks = new Map(), models = new Map();
  if (tables.has('decks') && tables.has('notetypes')) {
    for (const r of safe(() => db.prepare('SELECT id, name FROM decks').all(), [])) decks.set(Number(r.id), String(r.name).replaceAll('\x1f', '::'));
    for (const r of safe(() => db.prepare('SELECT id, name FROM notetypes').all(), [])) models.set(Number(r.id), String(r.name));
    return { decks, models, schema: 'current' };
  }
  const col = safe(() => db.prepare('SELECT decks, models FROM col LIMIT 1').get(), null) || {};
  for (const [id, d] of Object.entries(safe(() => JSON.parse(col.decks || '{}'), {}))) decks.set(Number(id), String(d.name || id));
  for (const [id, m] of Object.entries(safe(() => JSON.parse(col.models || '{}'), {}))) models.set(Number(id), String(m.name || id));
  return { decks, models, schema: 'legacy' };
}

const YEAR_2000 = 946684800000;

/** Import a package/collection buffer. `tmpRoot` is injectable for tests. Returns the report. */
export function importAnkiPackage(db, buf, { tmpRoot = os.tmpdir(), now = Date.now(), zstd = HAS_ZSTD } = {}) {
  const { format, bytes } = extractCollection(buf, { zstd });
  if (!isSqlite(bytes)) throw new ImportError(422, 'The collection inside this package is not a SQLite database.');
  const dir = fs.mkdtempSync(path.join(tmpRoot, 'ascend-anki-'));
  const file = path.join(dir, 'collection.sqlite');
  let src;
  const job = Number(db.prepare("INSERT INTO import_job(source,method,started_at,status) VALUES ('anki','file',?, 'running')").run(new Date(now).toISOString()).lastInsertRowid);
  try {
    fs.writeFileSync(file, bytes, { mode: 0o600 });
    try { src = new DatabaseSync(file, { readOnly: true }); } catch (e) { throw new ImportError(422, `The collection could not be opened: ${e.message}`); }
    const tables = tablesOf(src);
    for (const t of ['cards', 'notes', 'revlog']) if (!tables.has(t)) throw new ImportError(422, `This is not an Anki collection (no "${t}" table).`);
    const { decks, models, schema } = readCatalog(src, tables);
    const noteCount = src.prepare('SELECT count(*) n FROM notes').get().n;
    if (noteCount === 1 && /update to the latest Anki/i.test(src.prepare('SELECT flds FROM notes').get().flds)) {
      throw new ImportError(422, `This package only contains Anki's placeholder note: it was exported in the new format without a legacy copy. ${OLDER_VERSIONS_HELP}`);
    }

    const existing = new Set(db.prepare('SELECT anki_card_id FROM flashcard WHERE anki_card_id IS NOT NULL').all().map(r => r.anki_card_id));
    const up = db.prepare(`INSERT INTO flashcard(anki_card_id,anki_note_id,deck,note_type,tags,front,back,lapses,reps,interval,due,card_type,queue,synced_at)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,datetime('now'))
      ON CONFLICT(anki_card_id) DO UPDATE SET deck=excluded.deck, note_type=excluded.note_type, tags=excluded.tags,
        front=COALESCE(NULLIF(flashcard.front,''), excluded.front), back=COALESCE(NULLIF(flashcard.back,''), excluded.back),
        lapses=excluded.lapses, reps=excluded.reps, interval=excluded.interval, due=excluded.due, card_type=excluded.card_type, queue=excluded.queue, synced_at=excluded.synced_at
      WHERE excluded.reps >= flashcard.reps`); // an older export never rolls back counters AnkiConnect already delivered
    const cardSql = src.prepare(`SELECT c.id, c.nid, c.did, c.ord, c.type, c.queue, c.due, c.ivl, c.reps, c.lapses, n.mid, n.tags, n.flds
      FROM cards c JOIN notes n ON n.id = c.nid WHERE c.id > ? ORDER BY c.id LIMIT 2000`);
    const cards = { in_file: 0, added: 0, updated: 0, kept: 0 }, cardIds = new Set(), deckCount = new Map();
    for (let after = 0; ;) {
      const rows = cardSql.all(after);
      if (!rows.length) break;
      tx(db, () => { for (const r of rows) {
        const id = Number(r.id), fields = String(r.flds || '').split('\x1f'), { front, back } = renderCard(fields, Number(r.ord));
        const deck = decks.get(Number(r.did)) || `Deck ${r.did}`;
        const changed = up.run(id, Number(r.nid), deck, models.get(Number(r.mid)) || null, JSON.stringify(String(r.tags || '').trim().split(/\s+/).filter(Boolean)),
          front, back, r.lapses ?? 0, r.reps ?? 0, r.ivl ?? null, r.due ?? null, r.type ?? null, r.queue ?? null).changes;
        cards.in_file++; cardIds.add(id); deckCount.set(deck, (deckCount.get(deck) || 0) + 1);
        if (!existing.has(id)) cards.added++; else if (changed) cards.updated++; else cards.kept++;
      } });
      after = Number(rows.at(-1).id);
    }

    const ins = db.prepare('INSERT OR IGNORE INTO flashcard_review(anki_review_id,anki_card_id,reviewed_at,ease,ivl,last_ivl,factor,time_ms,review_type) VALUES (?,?,?,?,?,?,?,?,?)');
    const revSql = src.prepare('SELECT id, cid, ease, ivl, lastIvl, factor, time, type FROM revlog WHERE id > ? ORDER BY id LIMIT 5000');
    const reviews = { in_file: 0, added: 0, already_present: 0, skipped_orphans: 0, skipped_invalid: 0, first: null, last: null };
    for (let after = 0; ;) {
      const rows = revSql.all(after);
      if (!rows.length) break;
      tx(db, () => { for (const r of rows) {
        reviews.in_file++;
        const id = Number(r.id), cid = Number(r.cid);
        if (!cardIds.has(cid)) { reviews.skipped_orphans++; continue; }
        if (!(id > YEAR_2000 && id < now + 86400000)) { reviews.skipped_invalid++; continue; }
        if (ins.run(id, cid, new Date(id).toISOString(), r.ease, r.ivl, r.lastIvl, r.factor, r.time, r.type).changes) reviews.added++; else reviews.already_present++;
        reviews.first = reviews.first == null ? id : Math.min(reviews.first, id); reviews.last = Math.max(reviews.last ?? 0, id);
      } });
      after = Number(rows.at(-1).id);
    }
    const report = { format, schema, decks: decks.size, notes: noteCount, cards, reviews: { ...reviews, first: reviews.first && new Date(reviews.first).toISOString().slice(0, 10), last: reviews.last && new Date(reviews.last).toISOString().slice(0, 10) },
      top_decks: [...deckCount].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([deck, n]) => ({ deck, n })), warnings: [] };
    if (reviews.skipped_orphans) report.warnings.push(`${reviews.skipped_orphans} review(s) belong to cards that no longer exist in the collection and were skipped`);
    if (reviews.skipped_invalid) report.warnings.push(`${reviews.skipped_invalid} review(s) with an impossible date were skipped`);
    if (!cards.in_file) report.warnings.push('The collection has no cards');
    db.prepare("UPDATE import_job SET finished_at=datetime('now'), status='ok', imported=?, summary=? WHERE id=?").run(reviews.added, JSON.stringify(report), job);
    return report;
  } catch (e) {
    db.prepare("UPDATE import_job SET finished_at=datetime('now'), status='error', errors=? WHERE id=?").run(JSON.stringify([e.message]), job);
    throw e;
  } finally {
    try { src?.close(); } catch {}
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
