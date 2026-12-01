---
id: c-lymphatic-and-immune-systems
concept: lymphatic-and-immune-systems
title: Lymphatic and Immune Systems
subject: bio
topic: 3B
aamc: [3B]
knowledge_type: concept
difficulty: 4
verification: drafted
reviewed: 2026-12-02
reviewer_notes: "Fixed MHC table row that implied NK cells act on missing MHC II; plasma cell ~2000 Ig/s and lymph 2-4 L/day remain unconfirmed."
provenance: tutor-generated
sources: ["OpenStax Biology 2e, 42.1 Innate Immune Response, https://openstax.org/books/biology-2e/pages/42-1-innate-immune-response", "OpenStax Biology 2e, 42.2 Adaptive Immune Response, https://openstax.org/books/biology-2e/pages/42-2-adaptive-immune-response", "OpenStax Biology 2e, 42.3 Antibodies, https://openstax.org/books/biology-2e/pages/42-3-antibodies", "Wikipedia, Major histocompatibility complex, https://en.wikipedia.org/wiki/Major_histocompatibility_complex"]
related: ["[[Circulatory System]]", "[[Viral Structure and Life Cycles]]", "[[Prokaryotic Cell Structure]]", "[[Cancer and Cell Cycle Control]]", "[[Apoptosis]]"]
last_reviewed: 2026-12-01
---
# Lymphatic and Immune Systems

## ELI5
Your body has guards that react to anything weird right away (innate) and a special-forces unit that learns the exact face of an enemy, then remembers it for years (adaptive). The lymph system is the road network and barracks where these cells meet and train.

## What is actually happening
**Lymphatic system.** One-way vessels return interstitial fluid (about 2-4 L/day) to blood via thoracic duct and right lymphatic duct into the subclavian veins. Lymph nodes filter lymph and host immune responses; spleen filters blood (and recycles RBCs); thymus is where **T cells mature** (positive and negative selection); bone marrow makes all blood cells and is where **B cells mature**; GALT/Peyer's patches and tonsils monitor mucosa. Lacteals absorb dietary fat ([[Digestive System]]).

**Innate immunity** (fast, non-specific, no memory).
- Barriers: skin, mucus and cilia, stomach acid, lysozyme (tears, saliva), normal flora.
- Cells: **neutrophils** (first responders, phagocytes, most numerous WBC), **macrophages** (phagocytosis, antigen presentation; monocytes become macrophages), **dendritic cells** (best antigen presenters, bridge to adaptive), **NK cells** (kill cells lacking MHC I, e.g. virus-infected or tumor cells, via perforin/granzymes), eosinophils (parasites; allergy), basophils and mast cells (histamine; allergy).
- Pattern recognition: toll-like receptors recognize conserved microbial patterns. Inflammation: histamine increases vessel permeability, redness/heat/swelling/pain; cytokines; fever (pyrogens act on hypothalamus).
- **Complement**: plasma proteins that opsonize, recruit phagocytes, and form membrane attack complex.
- **Interferons**: made by virus-infected cells, induce antiviral state in neighbors.

**Adaptive immunity** (slow first time, specific, memory). Clonal selection: antigen binds a lymphocyte with matching receptor; that clone proliferates; some become memory cells. Receptor diversity from V(D)J recombination in developing lymphocytes.
- **B cells**: humoral immunity. Surface Ig = B cell receptor binds antigen directly (no MHC needed); with T helper cell help they differentiate into **plasma cells** (secrete antibody, about 2000 molecules per second) and memory B cells. Antibody: two heavy + two light chains; Fab (variable, antigen binding) and Fc (constant; class). Classes: IgM (first, pentamer), IgG (most abundant, crosses placenta, secondary response), IgA (secretions, breast milk), IgE (allergy, parasites), IgD (B cell receptor). Functions: neutralize, opsonize, agglutinate, activate complement.
- **T cells**: cell-mediated immunity. TCR recognizes peptide only when presented on MHC.
  - **Helper T (CD4+)**: bind **MHC II** on antigen-presenting cells (macrophages, dendritic cells, B cells), release cytokines that activate B cells, cytotoxic T cells, macrophages. HIV destroys these.
  - **Cytotoxic T (CD8+)**: bind **MHC I** (on all nucleated cells) with intracellular antigen; kill via perforin/granzyme causing apoptosis.
  - **Regulatory T**: suppress response (tolerance).
  - Memory T cells.

