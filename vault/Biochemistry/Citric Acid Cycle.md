---
id: c-citric-acid-cycle
concept: citric-acid-cycle
title: Citric Acid Cycle
subject: biochem
topic: 1D
aamc: [1D]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["https://openstax.org/books/biology-2e/pages/7-3-oxidation-of-pyruvate-and-the-citric-acid-cycle", "https://en.wikipedia.org/wiki/Citric_acid_cycle", "https://en.wikipedia.org/wiki/Pyruvate_dehydrogenase_complex", "Claims in this note not covered by the listed opened pages were written from author background knowledge (Berg/Tymoczko/Stryer; Lehninger) and still need independent verification", "AAMC MCAT content outline, category 1D (as encoded in server/engine/curriculum.js)"]
related: ["[[Glycolysis]]", "[[Oxidative Phosphorylation]]", "[[Fatty Acid Oxidation and Synthesis]]"]
last_reviewed: 2026-12-01
---
# Citric Acid Cycle

## ELI5
The citric acid cycle is a mitochondrial merry-go-round. Each lap, a two-carbon piece (acetyl) is fed in, two carbons leave as CO2, and the electrons are loaded onto carriers (NADH, FADH2) that will pay out ATP at the next stage.

## What is actually happening
Location: mitochondrial matrix (succinate dehydrogenase sits in the inner membrane). Pyruvate is first converted to acetyl-CoA by the pyruvate dehydrogenase complex (PDH; link reaction; produces 1 NADH and 1 CO2 per pyruvate; irreversible, so fatty acids cannot be converted to glucose). One turn:
1. Citrate synthase: acetyl-CoA (2C) + oxaloacetate (4C) gives citrate (6C).
2. Aconitase: citrate to isocitrate (via cis-aconitate).
3. Isocitrate dehydrogenase: isocitrate to alpha-ketoglutarate; NADH + CO2. (Rate-limiting.)
4. Alpha-ketoglutarate dehydrogenase: to succinyl-CoA; NADH + CO2.
5. Succinyl-CoA synthetase: to succinate; GTP (or ATP) by substrate-level phosphorylation.
6. Succinate dehydrogenase: succinate to fumarate; FADH2 (this is Complex II).
7. Fumarase: fumarate to malate (adds water).
8. Malate dehydrogenase: malate to oxaloacetate; NADH.
Per acetyl-CoA: 3 NADH, 1 FADH2, 1 GTP/ATP, 2 CO2. Per glucose (2 turns plus 2 PDH): 6 NADH + 2 FADH2 + 2 GTP from the cycle, and 2 NADH from PDH.

## MCAT-level detail
**Regulation (three irreversible steps plus PDH):**
| Enzyme | Activators | Inhibitors |
|---|---|---|
| PDH complex | ADP, pyruvate, Ca2+, insulin (activates phosphatase) | acetyl-CoA, NADH, ATP (activate PDH kinase that inactivates it) |
| Citrate synthase | oxaloacetate/ ADP (substrate availability) | ATP, NADH, succinyl-CoA, citrate |
| Isocitrate dehydrogenase | ADP, Ca2+ | ATP, NADH |
| Alpha-KG dehydrogenase | Ca2+ | NADH, succinyl-CoA (product) |
Theme: high energy charge (ATP, NADH) slows the cycle; low energy (ADP) and muscle contraction (Ca2+) speed it up. Since the cycle needs NAD+ and FAD, it is dependent on the electron transport chain running (not directly O2, but indirectly).
- PDH and alpha-KGDH share a mechanism and five cofactors: TPP (B1), lipoic acid, CoA (B5), FAD (B2), NAD+ (B3). Thiamine deficiency (beriberi, Wernicke) impairs them; arsenite inhibits lipoamide; PDH deficiency causes lactic acidosis.
- Anaplerotic reactions refill intermediates drawn off for biosynthesis (heme from succinyl-CoA, amino acids, citrate for fatty acids): pyruvate carboxylase (pyruvate to OAA, activated by acetyl-CoA) is the major one.
- Intermediates: citrate exported to cytosol for fatty acid synthesis (and inhibits PFK-1); OAA to gluconeogenesis; alpha-KG and OAA through transamination to Glu and Asp.
- Acetyl-CoA carbons entering the cycle are not the ones lost as CO2 in that same turn (they are lost in later turns).
- Fumarate/succinate: succinate dehydrogenase is competitively inhibited by malonate (an analogue of succinate).
- Energy tally per turn with modern P/O ratios: 3 x 2.5 + 1.5 + 1 = 10 ATP per acetyl-CoA (older: 12).

## How passages test it
Metabolite accumulation after an inhibitor (malonate: succinate builds up; fluoroacetate to fluorocitrate blocks aconitase: citrate builds up). Interpreting why a cell with a dysfunctional ETC also has a stalled TCA cycle (NADH accumulates, NAD+ not regenerated). Calculating ATP and CO2 from labeled substrates. Matching vitamin deficiencies to enzyme complexes.

## Traps and misconceptions
- "The TCA cycle consumes oxygen." It does not directly; it depends on O2 via the ETC.
- "Acetyl-CoA can make net oxaloacetate in humans." No; the two carbons are lost as CO2, so fats cannot give net glucose.
- "Substrate-level ATP from the cycle is substantial." Only 1 GTP/ATP per turn; the bulk comes from NADH/FADH2.
- "PDH is part of the TCA cycle." It is the link reaction.

## Memory hook
"Can I Keep Selling Seashells For Money, Officer?" Citrate, Isocitrate, alpha-Ketoglutarate, Succinyl-CoA, Succinate, Fumarate, Malate, Oxaloacetate.

## Retrieval check
> [!question]- Retrieval check
> 1. Products per acetyl-CoA? **A:** 3 NADH, 1 FADH2, 1 GTP, 2 CO2.
> 2. Which TCA enzyme is also ETC Complex II? **A:** Succinate dehydrogenase.
> 3. How does acetyl-CoA regulate pyruvate? **A:** Inhibits PDH (via kinase) and activates pyruvate carboxylase.

## Connections
[[Glycolysis]] · [[Oxidative Phosphorylation]] · [[Fatty Acid Oxidation and Synthesis]] · [[Gluconeogenesis]] · [[Organelles]] · [[Bioenergetics and ATP]]
