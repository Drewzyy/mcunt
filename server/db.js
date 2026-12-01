// SQLite access layer: connection, ordered migrations, transactions, backups.
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export const MIGRATIONS = [
  // 1: core schema
  `
  CREATE TABLE user_profile (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    name TEXT,
    exam_date TEXT,
    target_score INTEGER CHECK (target_score BETWEEN 472 AND 528),
    daily_hours REAL DEFAULT 4,
    rest_days TEXT DEFAULT '[]',
    timezone TEXT DEFAULT 'UTC',
    theme TEXT DEFAULT 'system',
    accent TEXT DEFAULT '#5e8bff',
    coach_name TEXT DEFAULT 'Coach',
    coach_image TEXT,
    onboarding TEXT DEFAULT '{}',
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  );
  INSERT INTO user_profile (id) VALUES (1);

  CREATE TABLE subject (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, section TEXT NOT NULL
  );
  CREATE TABLE topic (
    id TEXT PRIMARY KEY,               -- e.g. 1A
    subject_id TEXT REFERENCES subject(id),
    section TEXT NOT NULL,             -- CP, CARS, BB, PS
    foundational_concept INTEGER,
    name TEXT NOT NULL
  );
  CREATE TABLE concept (
    id TEXT PRIMARY KEY,               -- stable slug
    topic_id TEXT NOT NULL REFERENCES topic(id),
    subject_id TEXT REFERENCES subject(id),
    name TEXT NOT NULL,
    vault_path TEXT,
    verification TEXT DEFAULT 'outline-only'  -- outline-only | drafted | verified
  );
  CREATE INDEX idx_concept_topic ON concept(topic_id);
  CREATE TABLE knowledge_dependency (
    concept_id TEXT REFERENCES concept(id),
    depends_on TEXT REFERENCES concept(id),
    PRIMARY KEY (concept_id, depends_on)
  );

  -- FSRS-style memory state per concept, derived from real retrieval events
  CREATE TABLE concept_state (
    concept_id TEXT PRIMARY KEY REFERENCES concept(id),
    stability REAL, difficulty REAL,
    last_review TEXT, due TEXT,
    reps INTEGER DEFAULT 0, lapses INTEGER DEFAULT 0
  );

  CREATE TABLE resource (
    id INTEGER PRIMARY KEY,
    provider TEXT NOT NULL,
    name TEXT NOT NULL,
    kind TEXT DEFAULT 'qbank',
    start_date TEXT, expires_on TEXT,
    total_items INTEGER DEFAULT 0,
    completed_items INTEGER DEFAULT 0,
    priority INTEGER DEFAULT 2,
    subjects TEXT DEFAULT '[]',
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE question_record (
    id INTEGER PRIMARY KEY,
    source TEXT NOT NULL,              -- uworld, aamc, blueprint, jw, khan, generated, manual
    external_id TEXT,                  -- provider's question id (metadata only)
    concept_id TEXT REFERENCES concept(id),
    topic_id TEXT REFERENCES topic(id),
    section TEXT,
    question_type TEXT,
    stem_note TEXT,                    -- user's own paraphrase/notes, never copied proprietary text
    created_at TEXT DEFAULT (datetime('now')),
    UNIQUE (source, external_id)
  );

  CREATE TABLE question_attempt (
    id INTEGER PRIMARY KEY,
    question_id INTEGER NOT NULL REFERENCES question_record(id),
    attempted_at TEXT DEFAULT (datetime('now')),
    correct INTEGER NOT NULL CHECK (correct IN (0,1)),
    confidence INTEGER CHECK (confidence BETWEEN 1 AND 4),
    seconds INTEGER,
    my_answer TEXT, correct_answer TEXT,
    blind_review_answer TEXT,
    blind_review_correct INTEGER,
    reasoning TEXT
  );
  CREATE INDEX idx_attempt_q ON question_attempt(question_id, attempted_at);

  CREATE TABLE missed_review (
    id INTEGER PRIMARY KEY,
    attempt_id INTEGER UNIQUE REFERENCES question_attempt(id),
    status TEXT DEFAULT 'open',        -- open | reviewed | resolved
    testing_what TEXT, asking_what TEXT,
    why_wrong TEXT, path_to_correct TEXT, corrected_understanding TEXT,
    takeaway TEXT,
    reviewed_at TEXT, resolved_at TEXT, resolved_by_attempt INTEGER
  );
  CREATE TABLE error_classification (
    missed_id INTEGER REFERENCES missed_review(id) ON DELETE CASCADE,
    category TEXT NOT NULL,
    PRIMARY KEY (missed_id, category)
  );

  CREATE TABLE flashcard (
    id INTEGER PRIMARY KEY,
    anki_card_id INTEGER UNIQUE,
    anki_note_id INTEGER,
    deck TEXT, note_type TEXT, tags TEXT,
    concept_id TEXT REFERENCES concept(id),
    front TEXT, back TEXT,
    lapses INTEGER DEFAULT 0, reps INTEGER DEFAULT 0,
    interval INTEGER, due INTEGER, card_type INTEGER, queue INTEGER,
    synced_at TEXT
  );
  CREATE TABLE flashcard_review (
    anki_review_id INTEGER PRIMARY KEY,  -- Anki revlog id (ms epoch), stable
    anki_card_id INTEGER NOT NULL,
    reviewed_at TEXT NOT NULL,
    ease INTEGER, ivl INTEGER, last_ivl INTEGER,
    factor INTEGER, time_ms INTEGER, review_type INTEGER
  );
  CREATE INDEX idx_frev_card ON flashcard_review(anki_card_id);

  CREATE TABLE exam (
    id INTEGER PRIMARY KEY,
    taken_on TEXT NOT NULL, provider TEXT NOT NULL, name TEXT,
    total INTEGER CHECK (total BETWEEN 472 AND 528),
    cp INTEGER, cars INTEGER, bb INTEGER, ps INTEGER,
    minutes INTEGER, confidence INTEGER, notes TEXT
  );

  CREATE TABLE study_session (
    id INTEGER PRIMARY KEY,
    started_at TEXT NOT NULL, ended_at TEXT,
    kind TEXT DEFAULT 'focus', task TEXT,
    planned_minutes INTEGER, interruptions INTEGER DEFAULT 0,
    completed INTEGER DEFAULT 0
  );

  CREATE TABLE daily_mission (
    date TEXT PRIMARY KEY, generated_at TEXT, summary TEXT
  );
  CREATE TABLE mission_task (
    id INTEGER PRIMARY KEY,
    mission_date TEXT REFERENCES daily_mission(date) ON DELETE CASCADE,
    kind TEXT, title TEXT, objective TEXT, reason TEXT,
    resource TEXT, minutes INTEGER, question_count INTEGER,
    success_criteria TEXT, concept_id TEXT, priority INTEGER,
    done INTEGER DEFAULT 0, done_at TEXT
  );

  CREATE TABLE generated_question (
    id INTEGER PRIMARY KEY,
    concept_id TEXT REFERENCES concept(id),
    mode TEXT, difficulty INTEGER,
    passage TEXT, stem TEXT NOT NULL, choices TEXT NOT NULL,
    status TEXT DEFAULT 'pending',     -- pending | verified | rejected
    verifier_notes TEXT,
    created_at TEXT DEFAULT (datetime('now'))
  );
  -- answer key stored separately from the student-facing item
  CREATE TABLE generated_answer_key (
    question_id INTEGER PRIMARY KEY REFERENCES generated_question(id) ON DELETE CASCADE,
    answer TEXT NOT NULL, explanation TEXT NOT NULL, distractor_notes TEXT
  );

  CREATE TABLE tutor_message (
    id INTEGER PRIMARY KEY,
    conversation TEXT NOT NULL, role TEXT NOT NULL, content TEXT NOT NULL,
    model TEXT, context TEXT, citations TEXT,
    input_tokens INTEGER, output_tokens INTEGER, latency_first_ms INTEGER,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE vault_note (
    path TEXT PRIMARY KEY, id TEXT, title TEXT, subject TEXT, topic TEXT,
    knowledge_type TEXT, verification TEXT, aamc TEXT, links TEXT,
    hash TEXT, mtime REAL, indexed_at TEXT
  );
  CREATE VIRTUAL TABLE vault_fts USING fts5(path UNINDEXED, title, body, tokenize='porter unicode61');

  CREATE TABLE integration (
    id TEXT PRIMARY KEY, enabled INTEGER DEFAULT 0, config TEXT DEFAULT '{}',
    status TEXT, last_sync TEXT, last_error TEXT
  );
  CREATE TABLE import_job (
    id INTEGER PRIMARY KEY, source TEXT, method TEXT,
    started_at TEXT, finished_at TEXT, status TEXT,
    imported INTEGER DEFAULT 0, duplicates INTEGER DEFAULT 0, errors TEXT DEFAULT '[]',
    summary TEXT
  );
  CREATE TABLE xp_event (
    id INTEGER PRIMARY KEY, occurred_at TEXT DEFAULT (datetime('now')),
    kind TEXT, points INTEGER, ref TEXT UNIQUE
  );
  CREATE TABLE app_meta (key TEXT PRIMARY KEY, value TEXT);
  `,
];

