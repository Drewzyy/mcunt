---
id: c-bacterial-growth-and-genetics
concept: bacterial-growth-and-genetics
title: Bacterial Growth and Genetics
subject: bio
topic: 2B
aamc: [2B]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/10-5-prokaryotic-cell-division", "OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/22-1-prokaryotic-diversity"]
related: ["[[Prokaryotic Cell Structure]]", "[[Prokaryotic Operons]]", "[[Recombinant DNA and Biotechnology]]", "[[Viral Structure and Life Cycles]]", "[[Evolution and Natural Selection]]", "[[Mutation Types]]", "[[DNA Replication]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Hfr/F+ conjugation, generalized vs specialized transduction, Luria-Delbruck checked as standard textbook content, no errors; full note not exhaustively source-checked"
---
# Bacterial Growth and Genetics

## ELI5
Bacteria multiply by splitting in two, and when conditions are right they can double every 20 minutes. They do not have sex, but they can swap bits of DNA with each other, which is how they pass on traits like drug resistance.

## What is actually happening
Bacteria reproduce asexually by binary fission (replication of the circular chromosome, then septum formation by the FtsZ ring). Because each division doubles the population, growth is exponential, and with short generation times and large populations, mutations and horizontal gene transfer supply rapid evolution.

## MCAT-level detail
**Growth curve (batch culture)**
1. Lag phase: cells adapt, no net increase.
2. Log (exponential) phase: doubling at maximal rate; N = N0 x 2^n where n = number of generations = t / generation time. Example: 10^3 cells, generation time 30 min, 5 h gives 10 generations = 10^3 x 2^10, about 10^6 cells.
3. Stationary phase: nutrient depletion and waste accumulation; growth = death.
4. Death (decline) phase.
Plot on log scale for straight-line log phase. Antibiotics like penicillin act on actively growing (log phase) cells.

**Sources of genetic variation**
- Mutation: rapid because of short generation time and large populations; random with respect to need (Luria-Delbruck fluctuation test, replica plating).
- Horizontal gene transfer:
  - Transformation: uptake of naked DNA from the environment (Griffith's experiment; Avery, MacLeod, McCarty showed the transforming principle is DNA). Competence can be natural or induced (CaCl2, heat shock, electroporation in labs).
  - Conjugation: direct transfer through a sex pilus. The F (fertility) plasmid carries genes for the pilus and transfer. F+ cells donate a copy of the F plasmid (one strand transferred, rolling-circle, the recipient becomes F+). Hfr cells have the F factor integrated in the chromosome; transfer starts at the origin and usually transfers only part of the chromosome (so the recipient rarely becomes Hfr). Time-of-entry mapping of genes uses interrupted mating. R plasmids spread antibiotic resistance, sometimes multi-drug.
  - Transduction: bacteriophage carries bacterial DNA between cells. Generalized (random bacterial DNA packaged by mistake during lytic cycle) vs specialized (lysogenic phage excises imprecisely and carries adjacent genes, e.g., lambda with gal or bio genes).
- Transposons (mobile elements; "jumping genes"): insertion sequences and composite transposons carrying resistance genes; can move between chromosome and plasmids.
- Recombination: integrating incoming DNA by homologous recombination (RecA).

**Antibiotic resistance**: mechanisms include enzymes that destroy the drug (beta-lactamase), altered targets (PBP2a in MRSA), efflux pumps, reduced permeability. Selection by antibiotic use enriches pre-existing resistant cells, which then spread vertically (by division) and horizontally (plasmids).

**Gene regulation**: operons (see Prokaryotic Operons); quorum sensing (autoinducers regulate group behavior, e.g., biofilms and bioluminescence); two-component systems; sporulation.

**Lab/clinical**: selective vs differential media; colony forming units; plasmid vectors (cloning); minimum inhibitory concentration.

Note the 'bacterial sex' is not reproduction because it does not increase cell number.

## How passages test it
A growth-curve graph is given with an antibiotic added at some time, and the student describes the effect. A mating experiment lists donor and recipient auxotrophic markers and the time of transfer; the student determines gene order or the mechanism (cell contact needed: conjugation; DNase-sensitive: transformation; phage-dependent, filter-separated: transduction; a U-tube with a filter blocking cells but passing phage). A calculation asks for the cell number after t hours given generation time. Resistance spreading to a different species points to plasmid transfer.

## Traps and misconceptions
- "Conjugation is bacterial reproduction." It is gene transfer.
- "Antibiotics induce resistance mutations." They select pre-existing mutants.
- "Transduction needs cell contact." It needs phage particles.
- "Hfr transfer makes the recipient Hfr." Usually the F genes at the trailing end are not transferred, so the recipient stays F-.
- "Log phase has the longest duration." It is a transient phase.
- "Transformation is the same as transfection." Transfection is for eukaryotic cells.

## Memory hook
"TTC": Transformation = naked DNA (Take it up), Transduction = Taxi (phage) carries it, Conjugation = Contact (pilus bridge).

## Retrieval check
> [!question]- Retrieval check
> 1. Starting with 100 cells and a 20-min generation time in log phase, how many cells after 2 h? **A:** 6 generations: 100 x 2^6 = 6,400 cells.
> 2. Which gene transfer mechanism requires a bacteriophage? **A:** Transduction.
> 3. Why can resistance to one drug spread to many cells quickly? **A:** Resistance genes on plasmids/transposons transfer horizontally (conjugation) and replicate with the cell.

## Connections
[[Prokaryotic Cell Structure]] · [[Prokaryotic Operons]] · [[Recombinant DNA and Biotechnology]] · [[Viral Structure and Life Cycles]] · [[Evolution and Natural Selection]] · [[Mutation Types]] · [[DNA Replication]]
