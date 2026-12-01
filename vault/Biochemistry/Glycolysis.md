---
id: c-glycolysis
concept: glycolysis
title: Glycolysis
subject: biochem
topic: 1D
aamc: [1D]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["https://openstax.org/books/biology-2e/pages/7-2-glycolysis", "https://openstax.org/books/biology-2e/pages/7-5-metabolism-without-oxygen", "https://en.wikipedia.org/wiki/Glycolysis", "Claims in this note not covered by the listed opened pages were written from author background knowledge (Berg/Tymoczko/Stryer; Lehninger) and still need independent verification", "AAMC MCAT content outline, category 1D (as encoded in server/engine/curriculum.js)"]
related: ["[[Gluconeogenesis]]", "[[Citric Acid Cycle]]", "[[Hormonal Regulation of Metabolism]]", "[[Allosteric and Cooperative Regulation]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "F2,6BP / PFK-2-FBPase-2 control and glucokinase-GKRP checked as standard textbook content, no errors; full note not exhaustively source-checked"
---
# Glycolysis

## ELI5
Glycolysis is the cell chopping a six-carbon sugar in half and cashing in the pieces for a little ATP and some electron carriers. It does not need oxygen and happens in the cytoplasm of every cell.

## What is actually happening
Glucose (6C) is converted to two pyruvate (3C) in ten reactions, in two phases. Investment phase (spends 2 ATP): hexokinase/glucokinase makes G6P; phosphoglucose isomerase makes F6P; PFK-1 makes fructose-1,6-bisphosphate; aldolase splits it into DHAP and glyceraldehyde-3-phosphate (G3P); triose phosphate isomerase interconverts DHAP and G3P. Payoff phase (per G3P, so doubled): G3P dehydrogenase makes 1,3-BPG and NADH (adds Pi, no ATP used); phosphoglycerate kinase makes ATP and 3-phosphoglycerate (substrate-level phosphorylation); phosphoglycerate mutase; enolase makes PEP; pyruvate kinase makes pyruvate and ATP.
Net per glucose: 2 ATP (4 made - 2 spent), 2 NADH, 2 pyruvate.

## MCAT-level detail
**Irreversible, regulated steps** (large negative delta G; these are bypassed in gluconeogenesis):
| Enzyme | Activators | Inhibitors |
|---|---|---|
| Hexokinase (most tissues; low Km) | none (substrate) | glucose-6-phosphate (product inhibition) |
| Glucokinase (liver, pancreatic beta cell; high Km about 10 mM, Vmax high) | insulin induces expression | F6P (via regulatory protein, GKRP); not inhibited by G6P |
| PFK-1 (committed step, main control) | AMP, ADP, fructose-2,6-bisphosphate (strongest, hormonal) | ATP, citrate, low pH (H+) |
| Pyruvate kinase | fructose-1,6-bisphosphate (feed-forward), insulin (dephosphorylation) | ATP, alanine, glucagon-driven phosphorylation (liver isoform), PKA |

- Hormonal control through fructose-2,6-bisphosphate: PFK-2/FBPase-2 is a bifunctional enzyme. Fed state (insulin): dephosphorylated, PFK-2 active, F2,6BP rises, PFK-1 stimulated (and FBPase-1 inhibited). Fasting (glucagon, cAMP, PKA): phosphorylated, FBPase-2 active, F2,6BP falls.
- Glucokinase's high Km lets the liver sense and take up glucose only when blood glucose is high; hexokinase's low Km keeps tissues supplied at low glucose. Glucose-6-phosphate traps glucose (cannot leave via GLUT).
- Pyruvate fates: aerobic, into mitochondria for pyruvate dehydrogenase then acetyl-CoA; anaerobic, lactate dehydrogenase regenerates NAD+ (lactate fermentation; yeast to ethanol via acetaldehyde with CO2 loss); alanine via transamination; oxaloacetate via pyruvate carboxylase.
- NAD+ must be regenerated or glycolysis stops; RBCs (no mitochondria) depend wholly on glycolysis and always make lactate.
- Arsenate decouples ATP formation at the phosphoglycerate kinase step (replaces Pi, no net ATP). Fluoride inhibits enolase. Pyruvate kinase deficiency causes hemolytic anemia (RBCs lack ATP).
- 2,3-BPG shunt in RBCs: from 1,3-BPG via bisphosphoglycerate mutase, lowers Hb O2 affinity.
- Entry of other sugars: fructose (fructokinase makes F1P; aldolase B; bypasses PFK-1 regulation; deficiency causes hereditary fructose intolerance), galactose (galactokinase, GALT; deficiency leads to galactosemia).
- ATP accounting: with malate-aspartate shuttle (liver/heart) glycolytic NADH yields 2.5 ATP each, with the glycerol-3-phosphate shuttle (muscle, brain) 1.5. Full oxidation of glucose: about 30-32 ATP (modern P/O ratios 2.5 and 1.5), older texts 36-38 (ratios 3 and 2). MCAT-era sources mostly use 30-32; if a passage supplies numbers, use the passage's.

## How passages test it
Metabolite-level data after a block: substrate of the blocked enzyme accumulates, products fall (crossover analysis). Effect of inhibitor in anaerobic vs aerobic cells (Pasteur effect). Tracer of 14C on carbon positions. Questions on which regulator matches fed vs fasted status. Energy balance with ATP/NADH.

## Traps and misconceptions
- "Glycolysis makes 4 ATP net." 4 gross, 2 net.
- "Citrate activates PFK." Citrate inhibits (signals a rich supply of TCA/fatty acid fuel).
- "Lactate is a dead end." It is oxidized back to pyruvate or reconverted to glucose (Cori cycle).
- "Hexokinase and glucokinase are the same." Different Km and regulation.
- "Insulin activates PFK-1 directly." It acts through F2,6BP.

## Memory hook
"Hexokinase hungry at any hour, glucokinase greedy only when the liver is flooded." PFK-1 is the "pedal": ATP and citrate say "slow down", AMP and F2,6BP say "go".

## Retrieval check
> [!question]- Retrieval check
> 1. Net ATP and NADH per glucose? **A:** 2 ATP, 2 NADH.
> 2. Most potent activator of PFK-1? **A:** Fructose-2,6-bisphosphate.
> 3. Why does glucokinase have a high Km? **A:** So the liver takes up glucose only when blood glucose is high.

## Connections
[[Gluconeogenesis]] · [[Citric Acid Cycle]] · [[Oxidative Phosphorylation]] · [[Pentose phosphate pathway]] · [[Hormonal Regulation of Metabolism]] · [[Bioenergetics and ATP]] · [[Allosteric and Cooperative Regulation]]
