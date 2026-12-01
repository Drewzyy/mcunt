---
id: c-solubility-and-ksp
concept: solubility-and-ksp
title: Solubility and Ksp
subject: genchem
topic: 5A
aamc: [5A]
knowledge_type: concept
difficulty: 3
verification: verified
provenance: tutor-generated
sources: ["OpenStax Chemistry 2e, 15.1 Precipitation and dissolution (common ion effect), https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution"]
related: ["[[Chemical equilibrium and Le Chatelier]]", "[[Acid-base equilibria and pH]]", "[[Colligative properties]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Checked all numbers/rules; no errors found."
---
# Solubility and Ksp

## ELI5
Think of a salt crystal in water like a sugar cube that can only dissolve until the water is "full". Ksp is a number that says how full is full. If you already have a lot of one of the ions in the water, there is less room left for more.

## What is actually happening
For a sparingly soluble ionic solid, AxBy(s) <=> x A^(y+)(aq) + y B^(x-)(aq), the solubility product is **Ksp = [A^y+]^x [B^x-]^y** (the solid is omitted from the expression). It is an equilibrium constant that depends only on temperature.

## MCAT-level detail
**Setting up molar solubility (s):**
- AgCl: Ksp = s^2.
- CaF2: Ca2+ = s, F- = 2s; Ksp = s (2s)^2 = 4 s^3.
- Al(OH)3: Ksp = s (3s)^3 = 27 s^4.
- Example: Ksp(CaF2) = 3.2 x 10^-11 gives s = (3.2 x 10^-11 / 4)^(1/3) = about 2 x 10^-4 M.
- You can compare solubilities directly via Ksp **only** for salts with the same stoichiometry (same number of ions). AgCl vs AgBr: smaller Ksp means less soluble. AgCl vs Ag2CrO4: must compute s.

**Reaction quotient Q vs Ksp:** Q < Ksp: unsaturated, more dissolves. Q = Ksp: saturated, at equilibrium. Q > Ksp: supersaturated, precipitation occurs until Q = Ksp.

**Common-ion effect:** adding an ion already in the equilibrium (Cl- to a saturated AgCl solution) shifts it left (Le Chatelier), lowering solubility. Calculation: if [Cl-] = 0.10 M, [Ag+] = Ksp / 0.10; since Ksp is about 1.8 x 10^-10, s = 1.8 x 10^-9 M versus 1.3 x 10^-5 M in pure water.

**pH effect:** salts whose anion is basic (OH-, CO3 2-, PO4 3-, F-, S2-) dissolve more in acid because H+ consumes the anion and pulls the equilibrium right. Mg(OH)2 is more soluble in acid. Salts of Cl-, Br-, I-, NO3-, SO4 2- are barely affected.

**Complex ion formation:** Ag+ + 2 NH3 <=> Ag(NH3)2+ (Kf large) removes Ag+ and dissolves AgCl. Formation constants multiply into an overall K for dissolution: K = Ksp x Kf.

**Solubility rules (qualitative):** nitrates, alkali metal salts, and ammonium salts are soluble; most chlorides are soluble except Ag+, Pb2+, Hg2 2+; most sulfates soluble except Ba2+, Pb2+, Ca2+ (slightly); most hydroxides and carbonates are insoluble except group 1 and ammonium.

**Selective precipitation:** when adding a precipitating ion to a mixture, the salt with the smallest required concentration precipitates first. Compute [anion] required to reach Ksp for each cation.

**Thermodynamics:** dissolution of most solids is endothermic, so solubility rises with temperature (exceptions: Ca(OH)2, Li2CO3, gases dissolving in water, which decrease). Dissolution of a solid raises entropy but ion hydration lowers it, so entropy argument alone is not enough.

**Biology tie-in:** kidney stones (calcium oxalate, calcium phosphate), hydroxyapatite in bone/teeth dissolving in acid (caries), and barium sulfate as a radiological contrast agent because it is insoluble and nontoxic.

## How passages test it
- Data table of several Ksp values with a question on which precipitates first when a reagent is added dropwise.
- Mixing two solutions: compute Q after dilution (volumes add!) and compare to Ksp.
- Effect of adding NaCl, HCl, or ammonia on solubility; deduce direction of shift.
- Kidney stone passage: urine pH and calcium concentration influencing precipitation.

## Traps and misconceptions
- Using Ksp to rank solubility across different stoichiometries without calculating.
- Forgetting to square or cube the coefficient (2s)^2.
- Forgetting dilution on mixing before computing Q.
- Thinking a common ion changes the Ksp: it changes solubility, not Ksp.
- Assuming temperature has no effect on Ksp: it does.

## Memory hook
"**Q over K means Kristals appear**" (Q > Ksp, precipitate). Common ion = "**crowded elevator**: if the room is already full of Cl-, fewer Ag+ fit in."

> [!question]- Retrieval check
> 1. Write the Ksp expression for Ca3(PO4)2. **A:** Ksp = [Ca2+]^3 [PO4 3-]^2.
> 2. Does adding HCl increase or decrease the solubility of CaCO3? **A:** Increase; H+ consumes carbonate.
> 3. Q for a mixture is 10 times Ksp; what happens? **A:** Precipitation until Q = Ksp.

## Connections
[[Chemical equilibrium and Le Chatelier]] · [[Acid-base equilibria and pH]] · [[Colligative properties]] · [[Intermolecular forces]]
