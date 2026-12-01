---
id: c-nucleic-acid-structure
concept: nucleic-acid-structure
title: Nucleic Acid Structure
subject: bio
topic: 1B
aamc: [1B]
knowledge_type: concept
difficulty: 2
verification: verified
provenance: tutor-generated
sources: ["OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/14-2-dna-structure-and-sequencing"]
related: ["[[DNA Replication]]", "[[Transcription]]", "[[Carbohydrate Structure]]", "[[Thermodynamics: enthalpy, entropy, Gibbs free energy]]", "[[Spectroscopy (IR, UV-Vis, NMR)]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Full pass; no errors"
---
# Nucleic Acid Structure

## ELI5
DNA is a twisted ladder. The sides are sugar and phosphate, and each rung is two letters that only fit together one way (A with T, G with C). The order of the letters along the ladder is the instruction book.

## What is actually happening
A nucleotide has three parts: a pentose sugar, a phosphate, and a nitrogenous base. The base is attached to C1' of the sugar (N-glycosidic bond) and the phosphate to C5'. Nucleotides join by phosphodiester bonds: the 3'-OH of one sugar attacks the 5'-phosphate of the next incoming nucleotide. Every strand therefore has a free 5' end (phosphate) and a free 3' end (OH) and is read and built 5' to 3'.

In DNA, two strands run antiparallel and wind into a right-handed double helix (B-form under physiological conditions). Bases stack in the interior; the negatively charged sugar-phosphate backbone faces the water and the counterions. Complementary bases pair by hydrogen bonds: A=T (2 H-bonds), G≡C (3 H-bonds). Base stacking (hydrophobic and van der Waals interactions between adjacent flat bases) contributes more to helix stability than the hydrogen bonds themselves.

## MCAT-level detail
| Feature | DNA | RNA |
|---|---|---|
| Sugar | 2'-deoxyribose (no 2'-OH) | ribose (has 2'-OH) |
| Pyrimidines | C, T | C, U |
| Purines | A, G | A, G |
| Typical structure | double helix | usually single-stranded; folds into hairpins, stems, tertiary structures |
| Stability | stable (no 2'-OH to attack the backbone) | more labile, hydrolyzed in base |

- Purines (A, G) are double-ring; pyrimidines (C, T, U) single-ring. Pairing is always one purine with one pyrimidine, so the helix has uniform width (about 2 nm).
- Chargaff's rules: in double-stranded DNA, %A = %T and %G = %C, so purines = pyrimidines. These do NOT hold for single-stranded DNA or most RNA.
- GC content raises melting temperature (Tm) because of 3 vs 2 H-bonds and better stacking. Denaturation (melting) separates strands; it raises absorbance at 260 nm (hyperchromic effect) because unstacked bases absorb more UV. Higher salt stabilizes the duplex by shielding phosphate repulsion; low salt lowers Tm.
- Nucleic acids absorb at 260 nm; proteins at 280 nm. A260/A280 near 1.8 suggests pure DNA, near 2.0 pure RNA.
- Eukaryotic DNA is wrapped around histone octamers (two each of H2A, H2B, H3, H4) to form nucleosomes; H1 is the linker histone. Histones are rich in lysine and arginine (positive) to bind the negative backbone. Prokaryotic chromosomes are usually circular and supercoiled, without histones.
- Nucleotide numbering: purine N9 or pyrimidine N1 bonds to C1' of the sugar. Nucleoside = base + sugar; nucleotide = base + sugar + phosphate(s).
- Telomeres: repeated TTAGGG (human) at chromosome ends with a 3' overhang; centromeres are the attachment site for kinetochore.

## How passages test it
A passage gives the base composition of DNA from several species or a virus and asks which is double-stranded: if A does not equal T, the genome is single-stranded (or RNA). A melting-curve figure plots A260 vs temperature for two samples; the one with the higher midpoint has more GC pairs. Another asks what happens to Tm when a sample is moved to low-salt buffer or when formamide is added. Restriction fragments and primers are often designed with GC content in mind. The reasoning step is linking structure (H-bond count, stacking, charge) to an observable.

## Traps and misconceptions
- "Hydrogen bonds hold the helix together mostly." Stacking is the larger contribution; H-bonds give specificity.
- "Chargaff's rules apply to all nucleic acids." Only to double-stranded DNA.
- "Uracil replaces thymine in DNA at some sites by design." U in DNA is damage (deaminated cytosine) and is repaired; T is 5-methyluracil.
- "The 5' end of a strand has the OH." The 5' end has the phosphate; the 3' end has the free OH.
- "RNA is single-stranded so it has no structure." It forms extensive intramolecular base pairs (tRNA cloverleaf, rRNA, hairpins).

## Memory hook
A and T are a 2-pin plug, G and C a 3-pin plug (more pins, harder to pull out). 5' has the Phosphate party hat; 3' has the OH (oh-no, the end).

## Retrieval check
> [!question]- Retrieval check
> 1. Why does a DNA sample with 60% GC melt at a higher temperature than one with 40% GC? **A:** GC pairs have 3 H-bonds and stronger stacking, so more energy is needed to separate strands.
> 2. A virus genome is 30% A, 20% T, 25% G, 25% C. What can you conclude? **A:** A does not equal T, so it is not ordinary double-stranded DNA; likely single-stranded.
> 3. What happens to A260 when dsDNA is heated past Tm and why? **A:** It rises (hyperchromic effect) because unstacked, single bases absorb more UV.

## Connections
[[DNA Replication]] · [[Transcription]] · [[Carbohydrate Structure]] · [[Thermodynamics: enthalpy, entropy, Gibbs free energy]] · [[Spectroscopy (IR, UV-Vis, NMR)]]
