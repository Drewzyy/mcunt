---
id: c-mendelian-inheritance
concept: mendelian-inheritance
title: Mendelian Inheritance
subject: bio
topic: 1C
aamc: [1C]
knowledge_type: concept
difficulty: 3
verification: verified
provenance: tutor-generated
sources: ["OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/12-2-characteristics-and-traits", "OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/12-3-laws-of-inheritance"]
related: ["[[Meiosis and Genetic Variability]]", "[[Linkage and Recombination Frequency]]", "[[Hardy-Weinberg Equilibrium]]", "[[Mutation Types]]", "[[Evolution and Natural Selection]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Full pass; probabilities recomputed; no errors"
---
# Mendelian Inheritance

## ELI5
You get one copy of each gene from each parent. Some versions are bossy (dominant) and hide the quiet ones (recessive). Probability decides which copies end up in a child, like flipping coins.

## What is actually happening
Mendel's two laws follow from how chromosomes behave in meiosis. The law of segregation: the two alleles of a gene separate into different gametes (anaphase I separates homologs). The law of independent assortment: alleles of different genes sort independently, true only when the genes are on different chromosomes or far apart on the same one (see linkage).

Genotype is the allele combination (homozygous or heterozygous); phenotype is the observed trait. A dominant allele shows in the heterozygote; a recessive allele shows only in the homozygote.

## MCAT-level detail
**Crosses**
- Monohybrid Aa x Aa: genotypes 1 AA : 2 Aa : 1 aa; phenotypes 3 dominant : 1 recessive.
- Testcross: unknown dominant-phenotype individual x homozygous recessive (aa). All dominant offspring suggests AA; a 1:1 ratio shows Aa.
- Dihybrid AaBb x AaBb (independent genes): 9 : 3 : 3 : 1 phenotypes. Testcross AaBb x aabb: 1:1:1:1.
- Use the product rule (independent events, "and": multiply) and sum rule ("or", mutually exclusive: add). Example: Aa x Aa, probability of a child that is aa and Bb from Bb x Bb: 1/4 x 1/2 = 1/8. Probability that at least one of 3 children is affected = 1 - (3/4)^3.
- Number of gamete types from a genotype with n heterozygous independent genes = 2^n.

**Pedigree reasoning**
| Pattern | Clues |
|---|---|
| Autosomal recessive | skips generations; affected children of unaffected carriers; males and females equal; consanguinity raises risk |
| Autosomal dominant | every affected person has an affected parent; vertical transmission |
| X-linked recessive | more males affected; no male-to-male transmission; affected male's daughters are carriers; carrier mothers pass to ~50% of sons |
| X-linked dominant | affected fathers pass to all daughters, no sons |
| Mitochondrial | inherited only from the mother; all children of an affected mother can be affected |
Males are hemizygous for X-linked genes (one allele, so recessive alleles are expressed).

**Deviations from simple dominance**
- Incomplete dominance: heterozygote intermediate (red x white gives pink; F2 1:2:1 phenotype).
- Codominance: both alleles fully expressed (ABO: IA and IB; AB blood type).
- Multiple alleles (ABO: IA, IB, i; three alleles in the population but any person has two).
- Epistasis: one gene masks another (coat color in Labrador retrievers; modified ratios such as 9:3:4).
- Pleiotropy: one gene affects several traits (sickle-cell allele, Marfan syndrome).
- Polygenic traits: many genes, continuous variation (height, skin color).
- Penetrance (fraction of genotype carriers showing the phenotype) and expressivity (degree of expression). Environmental effects, imprinting, and sex-limited traits.
- Lethal alleles change expected ratios (2:1 instead of 3:1).
- Aneuploidy and chromosomal disorders are covered under meiosis (nondisjunction).

## How passages test it
A pedigree is shown and the student determines the inheritance mode, then computes the probability for a hypothetical child. A phenotypic ratio table from a cross (e.g., 9:3:3:1, 3:1, or 1:1:1:1 or modified) is given and the student infers linkage, epistasis or lethality. A passage with a dihybrid testcross reports unequal numbers and the student concludes linked genes. Blood-type paternity or transfusion questions test codominance (type AB x type O cannot give AB or O children).

## Traps and misconceptions
- "Dominant means common or healthy." Dominance concerns expression, not frequency or fitness (Huntington disease is dominant and harmful, polydactyly dominant but rare).
- "A 3:1 ratio will appear in every family of four." Ratios are probabilities, each child independent: the 'gambler's fallacy'.
- "A carrier mother and unaffected father have a 25% chance of an affected child (X-linked recessive)." It is 50% of sons affected, 0% of daughters affected (50% carriers); overall 25% of children are affected sons.
- "Mitochondrial disease passes from father." Maternal inheritance.
- Mixing incomplete dominance and codominance: blend vs both alleles visible side by side.

## Memory hook
"Segregation separates the alleles; assortment sorts the genes." For X-linked recessive: "Dads give daughters their X (so no father-to-son)". Boys have just one X, nowhere to hide.

## Retrieval check
> [!question]- Retrieval check
> 1. Aa x Aa: probability of aa? **A:** 1/4.
> 2. Testcross of AaBb x aabb gives equal numbers of four classes. What does that indicate? **A:** The genes assort independently (unlinked).
> 3. An unaffected couple has an affected son with an X-linked recessive disorder. What is the mother's genotype? **A:** Carrier (heterozygous XAXa).

## Connections
[[Meiosis and Genetic Variability]] · [[Linkage and Recombination Frequency]] · [[Hardy-Weinberg Equilibrium]] · [[Mutation Types]] · [[Evolution and Natural Selection]]
