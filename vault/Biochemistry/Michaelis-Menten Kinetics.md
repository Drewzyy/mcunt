---
id: c-michaelis-menten-kinetics
concept: michaelis-menten-kinetics
title: Michaelis-Menten Kinetics
subject: biochem
topic: 1A
aamc: [1A]
knowledge_type: concept
verification: verified
provenance: tutor-generated
sources: ["Berg, Tymoczko, Stryer, Biochemistry (enzyme kinetics chapter)", "AAMC MCAT content outline, category 1A"]
related: ["[[Enzyme Inhibition]]", "[[Allosteric and Cooperative Regulation]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Full pass; equations and intercepts correct; no errors"
---
# Michaelis-Menten Kinetics

## ELI5
An enzyme is a worker on an assembly line. Give it more parts (substrate) and it works faster, until it is working as fast as it physically can. More parts after that do nothing.

## What is actually happening
Enzyme (E) binds substrate (S) to form ES, which either falls apart or converts to product (P). At high [S], nearly every enzyme is occupied, so the rate plateaus at Vmax.

## MCAT-level detail
- v0 = Vmax[S] / (Km + [S])
- Km is the [S] at which v0 = ½Vmax. Lower Km generally means higher apparent affinity (strictly, Km = (k-1 + kcat)/k1, so it equals the dissociation constant only when kcat ≪ k-1).
- Vmax = kcat[E]total. Doubling enzyme doubles Vmax but does not change Km.
- kcat (turnover number): substrate molecules converted per enzyme per second at saturation.
- kcat/Km: catalytic efficiency; upper limit set by diffusion (~10^8 to 10^9 M⁻¹s⁻¹).
- Lineweaver-Burk (double reciprocal): 1/v0 = (Km/Vmax)(1/[S]) + 1/Vmax. y-intercept = 1/Vmax, x-intercept = −1/Km, slope = Km/Vmax.
- Assumptions: steady state for ES, initial rates (negligible product, no reverse reaction), [S] ≫ [E].
- Cooperative enzymes (e.g. multi-subunit allosteric enzymes) give sigmoidal, not hyperbolic, curves and do not follow this equation.

## How passages test it
Tables of v0 vs [S] with and without a compound; you decide whether Km or Vmax changed. Reading intercepts off a Lineweaver-Burk plot. Comparing kcat/Km of mutants.

## Traps and misconceptions
- "Higher Km = higher affinity." Backwards.
- Reading the x-intercept as +1/Km instead of −1/Km.
- Thinking more enzyme changes Km.
- Applying hyperbolic logic to a sigmoidal (cooperative) curve.

## Memory hook
Km is the half-speed mark. Low Km means the enzyme hits half-speed with only a little substrate, so it grabs substrate easily. "Low Km, Loves its substrate."

## Connections
[[Enzyme Inhibition]] · [[Allosteric and Cooperative Regulation]] · [[Reaction Kinetics and Rate Laws]]
