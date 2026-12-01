# Progress

## Session 1 (2026-12-01)
Repo was empty. No HTML dashboard reference was provided, so the design was built from scratch (Apple-style, light/dark).

### Working and tested
- SQLite engine with migrations, backups (daily auto + manual), JSON export
- Profile, exam countdown, rest days, theme (system/light/dark), accent, coach name and image upload
- Resource tracker with questions/day to finish before expiry, expiry warnings
- AAMC curriculum: all content categories 1A–10A + CARS + SIRS, 146 starter concepts
- Question logging (metadata only), confidence, timing, error categories
- Missed-question workflow: diagnosis questionnaire, blind review, recurrence patterns, proof-based resolution
- FSRS concept retention, mastery estimates, calibration, timing analytics
- Daily mission planner with reasons, time budget, rest days, completion tracking
- Full-length logging with validation, trajectory, rolling average
- XP, levels, streaks with dedup and daily caps; Pomodoro timer recorded as sessions
- Obsidian vault scaffold: 22 folders, 12 templates, 6 concept notes (status drafted, not independently verified), incremental FTS index, search, note viewer
- Tutor: retrieval + learner context + model routing + streaming UI on every screen (Ctrl+/); honest offline mode without a key
- Info icons on every major metric, searchable Help Center, guided tour (skip/back/persist)
- Anki: AnkiConnect sync of cards + revlog, retention, leeches, slow cards, by-deck retention, add card with duplicate check

### Implemented but NOT verified live
- Anki sync against real Anki desktop (protocol double only)
- Tutor and question generator against the real Anthropic API (needs key)

### Not built
Chrome extension, Anki add-on, Discord bot, video/audio recommendations, GitHub updater, Tauri shell, bidirectional Obsidian sync with conflict handling, learning-method experiments, interactive labs, passage annotation, practice exams, weekly reports, notification scheduler.

### Next steps, in order
1. User adds an Anthropic key and runs the tutor and generator once to verify live behavior.
2. Have the content-reviewer agent verify the 6 drafted notes; then write notes for every concept (research queue per category).
3. Chrome MV3 extension: side panel + manual capture posting to /api/attempts (token pasted in options).
4. Practice exam mode from verified generated questions (timed, flagging, review).
5. Tauri 2 shell with Node sidecar and keychain storage.
6. Weekly report, learning-method experiments, video library with verified links.

## Session 1b: Windows release
- Single-file executable via Node SEA (`scripts/build-sea.mjs`); web UI + starter vault embedded as assets.
- Packaged app keeps data in `~/MCAT Ascend/data`, seeds `~/MCAT Ascend/vault` on first run, opens the browser.
- Vault location settable in-app (Obsidian → Vault location); starter notes added without overwriting.
- `.github/workflows/release.yml`: on push, builds on windows-latest, smoke-tests the exe, publishes release `v<package.json version>`. Bump the version in package.json to cut a new release.
- Verified: Linux build runs, serves UI, seeds vault, links vault by path. Windows verified by CI smoke test. Not code-signed (SmartScreen warns).
