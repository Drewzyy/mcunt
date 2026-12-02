# Testing
- `npm test`: 102 tests (incl. arsenal and bulk import) (incl. timezone + second-device import) (incl. sync merge, tombstones, fresh-device safety, v1→v2 upgrade, plan import/rollovers/progress/sync). DB migrations, curriculum coverage, FSRS math, validation, resource pacing, miss lifecycle, patterns/mastery, exams, missions, XP caps, Anki sync against an AnkiConnect-shaped double, vault index/search/no-overwrite, model routing, generator verify/reject.
- `npm run e2e:ext`: 11 steps, real unpacked extension in Chromium
- `npm run e2e`: 26 Playwright steps against the real server, covering token/Host rejection, tour, settings, logging, diagnosis, missions, exams, dashboard numbers, dark mode persistence, info modal, vault search, offline tutor, mobile overflow, every route, drop-anywhere import (overlay, four file kinds at once, refusal of unsupported files), and the Anki failure diagnostics.

Not yet tested against live services: real Anki desktop, the Claude CLI tutor/generator flows (the runner itself was exercised once against the real CLI). Covered by a stubbed runner and a recorded stream-json fixture.
