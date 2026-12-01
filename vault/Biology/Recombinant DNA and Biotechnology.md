---
id: c-recombinant-dna-and-biotechnology
concept: recombinant-dna-and-biotechnology
title: Recombinant DNA and Biotechnology
subject: bio
topic: 1B
aamc: [1B]
knowledge_type: concept
difficulty: 4
verification: verified
provenance: tutor-generated
sources: ["OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/17-1-biotechnology", "OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/17-3-whole-genome-sequencing"]
related: ["[[DNA Replication]]", "[[Electrophoresis]]", "[[Nucleic Acid Structure]]", "[[Prokaryotic Operons]]", "[[Bacterial Growth and Genetics]]", "[[Viral Structure and Life Cycles]]", "[[Stem Cells and Differentiation]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Recomputed 4^4=256, 4^6=4096, 2^30~1e9; no errors"
---
# Recombinant DNA and Biotechnology

## ELI5
Scientists can cut DNA with molecular scissors, paste a gene into a small circle of DNA, and put it into bacteria that then make the protein for us. Other tools copy DNA millions of times or read it.

## What is actually happening
Recombinant DNA combines DNA from different sources. A typical cloning workflow: cut the gene and a plasmid vector with the same restriction enzyme, join them with DNA ligase, introduce the plasmid into bacteria (transformation), then select bacteria that took it up and grow them to make many copies or the protein.

## MCAT-level detail
**Restriction enzymes**: bacterial endonucleases that cut specific palindromic sequences (4-8 bp; the 5'-to-3' sequence on both strands is the same, e.g., EcoRI cuts G^AATTC). Many leave staggered "sticky ends" with single-stranded overhangs that base-pair with any fragment cut by the same enzyme; some give blunt ends. Cut frequency: a 4-cutter cuts about every 4^4 = 256 bp on average; a 6-cutter every 4^6 = 4096 bp. In bacteria these protect against phage and the host's own DNA is protected by methylation.

**Vectors**: plasmids (origin of replication, antibiotic resistance gene, multiple cloning site; often lacZ for blue-white screening), bacteriophage, BACs and YACs for large inserts, viral vectors for gene therapy. Selection: only cells with the plasmid survive on antibiotic. Blue-white screening: an insert disrupts lacZ, so colonies are white on X-gal; non-recombinants are blue.

**Libraries**: genomic library (all DNA fragments, includes introns) vs cDNA library (made from mRNA with reverse transcriptase; only expressed exons). To express a eukaryotic gene in bacteria, use cDNA because bacteria cannot splice.

**PCR**: amplifies a specific region. Steps per cycle: denature (~95 C), anneal primers (~50-65 C), extend (~72 C) with heat-stable Taq polymerase. Needs template, two primers flanking the target, dNTPs, Mg2+. Copies roughly double each cycle: 2^n after n cycles (30 cycles about 10^9). RT-PCR starts from RNA; qPCR measures amplification in real time (lower Ct means more starting template).

**Detection and analysis**
- Gel electrophoresis: DNA is negative and migrates toward the anode (+); smaller fragments move farther through agarose.
- Southern blot: DNA, Northern: RNA, Western: protein (Southern is named for Edwin Southern; Northern and Western are wordplay on it. Mnemonic: SNoW DRoP = Southern-DNA, Northern-RNA, Western-Protein). Probes (labeled complementary sequences) or antibodies detect the target.
- Sanger sequencing: dideoxynucleotides (ddNTPs, lacking 3'-OH) terminate chains; fragments are separated by size to read the sequence. Next-generation sequencing reads millions of fragments in parallel.
- DNA fingerprinting: STR/VNTR length polymorphisms; RFLP.
- CRISPR-Cas9: guide RNA directs the Cas9 nuclease to a matching DNA sequence next to a PAM site to make a double-strand cut; repair by NHEJ (knockout) or homology-directed repair (precise edit).
- Other: RNAi knockdown; transgenic organisms; knockout mice; reporter genes (GFP, lacZ, luciferase); site-directed mutagenesis.
- Safety/ethics: gene therapy, GMOs, privacy of genetic data.

## How passages test it
A plasmid map lists restriction sites, an antibiotic-resistance gene and lacZ; the student predicts which colonies grow and what colour they are after insertion. A gel image of restriction digests asks to deduce plasmid size or insert orientation. A PCR passage describes a failed amplification (no product when primers fail or annealing temperature too high) or contamination. A blot question asks which technique detects the protein, RNA, or DNA. CRISPR passages ask what happens with and without a repair template.

## Traps and misconceptions
- "Sticky ends can only join with the same fragment." They join with any fragment made by the same enzyme (or compatible ends).
- "Bacteria can express a genomic eukaryotic gene." Introns remain; use cDNA.
- "PCR needs a helicase and primase." High temperature separates strands, and primers are supplied.
- "DNA runs toward the cathode." The negative phosphate backbone goes to the anode (+).
- "Southern blot detects RNA." That is Northern.

## Memory hook
SNoW DRoP: Southern = DNA, Northern = RNA, Western = Protein. Restriction enzymes are "palindrome police": the sequence reads the same 5' to 3' on both strands (GAATTC / CTTAAG).

## Retrieval check
> [!question]- Retrieval check
> 1. Why is a cDNA used to express a human gene in E. coli? **A:** Bacteria cannot splice introns; cDNA has only exons.
> 2. A 6-bp restriction enzyme cuts a random genome how often on average? **A:** About once every 4096 bp (4^6).
> 3. What does a white colony on X-gal mean in blue-white screening? **A:** The plasmid took up an insert that disrupted lacZ (recombinant).

## Connections
[[DNA Replication]] · [[Electrophoresis]] · [[Nucleic Acid Structure]] · [[Prokaryotic Operons]] · [[Bacterial Growth and Genetics]] · [[Viral Structure and Life Cycles]] · [[Stem Cells and Differentiation]]
