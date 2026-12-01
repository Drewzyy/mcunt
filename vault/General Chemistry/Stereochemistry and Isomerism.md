---
id: c-stereochemistry-and-isomerism
concept: stereochemistry-and-isomerism
title: Stereochemistry and Isomerism
subject: genchem
topic: 5B
aamc: [5B]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["OpenStax Organic Chemistry, 5.7 Meso compounds, https://openstax.org/books/organic-chemistry/pages/5-7-meso-compounds", "OpenStax Organic Chemistry, 25.5 Cyclic structures of monosaccharides: anomers (epimers/anomers), https://openstax.org/books/organic-chemistry/pages/25-5-cyclic-structures-of-monosaccharides-anomers"]
related: ["[[Covalent bonding and hybridization]]", "[[Carbohydrate structure]]", "[[Nucleophiles, electrophiles, and leaving groups]]", "[[Chromatography]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "No errors found; some claims rest on standard knowledge, not an opened source."
---
# Stereochemistry and Isomerism

## ELI5
Your left and right hands are the same shape but you cannot stack one perfectly on top of the other. Many molecules have a "left hand" and a "right hand" version, and your body's enzymes, which are also handed, can tell them apart.

## What is actually happening
Isomers share a molecular formula. **Constitutional (structural) isomers** differ in connectivity. **Stereoisomers** have the same connectivity but differ in 3D arrangement. A **chiral** molecule is not superimposable on its mirror image; the usual cause is a stereocenter (sp3 carbon with four different groups).

## MCAT-level detail
**Classification tree:** isomers -> constitutional vs stereoisomers -> stereoisomers: enantiomers (non-superimposable mirror images) vs diastereomers (stereoisomers that are not mirror images, including cis/trans (E/Z) and epimers). **Conformational** isomers (rotamers) interconvert by single-bond rotation and are not distinct compounds.

**R/S assignment (Cahn-Ingold-Prelog):**
1. Rank the four substituents by atomic number at the first point of difference (I > Br > Cl > S > O > N > C > H); if tied, go outward along the branches (a duplicated atom represents each double bond partner: C=O counts as (O, O, C)).
2. Orient so the lowest priority points away from you.
3. Trace 1 -> 2 -> 3: clockwise = R, counterclockwise = S.
4. If the lowest priority points toward you, reverse your answer. If drawn in a Fischer projection with H on a horizontal bond (toward you), reverse the answer too.

**E/Z for alkenes:** rank the two substituents on each alkene carbon with CIP priority; same side = Z (zusammen), opposite = E (entgegen). Not identical to cis/trans when priorities differ from the "obvious" ones.

**Properties:**
- Enantiomers: identical physical properties (mp, bp, solubility in achiral solvent, NMR) except rotation of plane-polarized light (equal and opposite) and interaction with other chiral environments (enzymes, receptors, chiral chromatography). Racemic mixture is 50:50 and optically inactive.
- Diastereomers: different physical properties, so they can be separated by ordinary crystallization, distillation, or achiral chromatography. This is why enantiomers are resolved by reacting with a chiral resolving agent to create diastereomeric salts.
- Specific rotation [alpha] = observed alpha / (l c), with l in dm and c in g/mL. Sign (+/-, d/l) is **experimental** and has no simple relation to R/S. Optical purity (enantiomeric excess) = |[alpha]observed| / |[alpha]pure| x 100 = percent major - percent minor.
- **Meso compounds:** contain stereocenters but have an internal mirror plane, so are achiral and optically inactive (tartaric acid meso form). Max stereoisomers for n stereocenters = 2^n (fewer if meso).
- **Epimers:** diastereomers differing at exactly one stereocenter (glucose and galactose at C4; glucose and mannose at C2). **Anomers:** epimers at the anomeric carbon of a cyclic sugar (alpha vs beta).
- **Cis/trans in rings**; **D/L** in Fischer projections refers to the configuration of the highest-numbered stereocenter (OH right = D for sugars); natural amino acids are L (mostly S, with cysteine R).
- **Relationship quick rule:** all stereocenters inverted = enantiomers; some but not all inverted = diastereomers; none inverted = identical.
- Chirality without a stereocenter: allenes, biaryls with hindered rotation (atropisomers). Nitrogen in amines inverts rapidly so is not usually stereogenic.
- Reaction stereochemistry: SN2 gives inversion; SN1 gives racemization (mostly); achiral reagents on achiral reactants give racemic products. Drugs: (S)-ibuprofen is the active form; thalidomide tragedy shows enantiomers can differ in effect.

## How passages test it
- Given two structures, classify: identical, enantiomers, diastereomers, constitutional, or meso.
- Assign R/S with a drawn wedge/dash structure including a rotated drawing; Fischer projection conversions.
- Polarimetry data: calculate observed rotation for a mixture of known ee.
- Why a chiral column separates enantiomers while a standard column does not.

## Traps and misconceptions
- "R means dextrorotatory (+)." R/S and +/- are unrelated.
- "Any molecule with stereocenters is chiral": meso compounds are not.
- Treating enantiomers as having different melting points or solubilities in water.
- Forgetting that the lowest-priority group must point away from you.
- Assuming cis equals Z always.
- Swapping two groups on a stereocenter flips the configuration (once = inversion); swapping twice returns it.

## Memory hook
"**Hands**: enantiomers are left and right gloves; diastereomers are a left glove and a *different* glove's right hand cousin." R = "**R**ight turn, **R**ing clockwise"; rule: "H toward me? flip the answer."

> [!question]- Retrieval check
> 1. A molecule has 3 stereocenters and no meso form. How many stereoisomers? **A:** 8.
> 2. How do enantiomers differ in a polarimeter? **A:** Equal magnitude, opposite sign of rotation.
> 3. Why can diastereomers be separated by ordinary methods? **A:** They have different physical properties.

## Connections
[[Covalent bonding and hybridization]] · [[Carbohydrate structure]] · [[Nucleophiles, electrophiles, and leaving groups]] · [[Chromatography]] · [[Intermolecular forces]]
