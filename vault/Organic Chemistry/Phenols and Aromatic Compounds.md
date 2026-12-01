---
id: c-phenols-and-aromatic-compounds
concept: phenols-and-aromatic-compounds
title: Phenols and Aromatic Compounds
subject: orgo
topic: 5D
aamc: [5D]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["Wikipedia, Resonance (chemistry), https://en.wikipedia.org/wiki/Resonance_(chemistry)", "OpenStax Organic Chemistry 17.2 Properties of alcohols and phenols (opened; pKa table: phenol 9.89, p-nitrophenol 7.15, ethanol 16, water 15.74), https://openstax.org/books/organic-chemistry/pages/17-2-properties-of-alcohols-and-phenols", "OpenStax Organic Chemistry 16.4 Substituent effects in electrophilic substitutions (opened), https://openstax.org/books/organic-chemistry/pages/16-4-substituent-effects-in-electrophilic-substitutions"]
related: ["[[Covalent bonding and hybridization]]", "[[Alcohols]]", "[[Extraction]]", "[[Acid-base equilibria and pH]]", "[[Nucleophiles, electrophiles, and leaving groups]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Benzene resonance energy ~36 kcal/mol consistent with hydrogenation data (Wikipedia gives 34-36 depending on reference); pKa values match agent's OpenStax check."
---
# Phenols and Aromatic Compounds

## ELI5
Benzene is a ring of six carbons where the electrons are shared all the way around like a racetrack, which makes the ring unusually stable and picky about what reactions it allows. A phenol is a benzene ring wearing an -OH; the ring pulls on the OH and makes it much more acidic than a normal alcohol.

## What is actually happening
Aromatic stability: a planar, cyclic, fully conjugated ring with **4n + 2 pi electrons** (Huckel rule; benzene 6, naphthalene 10, pyridine 6, furan/pyrrole 6 with a lone pair contributed). The delocalized pi cloud gives resonance stabilization (about 36 kcal/mol for benzene) so reactions **preserve** aromaticity: substitution rather than addition. All C-C bonds in benzene are equal (about 1.39 angstrom), all carbons sp2.

## MCAT-level detail
- **Electrophilic aromatic substitution (EAS):** electrophile attacks the ring to form a resonance-stabilized arenium (sigma complex), then loses H+ to restore aromaticity. Examples: halogenation (X2 + FeX3), nitration (HNO3/H2SO4 -> NO2+), sulfonation (SO3/H2SO4; reversible), Friedel-Crafts alkylation (RCl/AlCl3; rearrangements, polyalkylation) and acylation (RCOCl/AlCl3; no rearrangement, product deactivated).
- **Directing effects:** activating (electron-donating) groups -OH, -OR, -NH2, -NR2, -alkyl, -NHCOR direct **ortho/para**; halogens deactivate but direct ortho/para; deactivating (electron-withdrawing) groups -NO2, -CN, -CHO, -COR, -COOH, -COOR, -SO3H, -NR3+ direct **meta**. Strongly activating groups can react without a catalyst (phenol + Br2 gives 2,4,6-tribromophenol). The OpenStax text confirms -OH directs ortho/para whereas carbonyl groups such as -CHO direct meta.
- **Phenol acidity:** pKa of phenol is about 10 (9.89), far more acidic than ethanol (16) and water (15.74) because the phenoxide's negative charge delocalizes into the ring. Electron-withdrawing groups at ortho/para increase acidity (p-nitrophenol 7.15; p-chlorophenol 9.38); electron-donating groups decrease it (p-methylphenol 10.17; p-aminophenol 10.46). Phenols dissolve in NaOH but **not** in NaHCO3 (weaker than carbonic acid at pKa about 6.4, so bicarbonate does not deprotonate it); carboxylic acids do dissolve in bicarbonate: key for extraction schemes.
- **Other phenol chemistry:** oxidation to quinones (hydroquinone/quinone redox pair; ubiquinone/CoQ in the electron transport chain, vitamin K); antioxidants (vitamin E, BHT trap radicals through a resonance-stabilized phenoxyl radical); tyrosine side chain (phenol; phosphorylation site; pKa about 10); Williamson ether synthesis with phenoxide.
- **Heteroaromatics in biology:** purines and pyrimidines (A, G, C, T, U), histidine (imidazole, pKa about 6, physiologic buffer), tryptophan (indole), phenylalanine (benzene), tyrosine (phenol), pyridine in NAD+, heme (porphyrin). Nitrogen lone pair of pyridine is in the plane (basic); in pyrrole it is part of the pi system (not basic).
- **Spectroscopy:** UV absorption near 254 to 280 nm for aromatics (proteins at 280 nm due to Trp and Tyr; nucleic acids at 260 nm); 1H NMR aromatic H 6.5 to 8 ppm; IR C=C ring stretches near 1450 to 1600 cm-1; phenol O-H broad about 3300.
- **Nomenclature:** ortho (1,2), meta (1,3), para (1,4); phenyl (C6H5-), benzyl (C6H5CH2-), toluene, aniline, benzoic acid.
- **Benzylic position:** benzylic radicals/cations are resonance-stabilized; alkylbenzenes oxidize with KMnO4 to benzoic acid (needs a benzylic H).
- **Nucleophilic aromatic substitution** requires strong electron-withdrawing groups ortho/para to the leaving group (addition-elimination).
- Antiaromatic: cyclobutadiene (4n pi electrons, planar, unstable); nonplanar cyclooctatetraene avoids it.

## How passages test it
- Given a monosubstituted benzene and a reagent set, predict the major product(s) and the order of two successive substitutions (which group directs).
- A pKa table of substituted phenols: rank acidity with inductive/resonance reasoning (the Hammett-like trend).
- Identify aromatic vs non-aromatic ring from electron count and planarity.
- Separation scheme using NaOH versus NaHCO3.
- UV absorbance at 280 nm for protein concentration.

## Traps and misconceptions
- "Aromatic = has a benzene ring": any ring meeting Huckel's rule counts (and benzene-ring-containing compounds need not be aromatic everywhere).
- Treating halogens as meta directors: they are deactivating ortho/para directors.
- Phenol is as acidic as a carboxylic acid: it is about 10^5 less acidic (pKa 10 vs 4 to 5), though much more than alcohols.
- Assuming Friedel-Crafts works on strongly deactivated rings or on anilines (AlCl3 complexes with N).
- Thinking resonance contributors are separate species in equilibrium.
- Counting a pyrrole N lone pair as outside the pi system (it is inside; contributes 2 electrons).

## Memory hook
"**Huckel: 4n plus 2**: six is the magic number for benzene, ten for naphthalene." Directors: "**Givers go Ortho/Para, Takers go Meta**" (halogens are the quirky exception: they take, but still point o/p).

> [!question]- Retrieval check
> 1. Does phenol dissolve in aqueous NaHCO3? **A:** No; it needs a stronger base such as NaOH.
> 2. Which direct meta: -OCH3, -NO2, -CH3? **A:** -NO2.
> 3. Is pyrrole aromatic, and how many pi electrons? **A:** Yes, six (four from the C=C bonds plus the nitrogen lone pair).

## Connections
[[Covalent bonding and hybridization]] · [[Alcohols]] · [[Extraction]] · [[Acid-base equilibria and pH]] · [[Nucleophiles, electrophiles, and leaving groups]] · [[Spectroscopy (IR, UV-Vis, NMR)]]
