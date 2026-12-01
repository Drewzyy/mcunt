---
id: c-linkage-and-recombination-frequency
concept: linkage-and-recombination-frequency
title: Linkage and Recombination Frequency
subject: bio
topic: 1C
aamc: [1C]
knowledge_type: concept
difficulty: 4
verification: verified
provenance: tutor-generated
sources: ["OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/13-1-chromosomal-theory-and-genetic-linkage", "https://en.wikipedia.org/wiki/Genetic_linkage"]
related: ["[[Mendelian Inheritance]]", "[[Meiosis and Genetic Variability]]", "[[Hardy-Weinberg Equilibrium]]", "[[Statistics and Data Interpretation]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Recomputed 120/1000=12 cM and 100/1000=10 cM; no errors"
---
# Linkage and Recombination Frequency

## ELI5
Genes that sit close together on the same chromosome tend to travel together, like two houses on the same street. The farther apart two genes are, the more often a swap (crossing over) separates them. Counting swaps lets scientists draw a map.

## What is actually happening
Independent assortment assumes genes on different chromosomes. Genes on the same chromosome are linked and are inherited together unless crossing over between them separates them. The probability of a crossover between two loci increases with the physical distance between them, which allows mapping.

## MCAT-level detail
**Definitions**
- Parental (nonrecombinant) gametes carry the original allele combinations on each chromosome; recombinant gametes carry new combinations produced by crossing over.
- Recombination frequency (RF) = (recombinant offspring / total offspring) x 100%.
- 1% recombination = 1 map unit = 1 centimorgan (cM).
- Maximum RF is 50%, which is the same as independent assortment (unlinked or very far apart on the same chromosome). RF cannot exceed 50% because double crossovers cancel in the count.

**How to do the problem** (testcross AaBb x aabb, results reported by phenotype)
1. The most frequent classes are the parental types, which tells you the original arrangement (phase) in the heterozygote (cis AB/ab vs trans Ab/aB).
2. The two least frequent are recombinants. Example: 440 AB, 440 ab, 60 Ab, 60 aB (total 1000): recombinants = 120, so RF = 12%, the genes are 12 map units apart.
3. Three-point cross: determine gene order (the double-crossover class is the rarest; the gene whose parental allele has switched in the double crossovers is in the middle). Distances for adjacent pairs = (single recombinants + double crossovers) / total, and the total distance A-C is approximately the sum of A-B and B-C (the double crossovers are counted twice, in each interval). Expected doubles = RF1 x RF2 (as decimals) x N; coefficient of coincidence = observed doubles / expected; interference = 1 - coefficient of coincidence (positive interference: one crossover reduces the chance of another nearby).
4. Map distances are additive over short distances; for large distances, double crossovers cause underestimates.

**Interpretation**
- RF < 50%: linkage. RF = 50%: independent.
- In a dihybrid cross of linked genes, the F2 ratio departs from 9:3:3:1.
- Crossover frequency is not uniform: hot spots, and less near centromeres; recombination also differs in males and females.
- Sex linkage is separate: genes on X (or Y); recombination in males is limited to the pseudoautosomal regions.
- Linkage disequilibrium and haplotypes: alleles near each other are inherited together in populations, used in genome-wide association studies.
- Cis vs trans: in the heterozygote, which alleles are on the same chromosome matters.

## How passages test it
A testcross offspring count table is given (often with 4 or 8 classes) and the student computes the map distance or identifies the heterozygote's arrangement. A question may give two distances (A-B = 10 cM, B-C = 5 cM) and ask for possible A-C values (15 or 5) or how many recombinants appear in a total. A passage describes Morgan's Drosophila data in which parental types exceed 25% each. Another asks why an RF of 60% cannot be reported.

## Traps and misconceptions
- "RF can reach 100%." Capped at 50%.
- "Recombinants are the most numerous classes." Parental types are most numerous when genes are linked.
- "Map units are physical distances." They are genetic distances reflecting crossover frequency.
- Forgetting that for a double heterozygote the phase decides which classes are parental.
- Counting double-crossovers only once in a three-point cross when calculating each interval.

## Memory hook
"Few swaps = close neighbors." 1% RF = 1 cM, "one centimorgan, one in a hundred gametes crossed." Past 50% you cannot tell whether genes are on different chromosomes: "50 is the coin toss".

## Retrieval check
> [!question]- Retrieval check
> 1. Offspring: 450 AB, 450 ab, 50 Ab, 50 aB. What is the distance between genes A and B? **A:** 10 map units (100/1000 x 100).
> 2. What does an RF of 50% imply? **A:** The genes assort independently (unlinked or very far apart).
> 3. In a three-point cross, which class identifies the middle gene? **A:** The rarest class (double crossovers); the allele that has switched relative to parental is the middle gene.

## Connections
[[Mendelian Inheritance]] · [[Meiosis and Genetic Variability]] · [[Hardy-Weinberg Equilibrium]] · [[Statistics and Data Interpretation]]
