---
id: c-reaction-kinetics-and-rate-laws
concept: reaction-kinetics-and-rate-laws
title: Reaction Kinetics and Rate Laws
subject: genchem
topic: 5E
aamc: [5E]
knowledge_type: concept
difficulty: 4
verification: verified
provenance: tutor-generated
sources: ["OpenStax Chemistry 2e, 12.3 Rate laws, https://openstax.org/books/chemistry-2e/pages/12-3-rate-laws", "OpenStax Chemistry 2e, 12.5 Collision theory, https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory"]
related: ["[[Chemical equilibrium and Le Chatelier]]", "[[Thermodynamics: enthalpy, entropy, Gibbs free energy]]", "[[Nuclear decay and half-life]]", "[[Nucleophiles, electrophiles, and leaving groups]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Checked all numbers/rules; no errors found."
---
# Reaction Kinetics and Rate Laws

## ELI5
Kinetics is about how fast a reaction runs. To react, molecules must collide, hit each other the right way, and have enough energy to climb a hill (the activation energy). More collisions, more energy, or a lower hill all mean a faster reaction.

## What is actually happening
Reactants travel along a path through a high-energy **transition state** at the top of the activation barrier. Rate depends on concentration (collision frequency), temperature (fraction of molecules above Ea), and orientation. The rate law is **experimental**: it is found from data, not from the balanced equation, unless the step is elementary.

## MCAT-level detail
**Rate law:** rate = k [A]^m [B]^n. Orders m, n are found from initial-rate experiments: if doubling [A] doubles the rate, m = 1; quadruples it, m = 2; no change, m = 0. Overall order = m + n. Units of k depend on the order: zero M/s; first 1/s; second 1/(M s).

| Order | Integrated law | Linear plot | Half-life |
|---|---|---|---|
| 0 | [A] = [A]0 - kt | [A] vs t (slope -k) | [A]0 / 2k (shortens as [A] falls) |
| 1 | ln[A] = ln[A]0 - kt | ln[A] vs t (slope -k) | 0.693 / k (constant) |
| 2 | 1/[A] = 1/[A]0 + kt | 1/[A] vs t (slope +k) | 1 / (k [A]0) (lengthens) |

First-order examples: radioactive decay, many drug eliminations, unimolecular steps. Zero-order: enzyme saturated with substrate (Vmax), ethanol metabolism at high doses.

**Mechanisms:** a multi-step reaction has elementary steps; each has molecularity (unimolecular, bimolecular; termolecular is rare) and its rate law follows its stoichiometry. The **rate-determining (slowest) step** controls the observed rate law. Intermediates (made then consumed) do not appear in the overall equation; catalysts are consumed then regenerated. If the slow step contains an intermediate, replace it using a fast pre-equilibrium.

**Collision theory and Arrhenius:** k = A e^(-Ea/RT) (A is the frequency/orientation factor). Linearized: ln k = ln A - Ea/(RT); plot ln k vs 1/T with slope -Ea/R (R = 8.314 J/mol K). Two-point form: ln(k2/k1) = (Ea/R)(1/T1 - 1/T2). Rule of thumb: rates about double per 10 C rise near room temperature for typical Ea.

**Catalysts:** lower Ea by providing a different path, are not consumed, do not change delta H, delta G, or K. They speed forward and reverse equally. Enzymes are biological catalysts with extreme specificity. **Energy diagrams:** show reactants, products, transition state (highest point, unstable, cannot be isolated), intermediates (local minima, may be detected), Ea (forward) and delta H (difference). Endergonic profile has products higher than reactants. Hammond postulate: transition state resembles the species nearest it in energy.

**Factors affecting rate:** concentration, temperature, surface area (for solids), catalyst, solvent, pressure for gases. Temperature changes k; concentration does not.

**Thermodynamic vs kinetic control:** at low T the faster-forming product (lower Ea) predominates; at high T the more stable product predominates when the reaction is reversible.

## How passages test it
- Initial-rate table: determine orders and k (with units), then predict the rate under new conditions.
- Concentration vs time plots: choose the order by which linearization gives a straight line.
- Arrhenius plot (ln k vs 1/T): slope gives Ea; compare catalyzed and uncatalyzed runs.
- Energy diagram with multiple humps: identify the rate-determining step (highest-barrier step), intermediates, and effect of a catalyst.
- Enzyme kinetics as a bridge (Michaelis-Menten: first order at low [S], zero order at saturation).

## Traps and misconceptions
- Reading orders from the balanced equation coefficients (true only for elementary steps).
- "A catalyst makes a reaction more spontaneous" or "shifts equilibrium": no.
- Confusing the transition state with an intermediate.
- Thinking half-life is constant for all orders: only for first order.
- Using Celsius in Arrhenius.
- Assuming that doubling temperature doubles the rate.
- Zero order does not mean the rate is zero; it means the rate is independent of [A].

## Memory hook
"**Slow step is the slow toll booth**: the whole highway moves at its speed." Arrhenius: "**Hotter, Higher k; bigger hill, smaller k**."

> [!question]- Retrieval check
> 1. Doubling [A] quadruples the rate. What is the order in A? **A:** Second order.
> 2. What does the slope of ln k vs 1/T equal? **A:** -Ea / R.
> 3. Does a catalyst alter K? **A:** No; it lowers Ea for both directions.

## Connections
[[Chemical equilibrium and Le Chatelier]] · [[Thermodynamics: enthalpy, entropy, Gibbs free energy]] · [[Nuclear decay and half-life]] · [[Nucleophiles, electrophiles, and leaving groups]]
