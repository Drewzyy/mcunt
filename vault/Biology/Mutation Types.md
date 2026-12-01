---
id: c-mutation-types
concept: mutation-types
title: Mutation Types
subject: bio
topic: 1C
aamc: [1C]
knowledge_type: concept
difficulty: 3
verification: verified
provenance: tutor-generated
sources: ["OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/15-1-the-genetic-code", "OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/14-6-dna-repair"]
related: ["[[Genetic Code]]", "[[DNA Repair]]", "[[DNA Replication]]", "[[Cancer and Cell Cycle Control]]", "[[Evolution and Natural Selection]]", "[[Meiosis and Genetic Variability]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Full pass; GAG->GTG A->T transversion correct; no errors"
---
# Mutation Types

## ELI5
A mutation is a typo in DNA. Some typos change nothing, some change one word, and some scramble everything after them. Most are harmless, a few are harmful, and rarely one helps.

## What is actually happening
A mutation is a heritable change in DNA sequence (in a germline cell it can pass to offspring; somatic mutations are not inherited but can cause cancer). Mutations arise from replication errors, spontaneous chemical change, mutagens (UV, ionizing radiation, chemicals such as intercalators and base analogs), or mobile genetic elements.

## MCAT-level detail
**Point mutations (single base)**
| Type | Effect on protein |
|---|---|
| Silent | codon changes but amino acid same (often third-position) |
| Missense | different amino acid (sickle cell: Glu to Val at position 6 of beta globin, GAG to GTG, A to T transversion) |
| Nonsense | codon becomes stop; truncated protein, usually nonfunctional |
| Splice-site | changes mRNA processing; exon skipping or intron retention |
- Transition: purine to purine or pyrimidine to pyrimidine (more common). Transversion: purine to pyrimidine or reverse.

**Frameshift**: insertion or deletion (indel) of a number of bases not divisible by 3, shifting the frame downstream; usually severe (garbled protein, premature stop). An indel of 3n bases is in-frame. Cystic fibrosis most common allele DeltaF508 is a 3-bp in-frame deletion removing phenylalanine.

**Larger scale**: deletion, duplication, inversion, translocation (reciprocal: e.g., t(9;22), the Philadelphia chromosome giving BCR-ABL in CML), aneuploidy, and trinucleotide repeat expansion (Huntington disease CAG; Fragile X CGG). Transposons can insert into genes.

**Functional effects**: loss-of-function (recessive typically, since one normal allele often suffices; haploinsufficiency is an exception), gain-of-function (often dominant; oncogenes), dominant negative (a mutant protein that interferes with the normal one, e.g., in multimeric proteins). Silent mutations are not always functionally silent (codon usage, splicing).

**Mutagens**: UV causes thymine dimers; nitrous acid deaminates bases; alkylating agents; ethidium bromide and acridines intercalate and cause frameshifts; base analogs mispair; aflatoxin; ionizing radiation causes strand breaks. Ames test screens chemicals for mutagenicity using Salmonella reversion to histidine prototrophy (mutagens are often carcinogens).

**Effect on fitness**: most are neutral or harmful; beneficial ones are selected for (e.g., sickle-cell heterozygotes have malaria resistance: heterozygote advantage).

**Mutation vs polymorphism**: allele frequency above ~1% in population is a polymorphism (SNP).

## How passages test it
Given a normal and mutant DNA/mRNA sequence and a codon table, classify the mutation and predict protein length. A table of mutations in a gene (with positions) asks which is most severe (early nonsense or frameshift) vs mild (silent or conservative missense). Cancer passages describe point mutation in RAS (gain of function) vs deletion in TP53 (loss of function). Questions about repeat-expansion anticipation.

## Traps and misconceptions
- "Silent mutations never matter." They often do not alter protein, but can affect splicing or translation speed.
- "A deletion of 3 nucleotides is a frameshift." In-frame (unless creating a stop).
- "Mutations occur in response to need." Random with respect to fitness; selection acts afterward.
- "Insertions at the end of a gene are as bad as at the start." Position matters: later nonsense or frameshifts may preserve most of the protein.
- Somatic mutations are inherited by offspring: no.

## Memory hook
Silent = same word; Missense = Mistaken word; Nonsense = "Stop talking!" Frameshift = shifting the spaces: "THE CAT ATE THE RAT" minus one letter becomes "THC ATA TET HER AT".

## Retrieval check
> [!question]- Retrieval check
> 1. Which mutation type is most likely to produce a truncated protein? **A:** Nonsense (or a frameshift that creates an early stop).
> 2. A 6-bp insertion within an exon: frameshift? **A:** No; it is in-frame (adds two amino acids).
> 3. Why can a heterozygous carrier of a loss-of-function allele often be unaffected? **A:** The remaining normal allele makes enough functional protein.

## Connections
[[Genetic Code]] · [[DNA Repair]] · [[DNA Replication]] · [[Cancer and Cell Cycle Control]] · [[Evolution and Natural Selection]] · [[Meiosis and Genetic Variability]]
