---
id: c-cancer-and-cell-cycle-control
concept: cancer-and-cell-cycle-control
title: Cancer and Cell Cycle Control
subject: bio
topic: 2C
aamc: [2C]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/10-4-cancer-and-the-cell-cycle", "OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/16-7-cancer-and-gene-regulation"]
related: ["[[Cell Cycle and Mitosis]]", "[[Apoptosis]]", "[[DNA Repair]]", "[[Mutation Types]]", "[[Eukaryotic Gene Regulation]]", "[[Viral Structure and Life Cycles]]", "[[Stem Cells and Differentiation]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Knudson two-hit, t(8;14)/t(9;22), HPV E6/E7 targets, Warburg checked as standard textbook content, no errors; full note not exhaustively source-checked"
---
# Cancer and Cell Cycle Control

## ELI5
Cancer is what happens when a cell ignores the stop signs. Normal cells have gas pedals (oncogenes when stuck on) and brakes (tumor suppressors) for growth. Cancer cells have a stuck gas pedal or broken brakes and keep dividing.

## What is actually happening
Cancer arises from accumulated genetic and epigenetic changes in somatic cells that allow uncontrolled proliferation, evasion of cell death, and often invasion and metastasis. Two gene classes are central: proto-oncogenes (normal growth-promoting genes; mutated or overactive versions are oncogenes) and tumor suppressor genes (growth-inhibiting or repair genes whose loss promotes cancer).

## MCAT-level detail
| | Proto-oncogene to oncogene | Tumor suppressor |
|---|---|---|
| Normal role | promote growth/division | halt cycle, repair DNA, trigger apoptosis |
| Mutation type | gain of function | loss of function |
| Genetic behavior | dominant at the cellular level (one mutant allele suffices) | recessive at the cellular level (both alleles inactivated; Knudson two-hit hypothesis) |
| Examples | RAS (G protein, point mutation locks it in GTP-bound state), MYC (transcription factor, overexpressed in Burkitt lymphoma t(8;14)), HER2/ERBB2 (amplification in some breast cancers), BCR-ABL (Philadelphia chromosome t(9;22), constitutive tyrosine kinase; CML; imatinib), cyclin D | TP53 (p53), RB, BRCA1/2, APC (colon), PTEN, NF1 |

**Mechanisms of oncogene activation**: point mutation, gene amplification, chromosomal translocation (new promoter or fusion protein), viral insertion.

**p53** ("guardian of the genome"): activated by DNA damage and stress; transcription factor that induces p21 (CDK inhibitor, G1 arrest), DNA repair genes, and apoptotic genes (BAX); mutated in more than half of human cancers; Li-Fraumeni syndrome (germline TP53 mutation). MDM2 targets p53 for degradation.

**Rb**: the retinoblastoma protein, in its hypophosphorylated state, binds E2F and blocks transcription of S-phase genes; cyclin D-CDK4/6 phosphorylates Rb, releasing E2F so the cell passes the restriction point. Loss of Rb means constitutive E2F activity. Knudson studied retinoblastoma: hereditary cases need one new hit (they inherit one defective allele, so are bilateral and early); sporadic cases need two somatic hits.

**Hallmarks of cancer** (conceptual): sustained proliferative signaling, evading growth suppressors, resisting cell death, replicative immortality (telomerase reactivation), angiogenesis (VEGF), invasion/metastasis (loss of E-cadherin, protease secretion), genomic instability, altered metabolism (Warburg effect: aerobic glycolysis), immune evasion.

**Multi-step carcinogenesis**: typically several mutations accumulate (e.g., colon: APC, then KRAS, then SMAD4/DCC, then TP53), explaining why cancer incidence rises with age. Cancers are monoclonal in origin. Benign tumors are localized; malignant tumors invade; metastasis spreads via blood or lymph.

**Causes**: UV (skin, thymine dimers), tobacco, aflatoxin, ionizing radiation, oncogenic viruses (HPV E6/E7 inactivate p53/Rb; HBV and HCV; EBV; HTLV-1), inherited defects in DNA repair (BRCA, mismatch repair genes in Lynch syndrome, XP).

**Treatment logic**: chemotherapy and radiation target rapidly dividing cells (side effects in gut, hair, marrow); antimitotics (vinca, taxanes); antimetabolites (5-FU, methotrexate); targeted agents (imatinib, trastuzumab, HDAC inhibitors); immunotherapy (checkpoint inhibitors, PD-1).

## How passages test it
A pedigree with early-onset bilateral tumors invokes two-hit inheritance. A passage describes a cell line with a hyperactive kinase or a mutated RAS, and the student classifies it as oncogene activation; an experiment with a CDK inhibitor or a knockout of p21 asks about arrest. Data on p53 status and response to DNA-damaging radiation (wild-type arrests; mutant continues to divide and accumulates damage). Questions on why HPV vaccination prevents cervical cancer or how imatinib works. Reasoning about dominant gain-of-function vs recessive loss-of-function.

## Traps and misconceptions
- "Oncogenes are inherited mutations in normal genes." Most are somatic gain-of-function; proto-oncogenes are normal genes.
- "Tumor suppressor loss needs only one mutation." Typically both alleles (except haploinsufficiency or dominant-negative cases such as some p53 mutants).
- "p53 mutation causes proliferation directly." It removes brakes (arrest/apoptosis/repair), allowing damage to accumulate.
- "Hereditary cancer syndromes mean the person is born with cancer." They inherit one defective allele (first hit).
- "Cancer cells divide faster than normal cells in all cases." They divide without regulation; the key is loss of control, not necessarily speed.
- "Rb is active when phosphorylated." Active (growth-inhibiting) when hypophosphorylated.

## Memory hook
Oncogene = a gas pedal stuck down ("RAS: Really Always Signaling"). Tumor suppressor = brakes cut: p53 is the brake that also calls the demolition crew (apoptosis). "Two hits to lose the brakes (both alleles)."

## Retrieval check
> [!question]- Retrieval check
> 1. Why does an oncogene act dominantly but a tumor suppressor recessively? **A:** A single hyperactive allele drives growth (gain of function); a single normal tumor suppressor allele can still function, so both must be lost.
> 2. What does hypophosphorylated Rb do? **A:** Binds E2F and blocks entry into S phase.
> 3. How does the BCR-ABL translocation cause leukemia? **A:** It creates a fusion protein with constitutively active tyrosine kinase driving proliferation.

## Connections
[[Cell Cycle and Mitosis]] · [[Apoptosis]] · [[DNA Repair]] · [[Mutation Types]] · [[Eukaryotic Gene Regulation]] · [[Viral Structure and Life Cycles]] · [[Stem Cells and Differentiation]]
