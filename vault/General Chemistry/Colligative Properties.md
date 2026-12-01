---
id: c-colligative-properties
concept: colligative-properties
title: Colligative Properties
subject: genchem
topic: 5A
aamc: [5A]
knowledge_type: concept
difficulty: 3
verification: verified
provenance: tutor-generated
sources: ["OpenStax Chemistry 2e, 11.4 Colligative properties (Kf water 1.86, Kb 0.512, van 't Hoff i), https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties"]
related: ["[[Solubility and Ksp]]", "[[Intermolecular forces]]", "[[Thermodynamics: enthalpy, entropy, Gibbs free energy]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Checked all numbers/rules; no errors found."
---
# Colligative Properties

## ELI5
When you dissolve salt or sugar in water, the water behaves a little differently: it freezes colder, boils hotter, and is less eager to evaporate. How much it changes depends only on how many dissolved pieces there are, not on what they are.

## What is actually happening
Solute particles dilute the solvent and lower its chemical potential. Fewer solvent molecules are at the surface, so vapor pressure falls. Because the liquid is more stable, you must go to a lower temperature to freeze it and a higher temperature to boil it. In osmosis, solvent flows through a semipermeable membrane toward higher solute concentration, which is the same as lowering solvent chemical potential.

## MCAT-level detail
**The van 't Hoff factor i** counts particles formed per formula unit: glucose 1, NaCl about 2, CaCl2 about 3, Al2(SO4)3 about 5, K3PO4 about 4. Ideal values are used on the MCAT unless told otherwise; real electrolytes show ion pairing, especially at higher concentration and with higher charges, so measured i is lower than ideal.

| Property | Equation | Notes |
|---|---|---|
| Vapor pressure lowering (Raoult) | P = X_solvent P0; delta P = X_solute P0 | nonvolatile solute |
| Boiling point elevation | delta Tb = i Kb m | m = molality (mol solute per kg solvent) |
| Freezing point depression | delta Tf = i Kf m | water Kf = 1.86 C kg/mol; Kb = 0.512 |
| Osmotic pressure | Pi = i M R T | M = molarity; R = 0.0821 L atm / mol K |

- Use **molality** for boiling/freezing (independent of temperature), **molarity** for osmotic pressure.
- Example: 0.50 m NaCl in water, delta Tf = 2 x 1.86 x 0.50 = 1.86 C, so it freezes at -1.86 C.
- Raoult's law for two volatile liquids: P_total = X_A P_A0 + X_B P_B0. Positive deviation (weaker solute-solvent attractions, like ethanol-hexane) gives higher vapor pressure; negative deviation (stronger attractions, like acetone-chloroform) gives lower.
- **Tonicity:** isotonic = same osmolarity as cells (about 0.9 percent NaCl, 300 mOsm); hypotonic solution makes cells swell (lyse); hypertonic makes them shrink (crenate). Osmolarity = i x M.
- Applications: road salt, antifreeze, IV fluids, estimating molar mass from delta Tf, dialysis, plant turgor.
- Osmotic pressure of the hydrostatic opposing force: applying pressure on the high-solute side equal to Pi stops net flow (reverse osmosis uses greater pressure to push solvent backwards).
- Raising the boiling point: the solution's vapor pressure curve is shifted down, so it must be heated further to reach atmospheric pressure.

## How passages test it
- A table of freezing points for solutions at equal molality (glucose, NaCl, CaCl2) where the student infers i, and the measured i is slightly below the integer.
- A U-tube osmometer: which side rises, and what pressure restores balance.
- Comparing which of several 0.1 M solutions has the highest boiling point or lowest vapor pressure (count particles).
- Cell volume in hypertonic and hypotonic buffer; red blood cell hemolysis.

## Traps and misconceptions
- Forgetting i for ionic solutes; comparing 0.1 M glucose and 0.1 M NaCl as equal.
- Using molarity in the freezing point equation (strictly molality).
- Thinking freezing point depression raises the freezing point: solutes lower it.
- Confusing osmosis direction: water moves toward the *higher* solute concentration.
- Assuming a volatile solute: the simple equations require nonvolatile solute.

## Memory hook
"**Pile in particles, pull down the freeze**: more particles, lower freeze, higher boil, lower vapor pressure, higher osmotic pressure." i = "**I**ons **I**ncrease."

> [!question]- Retrieval check
> 1. Which has the lowest freezing point: 0.1 m glucose, 0.1 m NaCl, 0.1 m CaCl2? **A:** CaCl2 (i = 3).
> 2. Which way does water flow across a membrane between 0.1 M and 0.3 M solute? **A:** Toward the 0.3 M side.
> 3. Why use molality for delta Tf? **A:** It does not vary with temperature or volume changes.

## Connections
[[Solubility and Ksp]] · [[Intermolecular forces]] · [[Thermodynamics: enthalpy, entropy, Gibbs free energy]] · [[Chemical equilibrium and Le Chatelier]]
