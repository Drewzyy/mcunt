---
id: c-dna-replication
concept: dna-replication
title: DNA Replication
subject: bio
topic: 1B
aamc: [1B]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/14-3-basics-of-dna-replication", "OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/14-4-dna-replication-in-prokaryotes", "OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/14-5-dna-replication-in-eukaryotes"]
related: ["[[Nucleic Acid Structure]]", "[[DNA Repair]]", "[[Cell Cycle and Mitosis]]", "[[Prokaryotic Cell Structure]]", "[[Cancer and Cell Cycle Control]]", "[[Recombinant DNA and Biotechnology]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Okazaki sizes (1000-2000 vs 100-200 nt) and E. coli 4.6 Mb / ~40 min arithmetic checked, no errors; full note not exhaustively source-checked"
---
# DNA Replication

## ELI5
Before a cell divides it has to copy all its DNA. An enzyme unzips the double helix and other enzymes build a new matching strand on each side, so you end up with two identical copies, each holding one old and one new strand.

## What is actually happening
Replication is semiconservative: each daughter helix contains one parental and one new strand (Meselson-Stahl, using 15N/14N density centrifugation). It starts at origins of replication, where initiator proteins and helicase open the DNA to form two replication forks that move in opposite directions (bidirectional replication).

DNA polymerase can only add nucleotides to a free 3'-OH and so synthesizes 5' to 3' (the incoming dNTP's 5' triphosphate is attacked by the primer's 3'-OH; release of pyrophosphate and its hydrolysis drive the reaction). Because the strands are antiparallel, the leading strand is made continuously toward the fork, and the lagging strand is made discontinuously in Okazaki fragments away from the fork. Each fragment needs its own RNA primer.

## MCAT-level detail
**Order of events at a fork**
1. Initiator proteins (DnaA in E. coli; ORC in eukaryotes) bind the origin. Origins are AT-rich (fewer H-bonds, easier to melt).
2. Helicase unwinds the helix (uses ATP). Single-strand binding proteins (SSBs) keep strands apart. Topoisomerase (gyrase in bacteria, a type II topoisomerase) relieves the positive supercoils ahead of the fork by cutting and resealing.
3. Primase (an RNA polymerase) lays down a short RNA primer, giving a 3'-OH.
4. DNA polymerase extends: in E. coli, Pol III is the main replicative polymerase; Pol I removes RNA primers (5' to 3' exonuclease) and fills gaps. In eukaryotes, Pol alpha-primase starts, Pol delta (lagging) and Pol epsilon (leading) extend.
5. DNA ligase seals nicks between Okazaki fragments (forms the phosphodiester bond; uses ATP or NAD+).

**Proofreading and fidelity**: polymerases have 3' to 5' exonuclease activity, so they can back up and remove a mismatched nucleotide. Overall error rate is roughly 1 per 10^9-10^10 bases after proofreading and mismatch repair. Mismatch repair distinguishes the new strand (in E. coli by lack of methylation; in eukaryotes by nicks/PCNA).

| Feature | Prokaryotes | Eukaryotes |
|---|---|---|
| Origins | one (oriC) | many per chromosome |
| Main polymerases | Pol III, Pol I | delta, epsilon, alpha |
| Genome | circular | linear, needs telomerase |
| Okazaki fragment size | ~1000-2000 nt | ~100-200 nt |
| Speed | ~1000 nt/s | ~50-100 nt/s (OpenStax: ~100 nt/s) |

**Telomeres and the end-replication problem**: the lagging strand cannot be primed at the extreme 3' end of a linear template, so the 3' overhang shortens each cycle. Telomerase (a ribonucleoprotein reverse transcriptase carrying its own RNA template) extends telomeres. It is active in germ cells, stem cells, and most cancers, but low or absent in most somatic cells.

**Rate math**: a 4.6 Mb E. coli chromosome with two forks at 1000 nt/s takes about 4.6e6 / 2000 = 2300 s, roughly 40 minutes. Bacteria can start new rounds before the previous finishes, so doubling time can be shorter than replication time.

Reverse transcriptase (retroviruses) synthesizes DNA from an RNA template; it lacks proofreading, contributing to rapid viral mutation.

## How passages test it
A figure of a replication bubble with labeled arrows asks which strand is lagging or where primase acts. A mutant lacking helicase, ligase, primase, or the 3' to 5' exonuclease domain is described and the student predicts the result (unjoined Okazaki fragments, no priming, increased mutation rate). Density-gradient data from a Meselson-Stahl style experiment ask what bands appear after two generations in light medium (half hybrid, half light). Drugs such as fluoroquinolones (inhibit gyrase) or nucleoside analogs (chain terminators lacking a 3'-OH, like AZT or acyclovir) are tested by asking why the chain stops.

## Traps and misconceptions
- "DNA polymerase can start a chain on its own." It needs a primer with a 3'-OH.
- "The lagging strand is synthesized 3' to 5'." Every strand is synthesized 5' to 3'; the lagging strand template is simply read in the direction away from the fork.
- "Primase makes DNA." It makes RNA primers.
- Mixing up Pol I and Pol III roles in E. coli.
- "Replication is conservative." Semiconservative.
- "Helicase and topoisomerase do the same thing." Helicase separates strands; topoisomerase relieves torsional strain.

## Memory hook
Polymerase is a train that can only lay track in one direction (5' to 3') and needs a starter piece of track (primer). On the lagging strand the train keeps backing up and starting again: Okazaki "hiccups", sewn together by ligase "glue".

## Retrieval check
> [!question]- Retrieval check
> 1. Which enzyme provides the 3'-OH that DNA polymerase extends? **A:** Primase, which synthesizes a short RNA primer.
> 2. Why does a cell lacking DNA ligase accumulate short fragments on only one strand? **A:** Okazaki fragments occur on the lagging strand only; without ligase nicks stay unsealed.
> 3. Why are eukaryotic chromosomes shortened without telomerase? **A:** The lagging strand cannot be primed at the very end, so the 3' overhang is lost each round.

## Connections
[[Nucleic Acid Structure]] · [[DNA Repair]] · [[Cell Cycle and Mitosis]] · [[Prokaryotic Cell Structure]] · [[Cancer and Cell Cycle Control]] · [[Recombinant DNA and Biotechnology]]
