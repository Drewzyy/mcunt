---
id: c-statistics-and-data-interpretation
concept: statistics-and-data-interpretation
title: Statistics and Data Interpretation
subject: reasoning
topic: SIRS
aamc: [SIRS]
knowledge_type: concept
difficulty: 3
verification: verified
provenance: tutor-generated
sources: ["Wikipedia, Medical College Admission Test, https://en.wikipedia.org/wiki/Medical_College_Admission_Test (fetched 2026-12-01; secondary source citing AAMC; confirms section counts/times, 500-600 word CARS passages, SIRS skill names)", "https://en.wikipedia.org/wiki/Error_bar"]
related: ["[[Hypothesis testing and significance]]", "[[Experimental design and variables]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Fixed wrong SEM-overlap rule of thumb and SD (11.2 -> 11.7) inconsistent with the listed data."
---
## ELI5
Statistics is a way to summarize a pile of numbers and to judge whether a pattern is real or just luck. Graphs and tables are how the numbers are shown.

## What is actually happening
Data-based and statistical reasoning means reading tables and graphs, computing simple summaries, and judging whether conclusions follow. The MCAT expects conceptual statistics, with at most simple arithmetic.

## MCAT-level detail
**Center:** mean (sum / n; pulled by outliers), median (middle; resistant), mode (most common). In right-skewed data mean > median; left-skewed mean < median.
**Spread:** range; standard deviation (SD, typical distance from the mean); variance = SD^2. Standard error of the mean SEM = SD / sqrt(n); it shrinks as n grows, SD does not.
**Normal distribution:** symmetric, mean = median = mode. About 68% within 1 SD, 95% within 2 SD (1.96 exactly), 99.7% within 3 SD.
**Correlation:** Pearson r from -1 to +1; sign gives direction, magnitude gives strength; r^2 is the fraction of variance explained. r near 0 means no linear relationship (a curved one may still exist). Correlation does not prove causation: reverse causation and confounding are alternatives.
**Error bars:** may show SD, SEM, or 95% confidence interval; check the legend. Overlap alone does not decide significance. For two independent groups (n of about 10 or more), rough rules (Cumming, Fidler and Vaux 2007, cited by Wikipedia's Error bar article): non-overlapping 95% CIs indicate p < 0.05, and 95% CIs may overlap by up to about half an arm and still give p ≈ 0.05; for SEM bars, overlap generally means p > 0.05, and non-overlap does NOT by itself establish significance (a gap of about one SEM arm is needed for p ≈ 0.05). These rules do not apply to repeated measures on the same subjects.
**Graph reading:** identify axes, units, scale (log vs linear), trends, outliers, and what is compared. Tables: read rows vs columns carefully; compute relative change as (new - old)/old.

Worked example. Test scores 70, 75, 75, 80, 100. Mean = 80, median = 75, mode = 75. Outlier 100 pulls the mean up. Sample SD = sqrt(550/4) = about 11.7 (squared deviations 100, 25, 25, 0, 400 sum to 550), so with n = 5, SEM = 11.7/sqrt(5) = about 5.2.

## How passages test it
- "Treatment A mean 12 (SD 2), B mean 13 (SD 8). Which has more consistent results?" A (smaller SD).
- Scatter plot with r = -0.8: strong negative association; can you say X causes the decrease? No.
- A figure with a log axis: equal spacing means equal fold-change, not equal difference.
- Axis truncation exaggerating differences.

## Traps and misconceptions
- Confusing SD with SEM.
- Reading r = 0 as "no relationship."
- Assuming a bigger effect means it is statistically significant (depends on variability and n).
- Averaging percentages of groups with different sizes.
- Concluding from a trend beyond the measured range (extrapolation).

## Memory hook
**Mean is a seesaw balance point, median is the middle kid in line.** One giant joins the line and the seesaw tips, but the middle kid barely moves.

## Retrieval check
> [!question]- Retrieval check
> 1. Q: Which is more affected by outliers, mean or median? **A:** Mean.
> 2. Q: What happens to SEM when n quadruples? **A:** It halves (SEM = SD/sqrt(n)).
> 3. Q: r = 0.9 between ice cream sales and drowning; what is a likely explanation? **A:** A confound (hot weather), not causation.

## Connections
[[Hypothesis testing and significance]], [[Experimental design and variables]], [[Research ethics]], [[Argument Structure and Support]]
