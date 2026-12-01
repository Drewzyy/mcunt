# Decisions

1. **Zero-dependency Node 22 engine + vanilla web UI** (2026-12-01). Built-in `node:sqlite` has FTS5; no install step, nothing to break. Desktop packaging via Tauri 2 later (Rust toolchain is available): wrap the same web UI and run the Node engine as a sidecar. Chose Tauri over Electron for size and macOS integration; revisit if the sidecar is painful.
2. **Local API security**: loopback bind, Host header allow-list (DNS rebinding), per-install random token required on every /api call, CSP on pages.
3. **FSRS-4.5 on concepts, not cards.** Anki owns card scheduling; Ascend reads revlog only. Concept retention is modeled from question attempts (grade from correctness + confidence; correct with confidence ≤ 2 = Hard).
4. **Miss resolution needs proof**: miss must be diagnosed, then a confident correct attempt on the same concept ≥ ~20 h later.
5. **Guessed-correct (confidence 1) goes to review.**
6. **Mastery = Laplace-smoothed accuracy × FSRS recall estimate.** Score trend only with ≥ 3 scored FLs, labeled descriptive.
7. **Qbank content**: store metadata + user's own notes only. No scraping. Original questions generated and blind-verified; rejected ones kept for audit but hidden.
8. **Vault in repo for now** (`vault/`), configurable via `ASCEND_VAULT`. The spec wants it independent of the repo; that needs the user's real Obsidian path, which isn't reachable from this cloud container.
9. **API key** from env or `data/secrets.json` (0600). OS keychain is planned with the Tauri shell.
10. **Model IDs** default to claude-haiku-5-5 / claude-sonnet-5-5 / claude-opus-5-5, overridable by env.
