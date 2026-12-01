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

## Second pass (2026-12-02): the 39 notes the first pass left unreviewed

Scope: every note in Biochemistry/ and Biology/ with topic 1A, 1B, 1C, 1D, 2A, 2B or 2C that had no `reviewed:` line. That was 14 Biochemistry notes and 25 Biology notes. Each note got a claim-by-claim read, and every worked example was recomputed. Sources opened with curl (raw Wikipedia): Adenosine triphosphate, Starvation response, Ketone bodies, Peptide bond, Phosphocreatine, Pentose phosphate pathway, Nucleotide excision repair, Hardy-Weinberg principle, Genetic linkage, Lac operon, Puromycin, Lysogenic cycle. The rest was checked as standard textbook content (Lehninger/Stryer/Alberts level).

### Errors fixed (13 edits in 13 notes)
1. **Bioenergetics and ATP**: "The ATP pool (about 50-100 g total in the body) turns over about its mass daily" → "The ATP pool is small (on the order of 100 g or less) but is recycled so fast that a person hydrolyzes roughly their own body weight of ATP per day". The source (Wikipedia ATP) says a person uses about their body weight of ATP per day.
2. **Fatty Acid Oxidation and Synthesis**: "glucagon, epinephrine, AMPK (and palmitoyl-CoA) inhibit it by phosphorylation" → "glucagon, epinephrine and AMPK inhibit it by phosphorylation; palmitoyl-CoA inhibits it allosterically".
3. **Gluconeogenesis**: "enters via glycerol kinase to DHAP" → "glycerol kinase makes glycerol-3-phosphate, which is oxidized to DHAP".
4. **Hormonal Regulation of Metabolism**: "gluconeogenesis continues at reduced rate (to about 25-30 g/day vs 150 g)" → "...because the brain's glucose need falls (to roughly 30 g/day once ketones dominate), sparing muscle protein". The old figures were unsourced; Wikipedia Starvation response gives 80 → 30 g/day for brain glucose.
5. Same note: "about two-thirds of its energy after weeks" → "up to about two-thirds of its fuel after roughly 3 weeks of starvation". Wikipedia Ketone bodies says about 24 days, up to two-thirds.
6. **Peptide Bond Formation and Hydrolysis**: "half-life on the order of years" → "uncatalyzed half-life at 25 C estimated at hundreds of years". Wikipedia Peptide bond gives 350-600 years.
7. **Protein Structure - Primary to Quaternary**: "(covalent peptide bonds, plus disulfides)" → "(covalent peptide bonds)". The old wording contradicted the note's own trap that disulfides are tertiary/quaternary by convention.
8. **Meiosis and Genetic Variability**: the heading "Loss of heterozygosity" → "Segregation of one heterozygous gene". LOH is a cancer-genetics term; the paragraph describes allele segregation.
9. **Organelles**: "The default for ER-lumen proteins includes the KDEL retention tag." → "Soluble ER-resident proteins carry a KDEL retrieval signal; soluble lumenal proteins without further sorting signals are secreted by default."
10. **Translation**: puromycin was listed under prokaryote-selective antibiotics. Added "not selective, it also blocks eukaryotic ribosomes" (Wikipedia Puromycin).
11. **Viral Structure and Life Cycles**: "Prophages can carry toxin genes (diphtheria, cholera, botulinum toxins)" → "Phage genomes can carry toxin genes (diphtheria toxin from phage beta, cholera toxin from phage CTXphi, botulinum toxin types C and D)". Only botulinum C and D are phage-encoded.
12. **DNA Repair**: "which is why DNA is double-stranded" → "which is one advantage of a double-stranded genome" (overclaim).
13. **Prokaryotic Cell Structure** (retrieval answer): "in the inner membrane" → "in the plasma membrane, which is the inner membrane in Gram-negatives".

