---
id: c-chromatography
concept: chromatography
title: Chromatography
subject: orgo
topic: 5C
aamc: [5C]
knowledge_type: concept
difficulty: 3
verification: drafted
provenance: tutor-generated
sources: ["https://en.wikipedia.org/wiki/Chromatography (Wikipedia)", "https://en.wikipedia.org/wiki/Size-exclusion_chromatography (Wikipedia, larger molecules elute first)", "https://en.wikipedia.org/wiki/Thin-layer_chromatography (Wikipedia)"]
related: ["[[Extraction]]", "[[Distillation]]", "[[Electrophoresis]]", "[[Intermolecular forces]]", "[[Stereochemistry and isomerism]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "No errors found; some claims rest on standard knowledge, not an opened source."
---
# Chromatography

## ELI5
Imagine a crowd walking through a hallway lined with sticky tape. People with sticky shoes lag behind and people with slick shoes rush ahead. Chromatography separates a mixture the same way: a moving liquid or gas drags the compounds along, and the ones that stick to the stationary material move slowest.

## What is actually happening
Every method has a **stationary phase** (fixed) and a **mobile phase** (flowing). Each compound partitions between them. Stronger interaction with the stationary phase = slower movement = longer retention. Separation arises from differences in IMFs, polarity, size, charge, or specific binding.

## MCAT-level detail
- **Thin-layer chromatography (TLC):** polar silica or alumina plate (stationary), organic solvent (mobile) rises by capillary action. **Rf = distance spot traveled / distance solvent traveled** (between 0 and 1). On normal-phase silica, polar compounds stick and have **low Rf**; nonpolar compounds travel with the solvent and have **high Rf**. A more polar solvent raises all Rf values. Visualize by UV or stains. Quick, cheap check of purity and reaction progress.
- **Column chromatography:** same principle on a larger scale in a packed column; nonpolar elutes first on silica. A solvent gradient (increasing polarity) elutes later compounds.
- **Reverse-phase (HPLC):** nonpolar stationary phase (C18) with a polar mobile phase (water/acetonitrile); **polar compounds elute first**, nonpolar last (opposite to normal phase). Detection by UV absorbance; retention time identifies, peak area quantifies.
- **Gas chromatography (GC):** vaporized sample carried by inert gas (He, N2); stationary phase is a liquid film on the column wall; elution mainly by boiling point (volatility) and polarity. Often coupled with mass spectrometry (GC-MS). Compounds must be volatile and thermally stable.
- **Size-exclusion (gel filtration):** beads with pores; **large molecules are excluded from pores, take the shorter path, and elute first**; small molecules enter the pores and elute later. Separates by size and can estimate molecular weight.
- **Ion-exchange:** charged resin. Cation exchange (negatively charged beads) binds positively charged molecules; elute with increased salt or change in pH. At a pH above a protein's pI the protein is net negative and binds an anion-exchange (positively charged) resin.
- **Affinity chromatography:** immobilized ligand binds target specifically (His-tagged protein on Ni2+ resin, antibodies on protein A, enzyme on substrate analog). Wash away everything else, elute with free ligand (imidazole for His-tag). Highly selective, often one-step purification.
- **Chiral chromatography:** chiral stationary phase separates enantiomers by forming transient diastereomeric interactions.
- **Resolution terms:** retention time, retention factor, peak width; narrow, well-separated peaks mean good resolution.
- Compare with extraction and distillation (bulk) and electrophoresis (charge/size in an electric field).

## How passages test it
- A TLC plate figure: calculate Rf; deduce relative polarity; decide if a reaction went to completion (starting material spot gone).
- An HPLC chromatogram: identify which peak is most polar (reverse phase), or interpret area as amount.
- A protein purification table (total activity, specific activity, fold purification, yield) with column types in sequence.
- Choosing a column to separate proteins of different charge or size, or a His-tagged protein.

## Traps and misconceptions
- Using the normal-phase rule on reverse-phase data, or vice versa.
- "Small molecules elute first in size exclusion": large elute first.
- Rf above 1 or measuring from the wrong baseline.
- Thinking the stationary phase is the one that moves.
- Assuming chromatography changes the compounds: it only separates.
- Forgetting that ionizable compounds' retention depends on pH.

## Memory hook
"**Like sticks to like**: polar silica hugs polar compounds." Size-exclusion: "**Big guys take the bypass, small guys take the scenic route.**"

> [!question]- Retrieval check
> 1. On silica TLC, which has the higher Rf: an alcohol or an alkane? **A:** The alkane.
> 2. Which elutes first in size-exclusion chromatography? **A:** The largest molecules.
> 3. How do you elute a His-tagged protein from Ni-NTA? **A:** Add excess imidazole.

## Connections
[[Extraction]] · [[Distillation]] · [[Electrophoresis]] · [[Intermolecular forces]] · [[Stereochemistry and isomerism]] · [[Amino acid acid-base behavior and isoelectric point]]