## MCAT-level detail
| | MHC I | MHC II |
|---|---|---|
| Expressed on | all nucleated cells | APCs only (dendritic, macrophage, B) |
| Presents | endogenous (cytosolic) peptides, e.g. viral proteins | exogenous (phagocytosed) peptides |
| Recognized by | CD8+ cytotoxic T | CD4+ helper T |
| Missing-self check | absent MHC I: NK cell kills the cell | not used by NK cells |

- **Primary vs secondary response**: primary has a lag (days), low IgM first; secondary is faster, larger, mostly IgG, thanks to memory cells. Basis of **vaccines** (active immunity). **Passive immunity**: antibodies given or transferred (placenta IgG, breast milk IgA, antivenom); immediate but temporary, no memory.
- **Self-tolerance**: T cells react too strongly to self are deleted in thymus (negative selection); failure gives autoimmunity (type 1 diabetes, lupus, MS, rheumatoid arthritis).
- **Hypersensitivity**: type I immediate (IgE/mast cell, anaphylaxis); type II antibody to cell surface (transfusion reaction); type III immune complexes; type IV delayed T-cell (poison ivy, TB test).
- Transplant rejection: mismatched MHC (HLA); immunosuppression (cyclosporine blocks T cell activation).
- **Blood group**: anti-A and anti-B are made against environmental antigens without prior exposure.
- Pathogens: bacteria vs virus: viruses live inside cells, so MHC I/CTL/NK/interferon are key. Antibiotics do not work on viruses. See [[Viral Structure and Life Cycles]].
- HIV: infects CD4+ T cells (gp120 binds CD4 and co-receptor CCR5/CXCR4), reverse transcriptase; AIDS when CD4 count low (below 200/uL) and opportunistic infections.

## How passages test it
- Experimental depletion: knock out CD8 T cells, B cells, thymus (nude mouse), or MHC I; predict which infection or response fails.
- Titer vs time graphs after first and second antigen exposure: identify primary/secondary, IgM/IgG.
- Flow diagrams of antigen presentation; asked which MHC class and which T cell.
- Vaccine design or passive antibody therapy reasoning; autoimmune vignette.

## Traps and misconceptions
- "MHC II is on all cells." Only APCs; MHC I is on all **nucleated** cells (not mature RBCs).
- "Antibodies are made by T cells." Plasma cells (B cells) make them.
- "Innate has memory." Classically no (some trained innate memory is research-level).
- "Helper T cells kill infected cells." Cytotoxic T cells and NK cells do.
- "Passive immunity gives lasting protection." Short-lived, no memory cells.
- "B cells need MHC to recognize antigen." They bind native antigen via surface Ig; MHC II is used afterward to recruit T help.

## Memory hook
"**8 x 1 = 8, 4 x 2 = 8**": CD**8** goes with MHC **1**, CD**4** with MHC **2** (rule of eight). Helpers are the generals (CD4), cytotoxic cells are the assassins (CD8), NK cells are the guards that check ID cards: no MHC I card, no entry.

## Retrieval check
> [!question]- Retrieval check
> 1. A virus-infected cell downregulates MHC I. Which cell may still kill it? **A:** NK cell (detects missing self).
> 2. Which immunoglobulin dominates the secondary response and crosses the placenta? **A:** IgG.
> 3. Which T cell binds MHC II and what is its role? **A:** CD4+ helper T; releases cytokines that coordinate B and T cell responses.

## Connections
[[Circulatory System]] · [[Digestive System]] · [[Viral Structure and Life Cycles]] · [[Prokaryotic Cell Structure]] · [[Cancer and Cell Cycle Control]] · [[Apoptosis]] · [[Endocrine Hormones and Mechanisms]]
