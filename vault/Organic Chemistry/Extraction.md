---
id: c-extraction
concept: extraction
title: Extraction
subject: orgo
topic: 5C
aamc: [5C]
knowledge_type: concept
difficulty: 2
verification: drafted
provenance: tutor-generated
sources: ["https://en.wikipedia.org/wiki/Liquid%E2%80%93liquid_extraction (Wikipedia, partition coefficient)", "OpenStax Organic Chemistry, 17.2 Properties of alcohols and phenols (pKa table), https://openstax.org/books/organic-chemistry/pages/17-2-properties-of-alcohols-and-phenols", "OpenStax Organic Chemistry, 20.2 Structure and properties of carboxylic acids, https://openstax.org/books/organic-chemistry/pages/20-2-structure-and-properties-of-carboxylic-acids"]
related: ["[[Distillation]]", "[[Chromatography]]", "[[Carboxylic acids and derivatives]]", "[[Acid-base equilibria and pH]]", "[[Intermolecular forces]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "No errors found; some claims rest on standard knowledge, not an opened source."
---
# Extraction

## ELI5
If you shake oil and vinegar together, each ingredient prefers its own layer. Extraction uses that preference: shake a mixture with two liquids that do not mix, and each compound moves into the liquid it likes best. Then you drain one layer and keep it.

## What is actually happening
In liquid-liquid extraction, a solute partitions between two immiscible solvents (usually water and an organic solvent) according to its **partition (distribution) coefficient** K = C_organic / C_aqueous at equilibrium. "Like dissolves like": polar, ionic, and H-bonding species favor water; nonpolar neutral species favor the organic layer.

## MCAT-level detail
- **Acid-base extraction:** converting a compound to its ionic (charged) form moves it to the aqueous layer; converting it back to neutral moves it into the organic layer.
  - Carboxylic acid (pKa about 4-5) + NaHCO3 (weak base) or NaOH -> carboxylate salt, water-soluble. Add HCl to the aqueous layer -> neutral acid precipitates or extracts back to organic.
  - Phenol (pKa about 10) deprotonates with NaOH but **not** with NaHCO3, so bicarbonate separates carboxylic acids from phenols.
  - Amine (R-NH2) + HCl -> R-NH3+ Cl-, water-soluble. Add NaOH to regenerate neutral amine.
  - Neutral compounds (hydrocarbons, ethers, esters, ketones) stay in the organic layer throughout.
- **Typical sequence** for a mixture of carboxylic acid, phenol, amine, neutral in ether: HCl wash removes amine; NaHCO3 removes carboxylic acid; NaOH removes phenol; neutral remains in ether.
- **Layers:** the denser solvent is on the bottom. Diethyl ether, ethyl acetate, and hexane (density less than 1) float above water. Dichloromethane and chloroform (density greater than 1) sink below water. If unsure, add a drop of water and see where it goes.
- **Efficiency:** several small extractions beat one large one with the same total solvent volume (fraction remaining after n extractions of volume V_org each, with aqueous volume V_aq is (V_aq / (V_aq + K V_org))^n).
- **Drying and finishing:** wash with brine, dry organic layer with anhydrous Na2SO4 or MgSO4, filter, evaporate solvent (rotovap).
- Emulsions: add brine, swirl gently, or filter through Celite. Venting a separatory funnel releases pressure (CO2 from bicarbonate).
- **Solid-liquid extraction** (leaching) and **Soxhlet** extraction pull compounds out of solids, such as caffeine from tea.
- **Biochemistry link:** phenol-chloroform extraction of nucleic acids (DNA stays in the aqueous layer; proteins denatured into the organic or interphase); drug lipophilicity/logP predicts membrane crossing.

## How passages test it
- A flowchart of a separation scheme with unlabeled steps; the student must decide which reagent removes which compound and where each compound ends up (layer, protonation state).
- A table of pKa values: whether NaHCO3 or NaOH is strong enough to deprotonate each acid (base's conjugate acid pKa must be greater than the acid's pKa; H2CO3 pKa about 6.4, water pKa about 15.7).
- Distribution coefficient calculation or a statement of K and a request to choose the best solvent.
- Predicting which layer is on top given densities.

## Traps and misconceptions
- "Organic is always the top layer": halogenated solvents are on the bottom.
- Assuming NaHCO3 deprotonates phenols; it does not.
- Believing that neutral and charged forms have the same solubility.
- Mixing up "extraction" with "washing": the compound of interest is moved in extraction, impurities are removed in washing.
- A bigger single extraction beats multiple small ones: it does not.
- Forgetting to re-acidify the aqueous layer to recover a carboxylic acid.

## Memory hook
"**Charge goes to water, neutral goes to oil.**" Strong base grabs both acids; weak base (bicarb) only grabs the strong (carboxylic) one: "**Bicarb is picky.**"

> [!question]- Retrieval check
> 1. Which reagent selectively extracts benzoic acid from a mixture with phenol? **A:** NaHCO3.
> 2. After extracting an amine into aqueous HCl, how do you get it back? **A:** Add NaOH to neutralize it, then extract into organic solvent.
> 3. Which is on top: water or dichloromethane? **A:** Water.

## Connections
[[Distillation]] · [[Chromatography]] · [[Carboxylic acids and derivatives]] · [[Phenols and aromatic compounds]] · [[Acid-base equilibria and pH]] · [[Intermolecular forces]]