export function openDb(file) {
  if (file !== ':memory:') fs.mkdirSync(path.dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec('PRAGMA foreign_keys = ON; PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 3000;');
  migrate(db);
  return db;
}

export function migrate(db) {
  db.exec('CREATE TABLE IF NOT EXISTS schema_version (version INTEGER NOT NULL)');
  const row = db.prepare('SELECT max(version) v FROM schema_version').get();
  let v = row?.v ?? 0;
  for (; v < MIGRATIONS.length; v++) {
    tx(db, () => {
      db.exec(MIGRATIONS[v]);
      db.prepare('INSERT INTO schema_version (version) VALUES (?)').run(v + 1);
    });
  }
  return v;
}

export function tx(db, fn) {
  db.exec('BEGIN IMMEDIATE');
  try { const r = fn(); db.exec('COMMIT'); return r; }
  catch (e) { db.exec('ROLLBACK'); throw e; }
}

export function backup(db, dir, label = 'auto') {
  fs.mkdirSync(dir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const out = path.join(dir, `ascend-${label}-${stamp}.sqlite`);
  db.prepare('VACUUM INTO ?').run(out);
  // keep the 20 most recent backups
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.sqlite')).sort();
  for (const f of files.slice(0, Math.max(0, files.length - 20))) fs.unlinkSync(path.join(dir, f));
  return out;
}

export function getMeta(db, key) {
  return db.prepare('SELECT value FROM app_meta WHERE key=?').get(key)?.value;
}
export function setMeta(db, key, value) {
  db.prepare('INSERT INTO app_meta(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').run(key, String(value));
}
export function ensureToken(db) {
  let t = getMeta(db, 'api_token');
  if (!t) { t = crypto.randomBytes(24).toString('hex'); setMeta(db, 'api_token', t); }
  return t;
}
