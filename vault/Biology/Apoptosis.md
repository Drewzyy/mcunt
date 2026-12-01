---
id: c-apoptosis
concept: apoptosis
title: Apoptosis
subject: bio
topic: 2C
aamc: [2C]
knowledge_type: concept
difficulty: 3
verification: verified
provenance: tutor-generated
sources: ["OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/10-4-cancer-and-the-cell-cycle"]
related: ["[[Cancer and Cell Cycle Control]]", "[[Embryogenesis]]", "[[DNA Repair]]", "[[Organelles]]", "[[Lymphatic and Immune Systems]]", "[[Cell Cycle and Mitosis]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Full pass; no errors"
---
# Apoptosis

## ELI5
Apoptosis is a cell's tidy self-destruct program. When a cell is damaged, infected, or no longer needed, it shrinks and packs itself into little bags that other cells clean up, without making a mess or causing inflammation.

## What is actually happening
Apoptosis is programmed cell death executed by a family of cysteine proteases called caspases, which exist as inactive procaspases and are activated in cascades. Cells undergo shrinkage, chromatin condensation, DNA fragmentation (by caspase-activated DNase), membrane blebbing, and fragmentation into apoptotic bodies that are engulfed by phagocytes (marked by phosphatidylserine exposed on the outer leaflet). Membrane integrity is maintained, so there is no spillage of contents and no inflammation.

## MCAT-level detail
**Pathways**
- Intrinsic (mitochondrial): triggered by DNA damage (via p53), growth-factor withdrawal, oxidative stress. Bcl-2 family balance: pro-apoptotic (Bax, Bak) vs anti-apoptotic (Bcl-2, Bcl-xL). Bax/Bak cause mitochondrial outer-membrane permeabilization and release of cytochrome c into the cytosol. Cytochrome c with Apaf-1 and ATP forms the apoptosome, which activates initiator caspase-9, then executioner caspase-3 and -7.
- Extrinsic (death receptor): ligands such as FasL (on cytotoxic T cells) or TNF bind death receptors (Fas, TNF receptor); recruit adaptor proteins and activate caspase-8, which activates caspase-3 (and can engage the mitochondrial pathway through Bid).
- Cytotoxic T cells and NK cells kill by perforin and granzymes (granzymes activate caspases) and FasL.

**Functions**: embryonic sculpting (separating digits, tail loss in tadpole metamorphosis, neural circuit refinement; removal of Mullerian or Wolffian ducts), immune system selection (elimination of self-reactive lymphocytes), removal of damaged or infected cells, turnover of cells (gut lining), and tumor suppression.

**Apoptosis vs necrosis**
| | Apoptosis | Necrosis |
|---|---|---|
| Cause | programmed (physiological or damage-induced) | acute injury, ischemia, toxins |
| Cell volume | shrinks | swells and bursts |
| Membrane | intact until late; blebs | ruptures |
| Energy | ATP-dependent | passive |
| Inflammation | no | yes |
| DNA | ordered fragmentation (ladder pattern on gel) | random degradation |
Other forms: autophagy-related death, necroptosis, pyroptosis (inflammatory, caspase-1).

**Disease**: too little apoptosis: cancer (Bcl-2 overexpression in follicular lymphoma t(14;18); p53 loss), autoimmunity; too much: neurodegeneration, ischemic injury, AIDS (CD4 T cells). Many viruses carry anti-apoptotic genes.

**Detection**: TUNEL (labels DNA breaks), annexin V (binds exposed phosphatidylserine), caspase assays, DNA laddering.

## How passages test it
A pathway diagram asks which step is blocked in a cell with a Bcl-2 overexpression or a cytochrome c release defect. An experiment with a caspase inhibitor shows reduced cell death after damage, with DNA fragmentation measured. A passage on C. elegans (ced genes; 131 of 1090 somatic cells die by design) or limb-bud webbing tests developmental apoptosis. Questions distinguishing apoptosis and necrosis by micrograph description. Cancer therapy passages on drugs that restore apoptosis (BH3 mimetics such as venetoclax).

## Traps and misconceptions
- "Apoptosis is cell damage like necrosis." It is regulated and controlled.
- "Cytochrome c only works in the electron transport chain." In the cytosol it triggers apoptosis.
- "Caspases are active all the time." Synthesized as inactive zymogens.
- "Apoptosis requires no ATP." It requires ATP (e.g., apoptosome formation).
- "Bcl-2 promotes apoptosis." Bcl-2 inhibits; Bax/Bak promote it.
- "p53 triggers apoptosis only by transcription." Also has direct mitochondrial actions, but transcription of BAX/PUMA is the main one for the MCAT.

## Memory hook
"Bax makes the mitochondrion Burst (releases cytochrome c); Bcl-2 Blocks it." Caspases are the "demolition crew" who arrive in a cascade: initiators (8, 9) call executioners (3, 7).

## Retrieval check
> [!question]- Retrieval check
> 1. Which protein released from mitochondria triggers the apoptosome? **A:** Cytochrome c.
> 2. Why does apoptosis not cause inflammation? **A:** Contents stay enclosed in apoptotic bodies that phagocytes remove before the membrane ruptures.
> 3. How does Bcl-2 overexpression promote cancer? **A:** It blocks apoptosis, so damaged cells survive.

## Connections
[[Cancer and Cell Cycle Control]] · [[Embryogenesis]] · [[DNA Repair]] · [[Organelles]] · [[Lymphatic and Immune Systems]] · [[Cell Cycle and Mitosis]]
