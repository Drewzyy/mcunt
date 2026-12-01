---
id: r-socratic-tutoring-its
title: Socratic Tutoring and Intelligent Tutoring Systems
knowledge_type: research
verification: drafted
provenance: third-party-teaching
sources:
  - "Belland, Walker, Kim (2017), A Bayesian Network Meta-Analysis to Synthesize the Influence of Contexts of Scaffolding Use on Cognitive Outcomes in STEM Education, Rev Educ Res 87(6):1042-81. https://doi.org/10.3102/0034654317723009 (abstract opened via PubMed PMID 29200508)"
  - "Kornell, Hays, Bjork (2009), Unsuccessful retrieval attempts enhance subsequent learning. https://doi.org/10.1037/a0015729 (abstract opened via PubMed PMID 19586265)"
  - "Metcalfe (2017), Learning from Errors, Annu Rev Psychol 68:465-89. https://doi.org/10.1146/annurev-psych-010416-044022 (abstract opened via PubMed PMID 27648988)"
  - "Young et al. (2014), CLT AMEE Guide 86. https://doi.org/10.3109/0142159X.2014.889290 (abstract opened via PubMed PMID 24593808)"
last_reviewed: 2026-12-01
---
# Socratic Tutoring and Intelligent Tutoring Systems

**Honest status:** this is the thinnest note in the group. The classic sources on the topic (VanLehn 2011 on human tutoring vs ITS; Graesser's AutoTutor work; Bloom's tutoring benchmark; Hattie's synthesis) could not be opened in this session, so I report no effect sizes from them. Claims below are limited to what the opened abstracts support.

## What the opened research shows
- **Scaffolding in computer-based STEM instruction:** a Bayesian network meta-analysis of 56 within-subject (pre-post) studies found scaffolding has a consistently strong effect across student populations, STEM disciplines and assessment levels, with exceptions for some instructional models and secondary education. One reported subgroup effect (ḡ = 3.13 for students with learning disabilities) is from within-subject designs and should not be compared with between-group effect sizes. (Belland et al. 2017.)
- **Attempt before answer:** unsuccessful retrieval attempts followed by the answer beat simply reading question and answer together (Kornell et al. 2009). This supports tutoring that asks first.
- **Errors with analysis:** errorful learning followed by corrective feedback, including analysis of the reasoning behind the mistake, is beneficial (Metcalfe 2017).
- **Guidance should fade with expertise** (Young et al. 2014).

## Boundary conditions and limits
- Within-subject pre-post meta-analyses overstate effects relative to controlled comparisons.
- A protocol article I opened (Fontaine et al. 2017) describes a planned review of adaptive e-learning for health professions but reports **no results**, so it supports nothing about effectiveness.
- No opened source tests an LLM-based Socratic tutor. Treat "Socratic LLM tutor works" as a hypothesis for this app to test, not an established fact.
- Over-withholding is a risk: refusing all help can produce frustration and unproductive failure. The opened sources do not quantify when to switch.

## Evidence strength
Weak to moderate for the specific claims I could verify; the larger ITS literature was not verified.

## How MCAT Ascend should use this (design hypotheses with tests)
1. **Ask before telling.** The tutor should elicit the student's attempt or reasoning first. Test: in logs, the first tutor turn on a missed question is a question, not an explanation.
2. **Graduated hints with a cap.** Hint ladder: probing question, then a narrower question, then a partial step, then the full explanation. After two unproductive turns on the same step the tutor should give the next hint level; after the ladder is exhausted it should explain. Test: the ladder state is stored per step.
3. **Always end a stuck episode with the answer and the reason.** Withholding must be time-boxed; the student should never leave without the correct reasoning.
4. **Analyse the error, not the person.** Ask what the student was thinking when they chose their answer, then name the specific misconception.
5. **Fade help with competence.** Stored accuracy on a topic should lower hint level over time.
6. **Evaluate it.** The app should compare delayed performance for topics tutored with hints versus direct explanation from stored records before claiming the Socratic mode helps. Until then the UI should not advertise it as proven.
