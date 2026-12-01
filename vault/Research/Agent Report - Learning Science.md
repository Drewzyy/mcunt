---
id: r-agent-report-learning-science
title: Agent Report - Learning Science
knowledge_type: research
verification: drafted
provenance: third-party-teaching
sources:
  - "See the sources lists of the ten notes. All are abstracts opened via the PubMed tool (with DOI), plus two GitHub pages from the Open Spaced Repetition project."
last_reviewed: 2026-12-01
---
# Agent Report - Learning Science

## Notes written (10)
Retrieval Practice and the Testing Effect; Spacing and Spaced Repetition (incl. FSRS); Interleaving and Desirable Difficulties; Worked Examples, Cognitive Load, and Self-Explanation; Socratic Tutoring and Intelligent Tutoring Systems; Feedback, Error Correction, and Metacognitive Calibration; Learning Styles Myth and What Actually Personalizes Learning; Motivation, Habits, and Implementation Intentions; Sleep, Stress, and Test Performance; Mnemonics and Elaborative Encoding.

Already existed: none of these ten (the folder held only AGENT_BRIEF.md and another agent's report).

## Important limitation
Every source cited was opened as a PubMed **abstract** (via the PubMed tool) or as a GitHub page. **No full texts were read.** Claims are limited to what abstracts state. The Socratic/ITS note is the weakest. Notes use the research-note frontmatter from the assignment, not the concept-note template in AGENT_BRIEF.md.

## Top 10 design rules, ranked by evidence strength
1. **Make retrieval the default study act** (ask before showing; recall over recognition). Strong: Roediger & Karpicke 2006; Karpicke & Roediger 2008; Rowland 2014 meta-analysis; Dunlosky 2013 "high utility".
2. **Never retire an item after one correct answer; judge mastery by delayed performance, not same-session accuracy.** Strong: Karpicke & Roediger 2008; restudy won only at 5 minutes in Roediger & Karpicke 2006.
3. **Space reviews, with intervals tied to the time left before the exam (2027-02-12).** Strong: Cepeda 2006 (317 experiments) and 2008. The gap fractions between the 1-week and 1-year anchors are an extrapolation. Never alter Anki scheduling.
4. **Always give feedback after multiple-choice practice, with the reason for the answer and why the lure fails.** Strong-moderate: Butler & Roediger 2008.
5. **Capture confidence before the reveal and re-test high-confidence errors after about a week.** Moderate: hypercorrection (Carpenter 2018) with return of high-confidence errors at one week (Butler, Fazio & Marsh 2011).
6. **No learning-style diagnosis; personalize on prior knowledge and measured performance.** Strong against meshing (Pashler 2008); expertise reversal moderate.
7. **Interleave only confusable categories (not vocabulary), after a short blocked introduction.** Moderate: Brunmair & Richter 2019 (g = 0.42 overall, words g = -0.39).
8. **Worked example, then faded steps, then independent problems for novices; prompt self-explanation.** Moderate: cognitive load reviews, Dunlosky 2013 "moderate".
9. **No shame or contingent tangible rewards; use informational feedback, optional if-then plans, small minimum sessions.** Moderate: Deci et al. 1999 (rewards d = -0.28 to -0.40); MCII g = 0.34 with bias caveat.
10. **Tutor asks first, uses a capped hint ladder, and always ends with the answer and reason; test it before claiming it works.** Weak-moderate: Kornell 2009; Belland 2017 (within-subject); the main ITS literature was not opened.

Honorable mentions: protect sleep and offer an optional pre-test worry-writing task (moderate, Ramirez & Beilock 2011); treat mnemonics as limited-evidence add-ons for arbitrary lists.

## Claims I was unsure of or could not verify
- Rowland (2014) pooled effect size: the abstract gives none; a d of about 0.50 seen in a search snippet from a secondary source is unverified and not used as fact.
- Ye, Su & Cao (2022) 12.6% improvement and 220 million logs: from a search snippet only.
- FSRS vs SM-2 superiority: not verified. The opened benchmark is run by the FSRS project and measures recall prediction, not exam learning.
- No effect sizes for worked examples, self-explanation, feedback (Hattie & Timperley), implementation intentions (Gollwitzer), tutoring (VanLehn, Bloom) because those works were not opened.
- Picmonic pilot: conflicts of interest not checked; rated weak.
- Expressive-writing duration and effect size not stated in the abstracts and not asserted.
- The interval guidance in the spacing note is interpolated between the 1-week and 1-year anchors of Cepeda 2008.

## Gaps to research next
Full texts of Rowland 2014, Dunlosky 2013, Hattie & Timperley 2007, VanLehn 2011, Graesser (AutoTutor), Sweller 1988, Chi (self-explanation), Gollwitzer 1999, Deci & Ryan SDT, Wozniak/SuperMemo, the FSRS KDD paper; evidence on LLM tutors; MCAT-specific outcome studies; sleep restriction in adults before exams; Bjork & Bjork desirable difficulties; Rohrer classroom RCTs; method-of-loci and keyword meta-analyses.

## Blocked hosts
From WebFetch: pubmed.ncbi.nlm.nih.gov, doi.org, psychologicalscience.org, cambridge.org, arxiv.org, journals.sagepub.com, en.wikipedia.org, api.crossref.org (not resolvable or 403 via the proxy). Via curl, pubmed.ncbi.nlm.nih.gov returned a cookie challenge, doi.org redirects returned empty or a bot challenge, and crossref returned 403. These hosts need allowlisting for full-text verification.
