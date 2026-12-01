---
id: c-electrophoresis
concept: electrophoresis
title: Electrophoresis
subject: orgo
topic: 5C
aamc: [5C]
knowledge_type: concept
difficulty: 3
verification: drafted
provenance: tutor-generated
sources: ["https://en.wikipedia.org/wiki/Gel_electrophoresis (Wikipedia, DNA migrates to the anode)"]
related: ["[[Chromatography]]", "[[Extraction]]", "[[Amino acid acid-base behavior and isoelectric point]]", "[[Acid-base equilibria and pH]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Softened plasmid-topology migration order; rest standard."
---
# Electrophoresis

## ELI5
Put charged molecules in a jelly slab and turn on an electric field. They race through the jelly toward the opposite charge. Small ones wriggle through quickly and big ones get stuck behind the mesh, so after a while they are lined up by size.

## What is actually happening
In an electric field, a charged molecule experiences a force F = qE and moves until balanced by friction from the medium. Migration speed depends on **charge, size/shape, field strength, and gel pore size**. The gel (agarose or polyacrylamide) is a sieve that slows large molecules more.

## MCAT-level detail
- **Direction:** the cathode (negative electrode) at the top, anode (positive) at the bottom in standard gel setups. Negatively charged molecules (DNA, SDS-coated proteins) migrate toward the **anode (+)**.
- **Agarose gel:** for DNA/RNA, fragments from a few hundred bp up to tens of kb. DNA's phosphate backbone gives uniform negative charge per unit length, so separation is essentially by length: **shorter fragments migrate farther**. Staining with ethidium bromide or SYBR dyes; compare with a ladder to estimate size. Log of fragment length is roughly linear with migration distance. Uses: PCR product check, restriction digest mapping, RFLP, Southern/Northern blots.
- **SDS-PAGE:** polyacrylamide for proteins. Sodium dodecyl sulfate denatures proteins and coats them with negative charge proportional to mass, so separation is **by mass only** (smaller travels farther). Reducing agents (beta-mercaptoethanol, DTT) break disulfide bonds to separate subunits. Western blot uses SDS-PAGE then antibody detection.
- **Native PAGE:** no SDS, no denaturation; separation by charge, size, and shape; preserves activity and complexes.
- **Isoelectric focusing (IEF):** a pH gradient in the gel; each protein migrates until pH = pI, where net charge is 0, and stops. Separates by pI. Proteins are positive below pI and negative above pI. **2D gel electrophoresis** combines IEF (first dimension, by pI) with SDS-PAGE (second, by mass).
- **Capillary electrophoresis**: narrow tube, high voltage, fast separations.
- **Pulsed-field gel electrophoresis** separates very large DNA by periodically changing field direction.
- Mobility: v = qE / f (f is the frictional coefficient). Higher voltage speeds runs but generates heat that can distort bands.
- Compared with chromatography: electrophoresis separates by charge/size under an electric field, with no mobile liquid phase; both are analytic and preparative.
- Supercoiled plasmid usually migrates fastest, and nicked/relaxed circular DNA slowest, on an agarose gel (compactness); where linear DNA runs relative to them depends on gel and buffer conditions.

## How passages test it
- A gel image with lanes of samples and a marker ladder: estimate sizes, identify which lane has a mutation or deletion, or interpret a restriction digest.
- SDS-PAGE with and without a reducing agent to show subunits linked by disulfides (extra bands appear after reduction).
- IEF figure: predicting where a protein lands given its sequence (count acidic vs basic residues), or direction of migration at a specific pH.
- Choosing a native versus denaturing gel.

## Traps and misconceptions
- "Bigger molecules run farther": smaller go farther.
- Forgetting that DNA runs toward the **positive** electrode.
- Thinking SDS-PAGE gives information about charge or shape: it removes both.
- Assuming a protein without SDS has charge independent of pH.
- Believing the gel bands show enzyme activity in SDS gels (denatured).
- Confusing IEF (pI) with SDS-PAGE (mass).

## Memory hook
"**DNA is negative, runs to red? No: to the anode (+).**" Use "**Small is Swift**" and "**SDS = Same Density of charge, Sorted by size**."

> [!question]- Retrieval check
> 1. Toward which electrode does DNA move, and which fragments go farthest? **A:** The anode (+); the shortest.
> 2. What does SDS do to proteins? **A:** Denatures them and gives uniform negative charge per mass.
> 3. A protein stops moving in IEF when ...? **A:** pH equals its pI (net charge zero).

## Connections
[[Chromatography]] · [[Extraction]] · [[Amino acid acid-base behavior and isoelectric point]] · [[Acid-base equilibria and pH]] · [[Electromagnetic radiation]]
