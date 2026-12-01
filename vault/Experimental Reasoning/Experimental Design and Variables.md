---
id: c-experimental-design-and-variables
concept: experimental-design-and-variables
title: Experimental Design and Variables
subject: reasoning
topic: SIRS
aamc: [SIRS]
knowledge_type: concept
difficulty: 3
verification: verified
provenance: tutor-generated
sources: ["Wikipedia, Medical College Admission Test, https://en.wikipedia.org/wiki/Medical_College_Admission_Test (fetched 2026-12-01; secondary source citing AAMC; confirms section counts/times, 500-600 word CARS passages, SIRS skill names)", "Wikipedia, Belmont Report, https://en.wikipedia.org/wiki/Belmont_Report (fetched 2026-12-01; secondary)", "https://en.wikipedia.org/wiki/Odds_ratio", "https://en.wikipedia.org/wiki/Positive_and_negative_predictive_values"]
related: ["[[Statistics and data interpretation]]", "[[Hypothesis testing and significance]]", "[[Research ethics]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Recomputed RR (3.0), OR (3.86), sens/spec; added PPV/NPV to worked example; checked OR/RR and PPV-prevalence on Wikipedia."
---
## ELI5
A good experiment changes one thing on purpose, measures what happens, and keeps everything else the same, so you can say the change caused the result.

## What is actually happening
AAMC's four scientific inquiry and reasoning skills are: Knowledge of Scientific Concepts and Principles; Scientific Reasoning and Problem Solving; Reasoning about the Design and Execution of Research; and Data-based and Statistical Reasoning (names confirmed via Wikipedia's summary; AAMC's own page blocked automated fetching). This note covers the third. Causal claims require manipulation, comparison, and control of alternatives.

## MCAT-level detail
**Variables**
- Independent variable (IV): what the experimenter manipulates.
- Dependent variable (DV): what is measured.
- Controlled (constant) variables: held equal across groups.
- Confounding variable: related to both IV and DV, offering a rival explanation.

**Controls**
- Negative control: no effect expected (confirms no background signal).
- Positive control: known effect (confirms assay works).
- Vehicle/placebo control: isolates the treatment from delivery or expectation.
- Within-subject vs between-subject designs; randomization; replication; sample size.

**Validity**
- Internal: did the IV cause the DV (threatened by confounds, selection bias, attrition)?
- External: do results generalize (population, setting)?
- Construct: does the measure capture the concept?
- Reliability (consistency) is distinct from validity (accuracy): a scale 2 kg off is reliable but invalid.

**Blinding:** single-blind (participants unaware), double-blind (participants and assessors), reduces placebo and observer bias. **Randomization** spreads unknown confounders evenly. **Observational designs** (cohort, case-control, cross-sectional) show association; randomized controlled trials give the strongest support for causation.

## Study designs and risk measures (added in follow-up)
| Design | Direction | Measures | Notes |
|---|---|---|---|
| Randomized controlled trial (RCT) | Prospective, assigned exposure | Relative risk (RR), risk difference | Best for causation; randomization balances confounders |
| Cohort | Exposed vs unexposed followed forward (or retrospective) | RR, incidence | Good for rare exposures; slow, attrition |
| Case-control | Start with disease (cases) and non-disease (controls), look back at exposure | Odds ratio (OR) | Good for rare diseases; recall bias; cannot give incidence |
| Cross-sectional | One time point | Prevalence, association | Cannot establish temporal order |

Using a 2x2 table (a = exposed with disease, b = exposed without, c = unexposed with, d = unexposed without):
- RR = [a/(a+b)] / [c/(c+d)]. RR = 1 means no association; >1 more risk; <1 protective.
- OR = (a*d)/(b*c). OR approximates RR when the disease is rare.
- Worked example: a=30, b=70, c=10, d=90. RR = 0.30/0.10 = 3.0; OR = (30*90)/(70*10) = 2700/700 = about 3.86 (OR overstates RR because disease is common here).

Diagnostic test accuracy (2x2 with disease present/absent):
- Sensitivity = TP/(TP+FN): fraction of diseased correctly positive (a good rule-out test when high, "SnNout").
- Specificity = TN/(TN+FP): fraction of healthy correctly negative (rule-in when high, "SpPin").
- Positive predictive value = TP/(TP+FP) depends on prevalence; sensitivity and specificity do not.
- Example: 90 TP, 10 FN, 80 TN, 20 FP: sensitivity = 90/100 = 0.90, specificity = 80/100 = 0.80, PPV = 90/(90+20) = 0.82, NPV = 80/(80+10) = 0.89. If the same test were used where the disease is rarer, PPV would fall even though sensitivity and specificity are unchanged. Lowering a test's cutoff usually raises sensitivity and lowers specificity.

Evidence note: reviewer checked the OR-approximates-RR (rare disease assumption) and PPV-depends-on-prevalence statements against Wikipedia (Odds ratio; Positive and negative predictive values) and recomputed all arithmetic; the rest is standard epidemiology.

## How passages test it
- "Which control would show the assay detects the enzyme?" (positive control).
- Original setup: cells treated with drug dissolved in DMSO; a group receives DMSO only. The DMSO group is the vehicle control; if it also shows reduced growth, the drug effect is confounded by solvent toxicity.
- "Which change would improve internal validity?" Randomize, add a control, blind assessors.
- Identify IV/DV from a figure: IV on x-axis, DV on y-axis (convention, not rule).

## Traps and misconceptions
- A larger sample does not fix confounding; it only reduces random error.
- Reliability does not imply validity.
- A control group is not "the group that did nothing" if a placebo is needed.
- Random selection (generalizability) is different from random assignment (internal validity).
- Correlation in an observational study with adjustment still cannot fully exclude confounding.

## Memory hook
**IV is the knob you turn, DV is the dial you read.** A confound is a sibling secretly turning the knob.

## Retrieval check
> [!question]- Retrieval check
> 1. Q: Purpose of a positive control? **A:** To confirm the assay can detect an effect when one exists.
> 2. Q: Random selection vs random assignment? **A:** Selection supports external validity; assignment supports internal validity.
> 3. Q: Can a measure be reliable but not valid? **A:** Yes, consistent but systematically wrong.

## Connections
[[Statistics and data interpretation]], [[Hypothesis testing and significance]], [[Research ethics]], [[Effect of New Information on Arguments]]
