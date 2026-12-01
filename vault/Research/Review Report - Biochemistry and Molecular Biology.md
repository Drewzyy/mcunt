---
id: review-report-biochem-molbio
title: Review Report - Biochemistry and Molecular Biology
knowledge_type: agent_research_report
verification: n/a
---
# Review Report - Biochemistry and Molecular Biology (2026-12-02)

Scope: 19 notes in vault/Biochemistry/ and 30 notes in vault/Biology/ (AAMC 1B, 1C, 2A, 2B, 2C). This was a **priority-item review, not a full line-by-line audit of all 49 notes**. The review checked the brief's priority items against standard textbook values (Lehninger/Stryer). It opened one source (Wikipedia Proteinogenic amino acid, raw), but that page gives pentapeptide pKa values, not free amino acid values, so the review did not use it as the authority. **No note was set to `verified`.** All 49 stay `drafted`.

## Errors found and fixed (3)
1. **Amino Acid Acid-Base Behavior and Isoelectric Point**: the Asp pI arithmetic was wrong. "Asp: (1.99 + 3.90)/2 = about 2.8" → "Asp: (1.88 + 3.65)/2 = about 2.8" (the old inputs give 2.95; 1.99 is Pro's alpha-COOH). The table entry "Asp side chain about 3.9" → "about 3.7-3.9".
2. Same note: Lys pI "(9.0 + 10.5)/2 = about 9.8" → "(8.95 + 10.53)/2 = about 9.7" (standard value 9.74). The mnemonic "Lys about 9.8" → "about 9.7" to match. The practice question already used 9.7.
3. **Allosteric and Cooperative Regulation**: the old text listed H+, CO2, 2,3-BPG and temperature and then said "This is the Bohr effect". That wrongly made 2,3-BPG and temperature part of the Bohr effect. Now: "The H+/CO2 part is the Bohr effect".

## Priority items checked, no error found
- **Oxidative Phosphorylation**: Complex I pumps 4 H+, III pumps 4, IV pumps 2, II pumps 0. That gives 10 H+ per NADH and 6 per FADH2, about 4 H+ per ATP including transport, and P/O of 2.5/1.5. The 30-32 vs 36-38 caveat is fine.
- **Glycolysis / Gluconeogenesis**: F2,6BP regulation through the bifunctional enzyme PFK-2/FBPase-2 is correct. Insulin dephosphorylates it (kinase active); glucagon/PKA phosphorylates it (phosphatase active). F2,6BP activates PFK-1 and inhibits FBPase-1. AMP inhibits FBPase-1. Glucokinase is regulated by GKRP and F6P and is not inhibited by G6P.
- **Glycogen Metabolism**: correct items are PKA → phosphorylase kinase → phosphorylase, PKA inactivating synthase, inhibitor-1 blocking PP1, muscle Ca2+/calmodulin and AMP, branches every 8-12 residues, the stop 4 residues from a branch, about 10% free glucose from debranching, and stores of about 100 g in liver and 400 g in muscle.
- **Allosteric**: Hb P50 about 26 torr, Mb about 2-3 torr, Hill n about 2.8-3, and the HbF/2,3-BPG explanation.
- **DNA Replication**: Okazaki fragments of about 1000-2000 nt in prokaryotes and 100-200 nt in eukaryotes; 4.6e6/2000 = 2300 s, about 40 min.
- **Membrane Potential**: 61.5 mV/z at 37 C. The worked E_K example is correct: 61.5 x log(4/140) is about -95 mV. Also E_Na +60, E_Ca +120, E_Cl -65 to -70; resting potentials of -70 (neuron), -90 (skeletal), -85 (cardiac) and about -10 (RBC) mV.
- **Bacterial Growth and Genetics**: Hfr vs F+ (the recipient of Hfr transfer usually stays F-). Generalized transduction (lytic mispackaging) vs specialized transduction (lambda gal/bio). Luria-Delbruck.
- **Cancer and Cell Cycle Control**: Knudson two-hit (inherited cases are bilateral and early), t(8;14) MYC/Burkitt, t(9;22) BCR-ABL, HPV E6→p53 and E7→Rb, Warburg.
- **Embryogenesis**: the germ-layer derivative table is correct (kidney/adrenal cortex from mesoderm, adrenal medulla/melanocytes from neural crest ectoderm, liver/pancreas/thyroid from endoderm). Blastocyst at about day 5, implantation on days 6-10, gastrulation in week 3, teratogen window weeks 3-8.
- Spot-checked without error: cytoskeleton diameters (7 / 8-12 / 25 nm), C. elegans 131 of 1090 cells, apoptosome/caspase-9/-3/-8, Chargaff, A260/A280 of 1.8 and 2.0, the hyperchromic effect, wobble/inosine pairing (U, C, A), translation energy of about 4 high-energy bonds per peptide bond.

## Per-note verdicts
All 49 notes: **drafted**. The 11 notes above have `reviewed: 2026-12-02` and a `reviewer_notes` line: Amino Acid Acid-Base/pI, Allosteric, Oxidative Phosphorylation, Glycolysis, Glycogen Metabolism, DNA Replication, Membrane Potential, Bacterial Growth and Genetics, Cancer and Cell Cycle Control, Embryogenesis, and Gluconeogenesis (checked, frontmatter not updated). The other 38 notes were not reviewed beyond grep-level spot checks. They have no frontmatter changes and need a full review.

## Still unconfirmed against an opened source
- The values in the free-amino-acid pKa table, and the phosphoryl-transfer potentials in Bioenergetics.
- Hormonal Regulation of Metabolism: fed/fasting timeline, glucose use of about 120 g/day, brain ketone fraction. This needs a dedicated review.
- Protein folding ΔG range; the EC translocase class (2018); chymotrypsin triad numbering.
- Biology notes not listed above (Hardy-Weinberg worked numbers, Linkage, Mendelian, Operons, RNA Processing, Recombinant DNA, Viral, Stem Cells, Tissue Types, Organelles, Membrane Transport, and others): not reviewed in depth.
