---
id: c-sensory-processing-and-thresholds
concept: sensory-processing-and-thresholds
title: Sensory Processing and Thresholds
subject: psych
topic: 6A
aamc: [6A]
knowledge_type: concept
difficulty: 3
verification: drafted
provenance: tutor-generated
sources: ["https://openstax.org/books/psychology-2e/pages/5-1-sensation-versus-perception (OpenStax Psychology 2e 5.1; thresholds, Weber's law, SDT, adaptation, subliminal)"]
related: ["[[Vision]]", "[[Hearing and Other Senses]]", "[[Attention]]", "[[Stress]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "No factual errors found on review; named studies and definitions consistent with standard textbook content, but not every claim was checked against an opened source, so left drafted."
---
# Sensory Processing and Thresholds

## ELI5
Your senses are like a security guard who only reacts when a signal is strong enough to notice, and who also has to decide, when it is faint, whether it was real or just noise. How well you notice a change also depends on how strong the thing already was: you notice one extra candle in a dark room but not in a stadium.

## What is actually happening
**Sensation** is detection of stimulus energy by receptors and its **transduction** into neural signals. **Perception** is the brain's organization and interpretation of that signal. The MCAT flow is: stimulus -> receptor -> transduction -> afferent neurons -> thalamus (except olfaction) -> primary sensory cortex -> association areas.

Psychophysics asks how physical intensity relates to experienced intensity. Two lines of work matter: classical thresholds (Weber, Fechner, Stevens) and signal detection theory (SDT), which says detection depends on both sensitivity and the observer's decision criterion.

## MCAT-level detail
| Term | Precise meaning |
|---|---|
| Absolute threshold | Minimum stimulus intensity detected 50% of the time |
| Difference threshold / just noticeable difference (JND) | Minimum change in intensity detected 50% of the time |
| Weber's law | JND is a constant proportion of baseline intensity: dI / I = k (k is the Weber fraction, different for each modality, e.g. smaller for vision brightness than for taste) |
| Fechner's law | Sensation magnitude grows with the logarithm of intensity: S = k log I (built by summing JNDs) |
| Stevens' power law | S = k I^a; exponent a < 1 compresses (brightness), a > 1 expands (electric shock) |
| Sensory adaptation | Decreased receptor responsiveness to a constant stimulus (smell of a room fades) |
| Habituation | Decreased behavioral/neural response to a repeated harmless stimulus (central, learned) |
| Subliminal stimulus | Below absolute threshold; can prime weakly but does not control complex behavior |
| Bottom-up processing | Data-driven, begins at receptors |
| Top-down processing | Concept/expectation-driven (reading a smudged word using context) |
| Sensory receptor types | Photoreceptors, mechanoreceptors, chemoreceptors, thermoreceptors, nociceptors |

**Signal detection theory.** Each trial has signal present or absent, and the observer says "yes" or "no":

| | Says yes | Says no |
|---|---|---|
| Signal present | Hit | Miss |
| Signal absent | False alarm | Correct rejection |

- **Sensitivity (d')** reflects how separable signal-plus-noise is from noise alone; it depends on stimulus strength and the sensory system, not on motivation.
- **Response criterion (bias, beta)** reflects willingness to say yes. A liberal criterion raises hits and false alarms together; a conservative criterion lowers both. Payoffs, expectations, and fatigue move the criterion, not d'.
- An ROC curve plots hit rate against false-alarm rate across criteria; area under the curve measures sensitivity.

Other points: Weber's law fails near threshold and at extremes of intensity. Adaptation is receptor-level; the visual system also prevents total fading with microsaccades. The thalamus relays all senses except smell. Gestalt principles (proximity, similarity, closure, continuity, figure-ground) are top-level organizational rules of perception.

## How passages test it
- A table gives the smallest detectable weight increase for several baseline weights; you must see that the ratio is constant (Weber's law holds) or that it drifts at extremes.
- A radiologist reading scans under two payoff conditions: miss penalty high vs false-alarm penalty high. You must say that the criterion shifts while sensitivity is unchanged.
- An ROC figure with two curves: the curve bowed further toward the upper left shows greater d', not a different bias; points along one curve differ in bias.
- A subliminal-priming experiment where exposure is shorter than the threshold: the reasoning step is that effects are small, short-lived, and fit the definition of perception below threshold.

## Traps and misconceptions
- "Absolute threshold is the intensity at which detection is certain." Wrong: it is the 50% point; perception is probabilistic.
- "Higher hit rate means better sensitivity." Not necessarily; a lax criterion also raises the hit rate. Compare hits with false alarms.
- Adaptation vs habituation: adaptation is peripheral receptor fatigue; habituation is central reduction in attending or responding.
- Weber's law is about the proportion of change needed, not the absolute change. Heavier baseline means larger absolute JND.
- Sensation vs perception: sensation is the raw signal; interpretation (illusions, context) is perception.

## Memory hook
Weber is "Weighing a bag of rice": a pinch is noticed in a small bag but you need a scoop for a big sack, so the needed change scales with the baseline. For SDT, picture a nervous lifeguard: shouting "shark!" at every ripple gets all the real sharks (hits) but plenty of false alarms; that is bias, not better eyesight.

## Retrieval check
> [!question]- Retrieval check
> 1. A person detects a 100 g weight increase on a 5 kg baseline 50% of the time. By Weber's law, what increase is the JND on a 10 kg baseline? **A:** 200 g (k = 100/5000 = 0.02; 0.02 x 10000 g).
> 2. Offering a reward for every correct detection but no penalty for false alarms changes which SDT parameter? **A:** The response criterion (becomes more liberal); d' stays the same.
> 3. Which is the central, not receptor-level, decrease in response to a repeated unimportant stimulus? **A:** Habituation (adaptation is receptor-level).

## Connections
[[Vision]] · [[Hearing and Other Senses]] · [[Attention]] · [[Biological bases of behavior]] · [[Consciousness and sleep]]
