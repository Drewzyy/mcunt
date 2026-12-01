# Testing
- `npm test`: 15 tests. DB migrations, curriculum coverage, FSRS math, validation, resource pacing, miss lifecycle, patterns/mastery, exams, missions, XP caps, Anki sync against an AnkiConnect-shaped double, vault index/search/no-overwrite, model routing, generator verify/reject.
- `npm run e2e`: 19 Playwright steps against the real server, covering token/Host rejection, tour, settings, logging, diagnosis, missions, exams, dashboard numbers, dark mode persistence, info modal, vault search, offline tutor, mobile overflow, and every route.

Not yet tested against live services: real Anki desktop, the Anthropic API (tutor streaming, generator). Both use documented protocols and are covered by protocol doubles only.
