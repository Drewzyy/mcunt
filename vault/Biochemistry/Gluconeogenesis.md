---
id: c-gluconeogenesis
concept: gluconeogenesis
title: Gluconeogenesis
subject: biochem
topic: 1D
aamc: [1D]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["https://en.wikipedia.org/wiki/Gluconeogenesis", "https://en.wikipedia.org/wiki/Glycolysis", "Claims in this note not covered by the listed opened pages were written from author background knowledge (Berg/Tymoczko/Stryer; Lehninger) and still need independent verification", "AAMC MCAT content outline, category 1D (as encoded in server/engine/curriculum.js)"]
related: ["[[Glycolysis]]", "[[Hormonal Regulation of Metabolism]]", "[[Fatty Acid Oxidation and Synthesis]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Fixed glycerol entry (glycerol kinase -> G3P -> DHAP); cost 4 ATP+2 GTP+2 NADH correct; ATP listed as FBPase-1 activator is prep-book convention, not confirmed"
---
# Gluconeogenesis

## ELI5
When no food has come in for a while, the liver builds new glucose from scraps (lactate, amino acids, glycerol) so the brain and red blood cells keep running. It is mostly glycolysis run backwards, with detours around the three steps that cannot be reversed.

## What is actually happening
Gluconeogenesis occurs mainly in liver (and some in kidney cortex). Seven glycolytic reactions are near equilibrium and just run in reverse; three are strongly irreversible and need different enzymes:
1. Pyruvate to PEP (replaces pyruvate kinase) via two enzymes: pyruvate carboxylase (mitochondria; biotin, ATP, CO2; activated allosterically by acetyl-CoA) makes oxaloacetate; PEP carboxykinase (PEPCK; GTP; cytosol or mitochondria) makes PEP. OAA is moved to the cytosol as malate (or aspartate).
2. Fructose-1,6-bisphosphate to F6P (replaces PFK-1): fructose-1,6-bisphosphatase (FBPase-1).
3. Glucose-6-phosphate to glucose (replaces hexokinase/glucokinase): glucose-6-phosphatase, in the ER lumen of liver and kidney (not muscle).

## MCAT-level detail
- Cost: 2 pyruvate to glucose uses 4 ATP + 2 GTP (6 high-energy phosphates) and 2 NADH. Glycolysis nets only 2 ATP, so the cycle is energetically expensive and the cell must be fasted or well-fueled to run it.
- Substrates: lactate (from RBC and exercising muscle, Cori cycle), glycerol (from triglyceride breakdown; glycerol kinase makes glycerol-3-phosphate, which is oxidized to DHAP), glucogenic amino acids (alanine from muscle via the glucose-alanine cycle; most others via TCA intermediates), propionyl-CoA (odd-chain fatty acids via succinyl-CoA). Even-chain fatty acids cannot give net glucose: acetyl-CoA's two carbons are lost as CO2 in the TCA cycle (no net OAA). Leucine and lysine are exclusively ketogenic.
- Reciprocal regulation prevents a futile cycle:
  | Enzyme | Activated by | Inhibited by |
  |---|---|---|
  | Pyruvate carboxylase | acetyl-CoA | ADP |
  | PEPCK | glucagon/cortisol (transcription up) | insulin |
  | FBPase-1 | citrate, ATP | AMP, fructose-2,6-bisphosphate |
  | G6Pase | substrate availability; glucagon/cortisol raise expression | insulin |
- Glucagon lowers F2,6BP (via PKA phosphorylation of PFK-2/FBPase-2), derepressing FBPase-1 and turning off PFK-1. Acetyl-CoA from fatty acid oxidation activates pyruvate carboxylase and inhibits pyruvate dehydrogenase, directing pyruvate toward OAA and glucose.
- Cori cycle: muscle lactate to liver glucose to muscle (net cost to liver of 6 ATP-equivalents per glucose). Glucose-alanine cycle carries amino nitrogen to the liver (urea cycle) as well.
- Ethanol metabolism raises NADH/NAD+ and shifts lactate/pyruvate and malate/OAA balance, inhibiting gluconeogenesis and risking fasting hypoglycemia. Hypoglycemia with biotin deficiency/ pyruvate carboxylase deficiency.
- Von Gierke disease (G6Pase deficiency): fasting hypoglycemia, hepatomegaly, lactic acidosis, high uric acid and triglycerides.

## How passages test it
A fasting patient or mouse with a knockout of one bypass enzyme: predict which metabolites accumulate, and whether glucagon can raise glucose. Tracer experiments with 13C-lactate. Interpreting which pathway a hormonal or drug perturbation hits. Why would an alcohol-binging, underfed person become hypoglycemic.

## Traps and misconceptions
- "Gluconeogenesis is the reverse of glycolysis." Only 7 of 10 steps are shared.
- "Fats can be converted to glucose." Glycerol can; even-chain fatty acids cannot.
- "Muscle supplies blood glucose from glycogen." Muscle lacks glucose-6-phosphatase; it exports lactate/alanine instead.
- "Both pathways run at full speed simultaneously." Reciprocal control prevents that.

## Memory hook
"Pathetic Penguins Fall Gracefully": Pyruvate carboxylase, PEPCK, Fructose-1,6-bisphosphatase, Glucose-6-phosphatase (the four bypass enzymes).

## Retrieval check
> [!question]- Retrieval check
> 1. Which three glycolytic steps need bypasses? **A:** Pyruvate kinase, PFK-1, hexokinase/glucokinase.
> 2. What activates pyruvate carboxylase? **A:** Acetyl-CoA.
> 3. Can even-chain fatty acids make net glucose? **A:** No; only glycerol (and odd-chain propionyl) can.

## Connections
[[Glycolysis]] · [[Citric Acid Cycle]] · [[Glycogen Metabolism]] · [[Fatty Acid Oxidation and Synthesis]] · [[Hormonal Regulation of Metabolism]] · [[Digestive system]]