### First pass's open items, resolved
- **Hormonal Regulation timeline/figures**: brain glucose use of about 120 g/day is the Berg/Stryer value. The ketone two-thirds figure is now sourced. The starvation gluconeogenesis figure was replaced (items 4 and 5). The phase boundaries (0-4 h, 4-16 h, 16-48 h) are labeled approximate in the note and are still unsourced. The note stays **drafted**.
- **Free amino acid pKa table**: that note (Amino Acid Acid-Base) was reviewed in the first pass and is out of this pass's scope. It was not re-opened.
- **Phosphoryl-transfer energies (Bioenergetics)**: PEP -62, 1,3-BPG -49, creatine-P -43, ATP -30.5, G6P -14 kJ/mol match Lehninger (-61.9, -49.3, -43.0, -30.5, -13.8). Recomputed: glucose + Pi (+13.8) plus ATP (-30.5) = -16.7 kJ/mol. NADH/O2: -2 x 96.5 x 1.14 = -220 kJ/mol. Correct.
- **Hardy-Weinberg**: all recomputed and correct. q^2 = 1/10,000 gives 2pq = 0.0198 (about 1/50) and a carrier:affected ratio of 198. 36% gives 16/48/36. X-linked q = 0.08 gives 0.64% of females affected and 2pq = 14.7%. The 4% retrieval item gives 0.32. Chi-square df = 1.
- **Linkage**: 120/1000 = 12 cM; 100/1000 = 10 cM. The three-point logic (rarest class = double crossovers, middle gene; CoC; interference) is correct.
- **Operons**: the lac truth table, lacI-/lacOc/lacI^s phenotypes, cis (operator) vs trans (lacI), CAP-cAMP, and trp corepressor/attenuation are all correct.
- **Viral**: Baltimore table correct; toxin-phage list fixed (item 11).
- Other recomputations: palmitate 8x10 + 7x1.5 + 7x2.5 = 108, minus 2 = 106 ATP; TCA 3x2.5 + 1.5 + 1 = 10 ATP/acetyl-CoA; 2^23 = 8,388,608; 4^4 = 256 and 4^6 = 4096; 2^30 ≈ 1.07e9; template 3'-TACGGT-5' → 5'-AUGCCA-3'; 3'-ATGC-5' → 5'-UACG-3'; G2 46 chromosomes = 92 chromatids; X-linked carrier x normal = 25% affected sons overall.

### Verdicts
- **verified (36)**: Amino Acid Structure, Bioenergetics, Citric Acid Cycle, Enzyme Catalysis, Enzyme Inhibition, Fatty Acid Oxidation, Michaelis-Menten, Non-enzymatic Protein Function, Pentose Phosphate, Peptide Bond, Protein Folding, Protein Structure, Apoptosis, Cell Cycle, Cytoskeleton, DNA Repair, Eukaryotic Gene Regulation, Evolution, Genetic Code, Hardy-Weinberg, Linkage, Meiosis, Membrane Transport, Mendelian, Mutation Types, Nucleic Acid Structure, Organelles, Plasma Membrane, Prokaryotic Cell Structure, Prokaryotic Operons, RNA Processing, Recombinant DNA, Stem Cells, Tissue Types, Transcription, Translation. On these notes the "author background knowledge ... still need verification" placeholder was removed from `sources` where it was present.
- **drafted (3)**: Gluconeogenesis (ATP as an FBPase-1 activator is a prep-book convention, not confirmed); Hormonal Regulation of Metabolism (phase time boundaries unsourced); Viral Structure and Life Cycles (HBV row also corrected: "reverse-transcribed inside the virion" → "inside the newly assembled capsid in the host cytoplasm", from textbook knowledge, not source-checked).

### Still unconfirmed
- Hormonal phase boundaries; FBPase-1 activation by ATP; the HBV correction (textbook, not source-checked). Minor approximations accepted as textbook: bacterial transcription about 40-50 nt/s, membrane thickness 7-10 nm, totipotency "to about the 8-cell stage".
