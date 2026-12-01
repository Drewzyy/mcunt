---
id: r-spacing-spaced-repetition-fsrs
title: Spacing and Spaced Repetition (incl. FSRS)
knowledge_type: research
verification: drafted
provenance: third-party-teaching
sources:
  - "Cepeda, Pashler, Vul, Wixted, Rohrer (2006), Distributed practice in verbal recall tasks, Psychol Bull 132(3):354-80. https://doi.org/10.1037/0033-2909.132.3.354 (abstract opened via PubMed PMID 16719566)"
  - "Cepeda, Vul, Rohrer, Wixted, Pashler (2008), Spacing effects in learning: a temporal ridgeline of optimal retention, Psychol Sci 19(11):1095-102. https://doi.org/10.1111/j.1467-9280.2008.02209.x (abstract opened via PubMed PMID 19076480)"
  - "Dunlosky et al. (2013), Improving Students' Learning With Effective Learning Techniques. https://doi.org/10.1177/1529100612453266 (abstract opened via PubMed PMID 26173288)"
  - "Phillips et al. (2019), Effectiveness of the spaced education pedagogy for clinicians' continuing professional development: a systematic review, Med Educ 53(9):886-902. https://doi.org/10.1111/medu.13895 (abstract opened via PubMed PMID 31144348)"
  - "Open Spaced Repetition, The Algorithm (FSRS wiki). https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm (page opened)"
  - "Open Spaced Repetition, SRS Benchmark README (maintained by the FSRS project itself). https://github.com/open-spaced-repetition/srs-benchmark (README opened via raw.githubusercontent.com)"
  - "MaiMemo, SSP-MMC repository README (citation and description of Ye, Su, Cao 2022, KDD, doi 10.1145/3534678.3539081). https://github.com/maimemo/SSP-MMC (README opened; the paper itself was not)"
last_reviewed: 2026-12-01
---
# Spacing and Spaced Repetition (incl. FSRS)

## What the research shows
- **Meta-analysis (Cepeda 2006):** 839 assessments of distributed practice across 317 experiments in 184 articles. Spacing helps, and the inter-study interval (ISI) that maximizes retention grows as the retention interval (time until the test) grows.
- **Ridgeline (Cepeda 2008):** more than 1,350 people learned facts, got a review after a gap of up to 3.5 months, and were tested up to 1 year later. For any test delay, performance first rose and then slowly fell as the gap grew. The optimal gap, as a fraction of the test delay, was about 20-40% for a 1-week delay and about 5-10% for a 1-year delay.
- **Dunlosky et al. (2013)** rated distributed practice "high utility".
- **Medical education:** a systematic review of spaced education for clinicians (17 studies, 5 RCTs) found knowledge gains in 10 studies; only 2 reported patient-outcome gains, and the authors call for better-powered RCTs.

## FSRS (what the opened page states)
- FSRS uses the DSR model. **Retrievability (R)** is the probability of recall now. **Stability (S)** is the time for R to fall from 100% to 90%. **Difficulty (D)** ranges 1-10.
- The forgetting curve differs by version. FSRS-4.5: R = (1 + (19/81)*t/S)^(-0.5). FSRS-6 (21 parameters) uses a learned decay exponent w20. Newer versions have more parameters (the page lists FSRS-7 with 34).
- The next interval is found by solving the curve for t at the user's **desired retention** r, so r = 0.9 gives an interval equal to S.
- Parameters are fit to the user's own review history.
- **Origin:** the SSP-MMC README describes the Ye, Su & Cao (2022, KDD) scheduler as used in MaiMemo, a language-learning app. I did not open the paper; a search snippet attributed a 12.6% improvement and 220 million logs to it, which is **unverified**.
- **Benchmark (opened, but run by the FSRS project, so not independent):** the SRS benchmark evaluates algorithms on about 10,000 Anki users' review histories using time-ordered train/test splits and three metrics (log loss, RMSE by bins, AUC). In the main table without same-day reviews, FSRS-6 had log loss 0.346 versus 0.469 for Duolingo's HLR and 0.3945 for a constant-average baseline (lower is better); newer FSRS versions and neural models scored better still. These measure prediction of recall at review time, **not** exam outcomes or learning gains. I did not find SM-2 rows in the table section I read, so a "FSRS beats SM-2" claim is **unverified here**.
- Spacing algorithms are validated on flashcard recall prediction; none of the opened sources show they improve MCAT scores.

## Boundary conditions and limits
- The optimal gap depends on *when you need the memory*. The ridgeline numbers come from fact learning in lab and web studies, not from MCAT-style reasoning.
- The exam is on 2027-02-12. Any gap proposed for items studied about 10 weeks before the exam (about 5-10% to 20-40% of the delay, i.e. roughly 4-28 days by interpolation) is an **extrapolation** between the two published anchor points (1 week and 1 year), not a measured optimum.
- Spacing feels worse than massing. Short-term performance during spaced practice is lower.
- FSRS fits memory for discrete items. It does not by itself schedule reasoning skills or passage strategy.

## Evidence strength
Spacing: strong (large meta-analysis plus replicated ridgeline plus review rating). FSRS as a specific algorithm: engineering evidence only in what I opened; independent peer-reviewed validation not verified here.

## How MCAT Ascend should use this
1. **Anki is the scheduler of record for Anki cards.** The app must never modify Anki intervals or scheduling. Any FSRS-style logic should read Anki state, or apply only to the app's own non-Anki items (concept retrieval prompts, error-log items).
2. **Schedule backwards from 2027-02-12.** For app-owned items, the queue should cap intervals so a final review lands inside the last weeks before the exam; intervals longer than the time left to the exam should never be issued. Test: no item has a due date after exam day without an explicit review before it.
3. **Label the interval policy as extrapolated.** If the app uses gap-as-fraction-of-delay heuristics, the code comment and the UI help text should say they interpolate Cepeda 2008 and are not exam-specific.
4. **Expose desired retention as one setting** with a default near 0.9 and a visible workload estimate derived from stored reviews (no invented numbers).
5. **Do not show same-day "retention %" as progress.** Retention displays must come from logged delayed reviews.
6. **Do not present FSRS as built** until it is. The UI should say "Not built" for any FSRS feature that is not implemented.
7. **Interleave dates, not only topics:** weekly cumulative review sessions should resurface old topics, with a record of when each was last retrieved.
