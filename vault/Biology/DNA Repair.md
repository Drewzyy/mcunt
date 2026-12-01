---
id: c-dna-repair
concept: dna-repair
title: DNA Repair
subject: bio
topic: 1B
aamc: [1B]
knowledge_type: concept
difficulty: 3
verification: verified
provenance: tutor-generated
sources: ["OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/14-6-dna-repair", "https://en.wikipedia.org/wiki/Nucleotide_excision_repair"]
related: ["[[DNA Replication]]", "[[Mutation Types]]", "[[Cancer and Cell Cycle Control]]", "[[Apoptosis]]", "[[Cell Cycle and Mitosis]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Softened 'which is why DNA is double-stranded' overclaim"
---
# DNA Repair

## ELI5
DNA gets damaged all the time by sunlight, chemicals, and copying typos. Cells carry a repair crew that spots the damage, cuts out the bad piece, and patches it using the intact strand as a template.

## What is actually happening
Damage arises from replication errors, spontaneous chemistry (deamination, depurination), reactive oxygen species, UV light, ionizing radiation, and chemicals. Repair pathways differ by lesion type, but most share a pattern: recognize, excise, resynthesize with polymerase, and seal with ligase. Most use the undamaged complementary strand as the template, which is one advantage of a double-stranded genome.

## MCAT-level detail
| Pathway | Lesion | Key idea |
|---|---|---|
| Proofreading | wrong base just added | polymerase 3' to 5' exonuclease |
| Mismatch repair (MMR) | mismatches and small loops missed by proofreading | recognizes the new strand, removes a stretch, resynthesizes. Defects: Lynch syndrome (HNPCC), microsatellite instability |
| Base excision repair (BER) | single damaged or deaminated bases (e.g. U from C, 8-oxoG) | DNA glycosylase removes the base, leaving an AP site; AP endonuclease cuts; polymerase fills; ligase seals |
| Nucleotide excision repair (NER) | bulky helix-distorting lesions, e.g. UV thymine dimers | a stretch of ~24-32 nt around the lesion is cut out and replaced. Defect: xeroderma pigmentosum |
| Double-strand break repair | breaks from radiation | nonhomologous end joining (error-prone, any phase) or homologous recombination (accurate, S/G2, uses sister chromatid). BRCA1/2 function in HR |

- UV light (UVB/UVC) links adjacent pyrimidines (usually T-T) into cyclobutane dimers. Bacteria also have photolyase that reverses dimers using visible light; humans rely on NER.
- Cytosine spontaneously deaminates to uracil; because DNA normally has no U, BER recognizes it as wrong. This is a chemical reason DNA uses thymine rather than uracil.
- Repair deficiency raises mutation rate, so these diseases predispose to cancer. Checkpoint proteins (p53, ATM/ATR) halt the cell cycle to allow repair; if damage is irreparable, p53 can trigger apoptosis.
- Ataxia telangiectasia: ATM defect, sensitivity to ionizing radiation.

## How passages test it
A patient case with extreme sunburn sensitivity and skin cancers points to NER. A passage describing colon cancers with unstable repeat lengths points to mismatch repair. A cell-line experiment irradiates normal and mutant cells and measures survival or cell-cycle arrest; the student identifies which pathway is broken or notes that p53 loss removes arrest. Questions may ask which pathway fixes a given lesion (U in DNA: BER; thymine dimer: NER; double-strand break: HR/NHEJ).

## Traps and misconceptions
- "All repair requires a template strand." NHEJ does not and loses or alters bases.
- Confusing BER (single base, glycosylase) with NER (bulky, many nucleotides).
- "Proofreading and mismatch repair are the same." Proofreading is part of the polymerase during synthesis; MMR acts after synthesis.
- "Thymine dimers are repaired by humans via photolyase." Placental mammals lack functional photolyase.

## Memory hook
BER = Base Eraser (one letter, glycosylase). NER = Nuclear-grade Eraser for Ruined stretches (whole patch). UV makes T-T "kissing" dimers: Tanning Trouble.

## Retrieval check
> [!question]- Retrieval check
> 1. Which repair pathway handles a UV-induced thymine dimer in humans? **A:** Nucleotide excision repair.
> 2. What enzyme class begins base excision repair? **A:** DNA glycosylase, which removes the damaged base to leave an AP site.
> 3. Why is a mismatch-repair defect linked to colon cancer? **A:** Replication errors accumulate, including in tumor-suppressor and growth-control genes (Lynch syndrome).

## Connections
[[DNA Replication]] · [[Mutation Types]] · [[Cancer and Cell Cycle Control]] · [[Apoptosis]] · [[Cell Cycle and Mitosis]]
