---
id: c-acid-base-equilibria-and-ph
concept: acid-base-equilibria-and-ph
title: Acid-Base Equilibria and pH
subject: genchem
topic: 5A
aamc: [5A]
knowledge_type: concept
difficulty: 3
verification: drafted
provenance: tutor-generated
sources: ["OpenStax Chemistry 2e ch. 14-15 (Acid-Base Equilibria), https://openstax.org/details/books/chemistry-2e [NOT opened this session: network blocked; written from standard textbook knowledge, reviewer should check]"]
related: ["[[Buffers and Henderson-Hasselbalch]]", "[[Titration]]", "[[Solubility and Ksp]]", "[[Chemical equilibrium and Le Chatelier]]"]
last_reviewed: 2026-12-01
---
# Acid-Base Equilibria and pH

## ELI5
Acids are proton donors and bases are proton takers. pH is a scoreboard for how many free protons are floating in water: low pH means lots, high pH means few. Strong acids hand over all their protons; weak acids hand over only a few and keep the rest.

## What is actually happening
Water autoionizes: 2 H2O <=> H3O+ + OH-. In any aqueous solution at 25 C, Kw = [H+][OH-] = 1.0 x 10^-14. An acid HA reacts with water to an equilibrium: Ka = [H+][A-]/[HA]. The stronger the acid, the larger Ka, the smaller pKa, and the more stable (weaker) its conjugate base.

## MCAT-level detail
**Definitions**
- Arrhenius: acid makes H+ in water, base makes OH-. Bronsted-Lowry: acid donates H+, base accepts H+. Lewis: acid accepts an electron pair, base donates one (AlCl3, BF3, metal cations are Lewis acids; they can matter in orgo).
- Conjugate pair: HA / A-. Ka x Kb = Kw for a conjugate pair; pKa + pKb = 14 (at 25 C).
- pH = -log[H+]; pOH = -log[OH-]; pH + pOH = 14. Each pH unit is a 10-fold change in [H+].

**Strong acids (full dissociation):** HCl, HBr, HI, HNO3, H2SO4 (first proton), HClO4, HClO3. Strong bases: group 1 hydroxides, Ba(OH)2, Ca(OH)2, Sr(OH)2. For a strong monoprotic acid, [H+] = C (except at extremely low concentrations, where water's 10^-7 matters: 10^-8 M HCl has pH just under 7, not 8).

**Weak acid pH:** HA <=> H+ + A-; Ka = x^2/(C - x). If Ka is small (x < 5 percent of C), x = sqrt(Ka C). Example: 0.10 M acetic acid, Ka = 1.8 x 10^-5; [H+] = sqrt(1.8 x 10^-6) = 1.3 x 10^-3 M; pH about 2.9. Percent ionization = x/C x 100 rises as the solution is diluted.

**Weak base:** Kb = [BH+][OH-]/[B]; solve for [OH-] the same way, then pOH, then pH.

**Salts:** salt of strong acid + strong base (NaCl): neutral. Weak acid + strong base (NaCH3COO): basic (A- hydrolyzes). Strong acid + weak base (NH4Cl): acidic. Hydrolysis uses Kb = Kw/Ka of the conjugate.

**Polyprotic acids:** Ka1 >> Ka2 >> Ka3 (removing a proton from a negative ion is harder). For H2CO3 or H3PO4 the pH is set almost entirely by the first dissociation. Amphoteric species (HCO3-, H2PO4-, H2O, amino acids) can act as either an acid or a base. For an amphiprotic ion the pH is about (pKa1 + pKa2)/2, which is the isoelectric logic used in amino acids.

**Acid strength trends (orgo/gen chem overlap):** across a period, acidity increases with electronegativity (CH4 < NH3 < H2O < HF). Down a group, acidity increases because bond length grows and bond strength falls (HF < HCl < HBr < HI). For oxoacids, more oxygens and more electronegative central atom give a stronger acid (HClO4 > HClO3 > HClO2 > HClO). Resonance stabilization of A- also strengthens the acid (carboxylic acids vs alcohols).

**Temperature:** Kw increases with temperature (autoionization is endothermic), so neutral pH is below 7 at 37 C (about 6.8). A neutral solution has [H+] = [OH-], not necessarily pH 7.

## How passages test it
- A table of Ka values for several acids and a question asking which conjugate base is strongest or which solution has the highest pH at equal concentration.
- A pH-vs-concentration plot for a weak acid showing it is not linear because of the square-root relationship.
- Salt hydrolysis: predict whether a given salt solution is acidic, neutral, or basic.
- Physiology: gastric acid (strong acid in the stomach), blood pH of 7.4, effects of respiratory changes on pH.

## Traps and misconceptions
- "A 0.1 M weak acid has pH 1." Only a strong acid does; weak acids ionize only slightly.
- "pH 5 is twice as acidic as pH 6." It is ten times.
- Forgetting that dilution raises percent ionization of a weak acid even though [H+] falls.
- "Strong acid means concentrated." Strength is degree of dissociation; concentration is amount per volume.
- Treating pKw as 14 at all temperatures.
- H2SO4: only the first proton is strong; HSO4- has Ka about 10^-2.

## Memory hook
"**Big Ka, Small pKa, Strong Acid, Sorry conjugate base** (weak)." And for the approximation: "**x equals root of Ka times C**: the weak-acid square-root shortcut."

> [!question]- Retrieval check
> 1. What is the pH of 0.010 M HCl? **A:** 2.
> 2. A weak acid has pKa 4.76; what is the Kb of its conjugate base? **A:** pKb = 9.24; Kb about 5.8 x 10^-10.
> 3. Is a solution of NH4Cl acidic, basic, or neutral? **A:** Acidic; NH4+ is the conjugate acid of a weak base.

## Connections
[[Buffers and Henderson-Hasselbalch]] · [[Titration]] · [[Solubility and Ksp]] · [[Chemical equilibrium and Le Chatelier]] · [[Carboxylic acids and derivatives]] · [[Phenols and aromatic compounds]]
