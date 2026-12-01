---
id: c-genetic-code
concept: genetic-code
title: Genetic Code
subject: bio
topic: 1B
aamc: [1B]
knowledge_type: concept
difficulty: 2
verification: verified
provenance: tutor-generated
sources: ["OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/15-1-the-genetic-code"]
related: ["[[Translation]]", "[[Mutation Types]]", "[[Transcription]]", "[[Amino Acid Structure and Classification]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Full pass; no errors"
---
# Genetic Code

## ELI5
The genetic code is a dictionary. Every three letters of mRNA stand for one amino acid, or for stop. Almost every living thing uses the same dictionary.

## What is actually happening
Messenger RNA is read in non-overlapping triplets called codons. With four bases there are 4^3 = 64 codons: 61 specify amino acids and 3 are stop codons (UAA, UAG, UGA). AUG codes for methionine and is the usual start codon. The reading frame is set by the start codon.

## MCAT-level detail
- **Degenerate (redundant)**: 20 amino acids but 61 sense codons, so most amino acids have multiple codons. Not ambiguous: each codon specifies only one amino acid. Met (AUG) and Trp (UGG) have only one codon.
- **Wobble**: the third codon position pairs less strictly with the tRNA anticodon (for example G-U pairing; inosine in the anticodon pairs with U, C, A). Therefore codons that differ at the third base often encode the same amino acid, which buffers mutations. Fewer than 61 different tRNAs are needed.
- **Nearly universal**: the same code in bacteria, archaea, and eukaryotes, supporting common ancestry and allowing expression of human genes in bacteria. Exceptions: mitochondria use slightly different assignments (for example UGA codes for Trp).
- **Nonoverlapping, no punctuation** between codons; the frame is set by the start site.
- Read 5' to 3' on mRNA; the anticodon on tRNA is antiparallel to the codon. mRNA codon 5'-AUG-3' pairs with anticodon 3'-UAC-5' (written 5'-CAU-3').
- Consequences of changes (see Mutation Types): silent (same amino acid), missense (different amino acid), nonsense (to stop), frameshift (insertion or deletion not a multiple of 3 shifts the whole downstream frame; multiples of 3 add or remove amino acids but keep frame).
- Number of nucleotides: a protein of n amino acids needs 3n coding nucleotides, plus 3 for the stop codon.
- Selenocysteine (UGA with a special context) and pyrrolysine are rare exceptions; the MCAT will not require them.
- Number of possible sequences: for a peptide of length n, 20^n; for an mRNA region of length L, 4^L.

## How passages test it
Questions hand over a short mRNA or DNA sequence and ask for the peptide, usually with a codon table printed in the passage (no need to memorize it, but know AUG start and the three stop codons). A mutation table lists changes in a gene and the student classifies each as silent, missense, nonsense, or frameshift. A passage may add one or two nucleotides and ask about reading frame, or ask why a change at the third position is usually tolerated.

## Traps and misconceptions
- "The code is ambiguous." It is redundant, not ambiguous.
- "Stop codons code for an amino acid." They are recognized by release factors, not tRNAs.
- "A deletion of 3 bases always causes frameshift." It keeps the frame (removes one amino acid, unless it creates or removes a stop).
- "The code is read from the template DNA strand." It is defined on mRNA (same as coding strand with U).

## Memory hook
Three-letter words: "AUG = Always Used to Get started"; stops are U-A-A "U Are Away", U-A-G "U Are Gone", U-G-A "U Go Away".

## Retrieval check
> [!question]- Retrieval check
> 1. How many codons code for amino acids? **A:** 61 (64 total minus 3 stop codons).
> 2. Why is a third-position mutation often silent? **A:** Redundancy and wobble: many codons differing at the third base encode the same amino acid.
> 3. A single-nucleotide insertion in the middle of a coding region typically causes what? **A:** A frameshift altering all downstream amino acids, often creating an early stop.

## Connections
[[Translation]] · [[Mutation Types]] · [[Transcription]] · [[Amino Acid Structure and Classification]]
