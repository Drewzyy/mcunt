---
id: c-prokaryotic-operons
concept: prokaryotic-operons
title: Prokaryotic Operons
subject: bio
topic: 1B
aamc: [1B]
knowledge_type: concept
difficulty: 4
verification: verified
provenance: tutor-generated
sources: ["OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/16-2-prokaryotic-gene-regulation", "https://en.wikipedia.org/wiki/Lac_operon"]
related: ["[[Transcription]]", "[[Eukaryotic Gene Regulation]]", "[[Bacterial Growth and Genetics]]", "[[Enzyme Inhibition]]", "[[Allosteric and Cooperative Regulation]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Full pass; lac table, cis/trans logic, attenuation correct; no errors"
---
# Prokaryotic Operons

## ELI5
In bacteria, genes that work together sit side by side under one on/off switch. The lac genes switch on only when lactose is around and glucose is not, so the cell does not waste energy making tools it does not need.

## What is actually happening
An operon is a cluster of genes with related functions transcribed together from one promoter as a single polycistronic mRNA, controlled by an operator sequence and a regulatory protein. Regulatory genes (like lacI) are outside the operon and are expressed constitutively.

Two logic types: inducible (normally off; an inducer turns it on, e.g. lac) and repressible (normally on; a corepressor turns it off, e.g. trp).

## MCAT-level detail
**lac operon (catabolic, inducible)** structural genes lacZ (beta-galactosidase: cleaves lactose to glucose + galactose), lacY (permease: imports lactose) and lacA (transacetylase).
- Repressor (LacI) binds the operator and blocks RNA polymerase when no lactose. Inducer allolactose (an isomer of lactose made in small amounts; IPTG is a lab mimic that cannot be cleaved) binds the repressor, changing its shape so it releases the operator: transcription can occur. This is negative control.
- Positive control: CAP (catabolite activator protein, also CRP) with cAMP binds upstream of the promoter and boosts RNA polymerase binding. When glucose is high, cAMP is low, so CAP is inactive and the operon is expressed at only a low level even with lactose present (catabolite repression). Maximum expression needs lactose present AND glucose absent.

| Glucose | Lactose | lac expression |
|---|---|---|
| + | - | off |
| + | + | low |
| - | - | off (repressor bound) |
| - | + | high |

**trp operon (anabolic, repressible)**: five genes for tryptophan synthesis. The repressor protein is made inactive. When tryptophan is abundant, Trp acts as a corepressor, binds the repressor, which then binds the operator and shuts the operon off. Also regulated by attenuation: a leader sequence forms a terminator hairpin when tryptophan (charged tRNA-Trp) is abundant, which terminates transcription early; this relies on transcription and translation being coupled.

**Mutant logic (frequent MCAT genetics)**
- lacI- (no functional repressor) or lacOc (operator cannot bind repressor): constitutive expression.
- lacI^s (super-repressor that cannot bind inducer): never induced.
- Partial diploids (F' plasmid): lacI is trans-acting (a functional copy on either DNA acts on both operons); the operator is cis-acting (affects only the genes on the same DNA molecule).
- Promoter mutation: no or reduced transcription.

Other: operons exist in prokaryotes (and archaea); because mRNA is polycistronic, each gene needs its own Shine-Dalgarno sequence for translation.

## How passages test it
A table lists beta-galactosidase activity for mutants under +/- lactose and +/- glucose and the student must identify the mutation (operator constitutive, repressor defective, CAP/adenylate cyclase defective). A merodiploid problem asks which genotype gives constitutive expression. Another describes adding IPTG or an excess of tryptophan. The reasoning step is deciding positive vs negative control and cis vs trans action.

## Traps and misconceptions
- "Lactose itself binds the repressor." Allolactose does.
- "Glucose directly blocks the repressor." Glucose lowers cAMP, so CAP cannot activate.
- "The trp operon is induced by tryptophan." Tryptophan represses.
- "Operator mutations can be rescued by a second plasmid copy." Operators act in cis only.
- "The repressor is part of the operon." The repressor gene lies elsewhere with its own promoter.

## Memory hook
lac: "Lactose Lets it Act" (inducible, needs lactose in, glucose out). trp: "Tryptophan Tells it to Pause" (corepressor). Remember: the operator is cis, like "stuck to its own genes".

## Retrieval check
> [!question]- Retrieval check
> 1. Lactose present, glucose present: level of lac expression? **A:** Low; the repressor is off but CAP/cAMP is inactive.
> 2. A lacI- mutant: what is lac expression with no lactose? **A:** Constitutively expressed (no repressor).
> 3. In the trp operon, what is tryptophan's role? **A:** A corepressor: it binds the repressor, allowing operator binding and shutting the operon off.

## Connections
[[Transcription]] · [[Eukaryotic Gene Regulation]] · [[Bacterial Growth and Genetics]] · [[Enzyme Inhibition]] · [[Allosteric and Cooperative Regulation]]
