---
id: c-translation
concept: translation
title: Translation
subject: bio
topic: 1B
aamc: [1B]
knowledge_type: concept
difficulty: 4
verification: verified
provenance: tutor-generated
sources: ["OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/15-5-ribosomes-and-protein-synthesis", "https://en.wikipedia.org/wiki/Puromycin"]
related: ["[[Genetic Code]]", "[[Transcription]]", "[[RNA Processing in Eukaryotes]]", "[[Organelles]]", "[[Peptide Bond Formation and Hydrolysis]]", "[[Protein Folding and Denaturation]]", "[[Prokaryotic Cell Structure]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Added that puromycin is not bacteria-selective (listed under prokaryote-selective antibiotics)"
---
# Translation

## ELI5
Ribosomes are tiny machines that read the mRNA note three letters at a time and string together amino acids, brought in by delivery molecules called tRNA, to build a protein.

## What is actually happening
The ribosome (rRNA plus proteins; small and large subunits) reads mRNA 5' to 3' and synthesizes protein from the N-terminus to the C-terminus. tRNAs are adaptors: each carries an amino acid at its 3' CCA end and an anticodon that base-pairs with the mRNA codon. Aminoacyl-tRNA synthetases attach the correct amino acid to its tRNA (using ATP; "charging"), and their accuracy is what truly enforces the genetic code.

## MCAT-level detail
**Ribosome sites**: A (aminoacyl; new tRNA enters), P (peptidyl; holds the growing chain), E (exit). Mnemonic: the tRNA moves A to P to E.

**Initiation**: small subunit, mRNA, and initiator tRNA (Met in eukaryotes; N-formylmethionine in bacteria) assemble at the start codon, then the large subunit joins. Eukaryotes: eIF4E binds the 5' cap and the small subunit scans for the first AUG (Kozak context). Prokaryotes: the Shine-Dalgarno sequence in mRNA pairs with 16S rRNA, which allows internal starts on polycistronic mRNA.

**Elongation** (repeated cycle): (1) aminoacyl-tRNA enters the A site (EF-Tu in bacteria, uses GTP); (2) peptidyl transferase (a ribozyme in the large subunit rRNA) forms the peptide bond, transferring the chain from the P-site tRNA onto the amino group of the A-site amino acid; (3) translocation (EF-G in bacteria, uses GTP) moves the ribosome 3 nucleotides; the empty tRNA leaves from E.

**Termination**: a stop codon in the A site is bound by release factor, which triggers hydrolysis of the chain from the tRNA; the ribosome subunits dissociate.

| | Prokaryote | Eukaryote |
|---|---|---|
| Ribosome | 70S (30S + 50S) | 80S (40S + 60S) |
| rRNAs | 16S small; 23S, 5S large | 18S small; 28S, 5.8S, 5S large |
| Initiator | fMet | Met |
| Location | cytoplasm, coupled to transcription | cytosol or rough ER (nuclear separation) |

(S is the Svedberg sedimentation unit, not additive: 30S + 50S = 70S.)

**Energy cost**: charging a tRNA uses ATP (2 high-energy phosphate bonds, since AMP + PPi are produced); elongation uses 1 GTP for entry and 1 GTP for translocation. So about 4 high-energy phosphate bonds per peptide bond.

**Targeting**: proteins with an N-terminal signal sequence are recognized by the signal recognition particle (SRP), which moves the ribosome to the rough ER; the protein is threaded into the ER lumen. This route supplies secreted, membrane, and lysosomal proteins. Free ribosomes make cytosolic, nuclear, mitochondrial and peroxisomal proteins.

**Post-translational modification**: folding with chaperones, disulfide formation in ER, glycosylation, phosphorylation, proteolytic cleavage (zymogen activation).

**Antibiotics exploit prokaryotic differences**: tetracycline (blocks A-site tRNA entry), aminoglycosides (30S; misreading), macrolides and chloramphenicol (50S), puromycin (premature termination by mimicking an aminoacyl-tRNA; not selective, it also blocks eukaryotic ribosomes).

## How passages test it
A passage gives an mRNA sequence and asks for the peptide, or the effect of a mutation in the Shine-Dalgarno/Kozak sequence. A drug that binds the 50S subunit is described and the student explains why it kills bacteria but not human cells. A pulse-chase or fractionation experiment shows secretory protein in rough ER vs cytosol and asks about the signal sequence. Counting questions: how many amino acids from a given mRNA length, how many GTP are consumed.

## Traps and misconceptions
- "The ribosome moves 3' to 5'." It moves 5' to 3' along mRNA.
- "The peptide bond is made by a protein enzyme." The catalyst is rRNA (ribozyme).
- "Protein is built from C to N." N to C.
- "The ribosome is membrane-bound." Ribosomes are not membrane-bound organelles; they attach to the ER.
- "Eukaryotic initiator is fMet." Only bacteria and mitochondria.
- Energy accounting: forgetting the ATP spent on tRNA charging.

## Memory hook
APE: A site Arrives, P site Pairs/builds, E site Exits. The ribosome reads left to right like English, 5' to 3', and builds from the Nice end (N) to the Cool end (C).

## Retrieval check
> [!question]- Retrieval check
> 1. Which ribosomal component catalyzes peptide bond formation? **A:** 23S rRNA (prokaryotes) or large-subunit rRNA (eukaryotes), a ribozyme.
> 2. How is the correct amino acid matched to its tRNA? **A:** Aminoacyl-tRNA synthetase attaches it using ATP.
> 3. Why is tetracycline selective for bacteria? **A:** It binds the bacterial 30S subunit; eukaryotic ribosomes are 80S and differ.

## Connections
[[Genetic Code]] · [[Transcription]] · [[RNA Processing in Eukaryotes]] · [[Organelles]] · [[Peptide Bond Formation and Hydrolysis]] · [[Protein Folding and Denaturation]] · [[Prokaryotic Cell Structure]]
