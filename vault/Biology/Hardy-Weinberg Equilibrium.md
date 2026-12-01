---
id: c-hardy-weinberg-equilibrium
concept: hardy-weinberg-equilibrium
title: Hardy-Weinberg Equilibrium
subject: bio
topic: 1C
aamc: [1C]
knowledge_type: concept
difficulty: 4
verification: verified
provenance: tutor-generated
sources: ["OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/19-1-population-evolution", "OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/19-2-population-genetics", "https://en.wikipedia.org/wiki/Hardy%E2%80%93Weinberg_principle"]
related: ["[[Evolution and Natural Selection]]", "[[Mendelian Inheritance]]", "[[Mutation Types]]", "[[Statistics and Data Interpretation]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Recomputed all examples (2pq=0.0198, 198x ratio, 16/48/36, X-linked 0.64% and 14.7%, 0.32); no errors"
---
# Hardy-Weinberg Equilibrium

## ELI5
If nothing is pushing a population to change, the mix of gene versions stays the same from generation to generation. This gives scientists a baseline to measure whether evolution is happening.

## What is actually happening
The Hardy-Weinberg principle describes allele and genotype frequencies in an ideal population. For a gene with two alleles, with frequencies p (A) and q (a), p + q = 1. After one generation of random mating, genotype frequencies are p^2 (AA), 2pq (Aa), q^2 (aa), which sum to 1. If these conditions hold, allele frequencies do not change across generations and genotype frequencies reach equilibrium after a single generation of random mating.

## MCAT-level detail
**Five conditions (no evolution)**
1. No mutation. 2. No gene flow (migration). 3. Random mating (no assortative mating). 4. No natural selection (all genotypes equally fit). 5. Large population (no genetic drift).
Violation of any condition can shift allele frequencies; non-random mating (e.g., inbreeding) changes genotype frequencies (more homozygotes) without changing allele frequencies.

**Equations**
- p + q = 1 (alleles); p^2 + 2pq + q^2 = 1 (genotypes).
- Start from the recessive phenotype because it is homozygous: q^2 = frequency of affected people; q = sqrt(q^2); p = 1 - q.
- Worked example: a recessive disease affects 1 in 10,000 (q^2 = 0.0001). q = 0.01, p = 0.99. Carrier frequency 2pq = 2(0.99)(0.01) = 0.0198, about 2%, roughly 1 in 50. Carriers are about 200 times more common than affected people. (Do not use 2q; use 2pq, though 2q is a good approximation when q is small.)
- Dominant phenotype frequency = p^2 + 2pq = 1 - q^2.
- Given that 36% show a recessive trait: q = 0.6, p = 0.4, AA = 16%, Aa = 48%, aa = 36%.
- X-linked genes: for males, the phenotype frequency equals the allele frequency (q); for females, q^2. Example: if 8% of males are colorblind, q = 0.08, about 0.64% of females are affected and 2pq = 14.7% are carriers.
- Testing equilibrium: compare observed and expected genotype counts with a chi-square test (degrees of freedom = number of genotype classes - number of alleles = 1 for two alleles).

**Interpretations**
- Allele frequency changes mean evolution. Drift (random, strongest in small populations: founder effect, bottleneck), selection, gene flow, and mutation are the evolutionary forces.
- Selection against a recessive allele removes it slowly because most copies hide in heterozygotes.
- Heterozygote advantage (sickle-cell/malaria) maintains deleterious alleles.
- Real populations never fully meet all conditions; the model is a null hypothesis.

## How passages test it
A passage gives a disease incidence and asks the carrier frequency or the probability two random people are both carriers. A table of genotype counts in two generations asks whether the population is at equilibrium, or which assumption is violated (excess homozygotes, inbreeding or population structure). A scenario describes a small island population or a bottleneck, then asks about drift and allele frequency change. Questions on allele frequencies after migration of individuals (weighted average of frequencies).

## Traps and misconceptions
- "q^2 is the carrier frequency." q^2 is the affected frequency; carriers are 2pq.
- "p^2 is the dominant phenotype frequency." p^2 is homozygous dominant; the dominant phenotype is p^2 + 2pq.
- "Dominant alleles increase in frequency over time." Dominance does not change frequency without selection.
- "Non-random mating changes allele frequency." Changes genotype distribution only.
- "The 2pq of 0.0198 is about 2q = 0.02, so any rule 2q is exact." It is approximate for small q only.

## Memory hook
"Pee squared plus two pee-cue plus cue squared = 1": p^2 + 2pq + q^2. Start from the sure thing: the recessive homozygote (q^2) is the only one you can see for certain.

## Retrieval check
> [!question]- Retrieval check
> 1. Recessive trait frequency is 4%. What is the carrier frequency? **A:** q = 0.2, p = 0.8; 2pq = 0.32 (32%).
> 2. Does inbreeding change allele frequencies? **A:** No, it increases homozygosity (genotype frequencies) but not allele frequencies.
> 3. Name the five conditions for H-W equilibrium. **A:** No mutation, no migration, random mating, no selection, large population.

## Connections
[[Evolution and Natural Selection]] · [[Mendelian Inheritance]] · [[Mutation Types]] · [[Statistics and Data Interpretation]]
