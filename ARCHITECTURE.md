# Architecture

```
web/ (vanilla JS SPA) ──HTTP+token──> server/app.js (127.0.0.1 only, Host check, CSP)
                                         │
             server/engine/  services.js   profile, resources, attempts, missed reviews, mastery, exams, XP/streaks
                             missions.js   daily planner (candidates from data, budgeted by daily hours)
                             fsrs.js       FSRS-4.5 memory model applied to concepts
                             anki.js       AnkiConnect v6 client: cards + revlog sync, add card
                             vault.js      Obsidian markdown → SQLite FTS5 index (incremental by hash)
                             tutor.js      retrieval + learner context + model routing + SSE streaming
                             generator.js  original questions, blind-verified by a second model
                             curriculum.js AAMC content categories 1A–10A, CARS, SIRS
             server/db.js    node:sqlite, ordered migrations, transactions, VACUUM INTO backups
```

Data lives in `data/ascend.sqlite` (WAL). The vault folder is the human-readable source of truth; the FTS index is disposable.
Future clients (Chrome extension, Discord bot, Tauri shell) talk to the same local API with the install token.

Key flows
- Attempt logged → question_record (dedup by source+external_id) → question_attempt → FSRS concept_state update → miss/guess creates missed_review → later confident correct on a different day resolves a reviewed miss.
- Mission: Anki due, undiagnosed misses, concepts due by FSRS, weak concepts (≥3 attempts, smoothed acc < 0.6), resource pace, FL cadence, diagnostic if < 20 attempts. Each task carries a reason.
- Tutor: FTS search over vault → top notes + weakest concepts + error patterns + current screen → Claude (haiku/sonnet/opus by heuristic) → streamed to UI, citations shown.
