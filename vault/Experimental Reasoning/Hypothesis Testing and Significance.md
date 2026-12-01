---
id: c-hypothesis-testing-and-significance
concept: hypothesis-testing-and-significance
title: Hypothesis Testing and Significance
subject: reasoning
topic: SIRS
aamc: [SIRS]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["Wikipedia, Medical College Admission Test, https://en.wikipedia.org/wiki/Medical_College_Admission_Test (fetched 2026-12-01; secondary source citing AAMC; confirms section counts/times, 500-600 word CARS passages, SIRS skill names)", "Standard introductory inferential statistics (p-values, type I/II error, power); ASA Statement on p-values (Wasserstein & Lazar, 2016, not opened)"]
related: ["[[Statistics and data interpretation]]", "[[Experimental design and variables]]"]
last_reviewed: 2026-12-01
---
## ELI5
You assume nothing special is going on, then ask how surprising your data would be if that were true. If it would be very surprising, you doubt the "nothing special" idea.

## What is actually happening
Null hypothesis (H0): no effect or difference. Alternative (H1): there is one. A test statistic compares observed data to what H0 predicts; the **p-value** is the probability of data at least as extreme as observed, assuming H0 is true. If p < alpha (commonly 0.05), reject H0 and call the result statistically significant.

## MCAT-level detail
- **Type I error** (false positive): rejecting a true H0; probability = alpha.
- **Type II error** (false negative): failing to reject a false H0; probability = beta.
- **Power** = 1 - beta; increased by larger n, larger true effect, lower variability, higher alpha.
- p-value is NOT the probability that H0 is true, nor the probability the result is due to chance in a casual sense, nor effect size.
- **Statistical vs clinical significance:** huge samples can make trivial effects significant.
- **Confidence interval:** a 95% CI that excludes the null value (0 for a difference, 1 for a ratio) corresponds to p < 0.05 for the matching test.
- **Multiple comparisons** inflate type I error (Bonferroni: alpha/number of tests).
- **Tests (conceptual):** t-test compares two means; ANOVA three or more; chi-square compares categorical counts; correlation/regression tests association.
- "Fail to reject" is not "accept" H0.

Worked example: alpha = 0.05, ten independent tests of true nulls; chance of at least one false positive = 1 - 0.95^10 = about 0.40.

## How passages test it
- Table with p = 0.03 for drug vs placebo: significant at 0.05 but not at 0.01.
- Original: a study of 50,000 people finds a 0.1 mmHg BP drop, p < 0.001. Question: clinically meaningful? Probably not; large n yields significance.
- A small pilot, p = 0.08: a type II error possibility; underpowered.
- Which change lowers type II error? Increase sample size.

## Traps and misconceptions
- p = 0.05 does not mean a 95% chance the hypothesis is true.
- Non-significant does not mean no effect.
- Lowering alpha reduces type I but raises type II (for fixed n).
- Significant correlation does not imply causation.
- Confusing alpha, p, and beta.

## Memory hook
**Type I = "I see a wolf" when none (false alarm); Type II = wolf there, "I missed it."** (The boy who cried wolf.)

## Retrieval check
> [!question]- Retrieval check
> 1. Q: Define p-value. **A:** Probability of data at least this extreme if H0 is true.
> 2. Q: How to increase power? **A:** Larger n, bigger effect, less variance, higher alpha.
> 3. Q: What is type II error? **A:** Failing to reject a false null (false negative), probability beta.

## Connections
[[Statistics and data interpretation]], [[Experimental design and variables]], [[Research ethics]], [[Effect of New Information on Arguments]]
