---
id: c-chemical-equilibrium-and-le-chatelier
concept: chemical-equilibrium-and-le-chatelier
title: Chemical Equilibrium and Le Chatelier
subject: genchem
topic: 5E
aamc: [5E]
knowledge_type: concept
difficulty: 3
verification: verified
provenance: tutor-generated
sources: ["OpenStax Chemistry 2e, 13.3 Shifting equilibria: Le Chatelier's principle (catalyst does not change K), https://openstax.org/books/chemistry-2e/pages/13-3-shifting-equilibria-le-chateliers-principle"]
related: ["[[Thermodynamics: enthalpy, entropy, Gibbs free energy]]", "[[Reaction kinetics and rate laws]]", "[[Solubility and Ksp]]", "[[Acid-base equilibria and pH]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Checked all numbers/rules; no errors found."
---
# Chemical Equilibrium and Le Chatelier

## ELI5
Imagine two escalators, one up and one down, both running at the same speed so the crowd on each floor stays the same. That is equilibrium: things keep moving but nothing changes overall. If you push on the system, it nudges itself to undo your push.

## What is actually happening
A reversible reaction reaches equilibrium when forward and reverse **rates** are equal (not when concentrations are equal). Concentrations then stay constant. For aA + bB <=> cC + dD:

**K = [C]^c [D]^d / ([A]^a [B]^b)** (concentrations in M for Kc; partial pressures in atm for Kp).

## MCAT-level detail
- Pure solids and pure liquids (including solvent water) are omitted from K. Gases and aqueous species are included.
- K > 1: products favored; K < 1: reactants favored. K depends **only on temperature** (and the reaction as written).
- **Manipulating K:** reverse reaction -> 1/K; multiply coefficients by n -> K^n; add reactions -> multiply K's.
- **Kp = Kc (RT)^(delta n)**, where delta n = moles gas products - moles gas reactants.
- **Reaction quotient Q:** same expression with current concentrations. Q < K: proceeds forward; Q > K: proceeds in reverse; Q = K: at equilibrium.
- **ICE tables:** Initial, Change, Equilibrium. Use the small-x approximation if K is small relative to concentration (x < 5 percent).
- delta G° = -RT ln K, linking to thermodynamics. Also delta G = RT ln(Q/K).

**Le Chatelier's principle** (a system at equilibrium that is disturbed shifts to partially counteract the disturbance):

| Change | Result |
|---|---|
| Add reactant (or remove product) | shift right |
| Add product (or remove reactant) | shift left |
| Increase pressure / decrease volume (gases) | shift toward fewer gas moles |
| Add inert gas at constant volume | no shift (partial pressures unchanged) |
| Raise temperature | shift toward the endothermic direction (treat heat as a reactant in endothermic reactions, product in exothermic); **K changes** |
| Add catalyst | no shift; K unchanged; equilibrium is reached faster |

- Only **temperature** changes K. Concentration, pressure, and volume changes shift position (Q) but K is constant.
- Examples: Haber process N2 + 3 H2 <=> 2 NH3 (exothermic): high pressure helps yield, low temperature helps yield but is slow, so compromise with a catalyst at moderate T. Hemoglobin: Hb + O2 <=> HbO2; high O2 (lungs) pushes right; lower pH or higher CO2 (tissues) pushes left (Bohr effect).
- Bicarbonate buffer: exhaling CO2 removes product from the carbonic acid equilibrium and raises pH.
- Equilibria in solution: Ksp, Ka, Kf (complex formation), Kw are special cases.
- Coupling: product removal by a second step (a pull reaction) is how metabolism keeps unfavorable steps going.

## How passages test it
- A concentration vs time graph where the student identifies when equilibrium is reached and a later perturbation (a step jump of one species) and the resulting relaxation.
- Calculate K or Q from a data table, decide the direction of shift.
- Effect of temperature, using the sign of delta H.
- Physiology/biochem (Bohr effect, bicarbonate) framed as Le Chatelier shifts.

## Traps and misconceptions
- "At equilibrium, concentrations are equal." They are constant, not equal.
- A catalyst does not change K or the position.
- Adding an inert gas at constant volume does not shift the reaction.
- Using pressure arguments when moles of gas are equal on both sides: no shift.
- Including solids/liquids in K.
- "Le Chatelier tells you K changes when concentration is added": K only changes with T.
- A large K does not mean fast.

## Memory hook
"**Stress it, it de-stresses**: add and it eats; remove and it makes." Temperature: "heat is a ingredient in endothermic reactions, a leftover in exothermic ones."

> [!question]- Retrieval check
> 1. Q is smaller than K; which direction? **A:** Forward (toward products).
> 2. Does a catalyst change K? **A:** No; it speeds both directions equally.
> 3. 2 SO2 + O2 <=> 2 SO3; what does increased pressure do? **A:** Shifts right (3 moles gas to 2).

## Connections
[[Thermodynamics: enthalpy, entropy, Gibbs free energy]] · [[Reaction kinetics and rate laws]] · [[Solubility and Ksp]] · [[Acid-base equilibria and pH]] · [[Buffers and Henderson-Hasselbalch]]
