---
id: c-pentose-phosphate-pathway
concept: pentose-phosphate-pathway
title: Pentose Phosphate Pathway
subject: biochem
topic: 1D
aamc: [1D]
knowledge_type: concept
difficulty: 3
verification: drafted
provenance: tutor-generated
sources: ["https://en.wikipedia.org/wiki/Pentose_phosphate_pathway", "Claims in this note not covered by the listed opened pages were written from author background knowledge (Berg/Tymoczko/Stryer; Lehninger) and still need independent verification", "AAMC MCAT content outline, category 1D (as encoded in server/engine/curriculum.js)"]
related: ["[[Glycolysis]]", "[[Fatty Acid Oxidation and Synthesis]]"]
last_reviewed: 2026-12-01
---
# Pentose Phosphate Pathway

## ELI5
This is the cell's side workshop. It burns a little glucose not for ATP but to make NADPH (a reducing "paint remover" used for building fats and fighting oxidants) and five-carbon sugars for DNA and RNA.

## What is actually happening
Occurs in the cytosol, active in liver, adipose, adrenal cortex, lactating mammary gland, gonads, and red blood cells.
**Oxidative phase (irreversible):** glucose-6-phosphate, by G6P dehydrogenase (G6PD, the rate-limiting, regulated step), is oxidized to 6-phosphogluconolactone, producing the first NADPH; lactonase and then 6-phosphogluconate dehydrogenase make ribulose-5-phosphate, giving a second NADPH and releasing CO2. Net: 2 NADPH per G6P, no ATP made or used.
**Non-oxidative phase (reversible):** ribulose-5-P is isomerized to ribose-5-P or epimerized to xylulose-5-P; transketolase (coenzyme TPP, vitamin B1) and transaldolase shuffle carbons, interconverting 5-carbon sugars with fructose-6-P and glyceraldehyde-3-P, which return to glycolysis.

## MCAT-level detail
- Regulation: NADPH inhibits G6PD (competes with NADP+); high NADP+/NADPH ratio activates it; insulin induces G6PD transcription (fed state, when lipogenesis needs NADPH).
- Flexibility: if the cell needs both NADPH and ribose, the oxidative phase alone suffices; need ribose without NADPH uses the non-oxidative phase backward from F6P/G3P; need NADPH but not ribose recycles pentoses back to glycolysis intermediates.
- Uses of NADPH: reductive biosynthesis (fatty acid, cholesterol, steroid synthesis), glutathione reductase (keeps glutathione reduced to neutralize H2O2 and protect RBC membranes), cytochrome P450 detoxification, NADPH oxidase in phagocyte respiratory burst (superoxide), nitric oxide synthase.
- NADPH vs NADH: NADPH is for anabolism and defense, NADH for catabolic ATP generation; cells keep NADP+/NADPH low (mostly reduced) and NAD+/NADH high (mostly oxidized).
- G6PD deficiency (X-linked): oxidative stress (fava beans, primaquine/sulfa drugs, infection) causes hemolytic anemia, Heinz bodies, bite cells. Carrier state offers some protection from malaria.
- Chronic granulomatous disease: defective NADPH oxidase, recurrent catalase-positive infections.
- Wernicke-Korsakoff: thiamine deficiency impairs transketolase (and PDH, alpha-KG dehydrogenase).

## How passages test it
RBCs exposed to an oxidant in G6PD-deficient vs normal samples: lower glutathione, hemolysis. 14C-glucose labeling at C1 versus C6: C1 is lost as CO2 by the oxidative phase, C6 is not. A tissue profile asks why the liver and adrenal cortex have high PPP flux (lipogenesis, steroids).

## Traps and misconceptions
- "PPP makes ATP." It does not directly.
- "NADPH feeds the electron transport chain." NADH and FADH2 do; NADPH is biosynthetic.
- "The oxidative phase is reversible." It is irreversible; non-oxidative is reversible.
- "G6PD deficiency causes problems all the time." Only under oxidative stress.

## Memory hook
"PPP = Paint-remover Producing Pathway: NADPH." Fava beans: "Fava = Fatal for G6PD."

## Retrieval check
> [!question]- Retrieval check
> 1. Rate-limiting enzyme? **A:** G6P dehydrogenase.
> 2. What is the product relevant to fatty acid synthesis? **A:** NADPH.
> 3. Which coenzyme does transketolase need? **A:** Thiamine pyrophosphate (TPP).

## Connections
[[Glycolysis]] · [[Fatty Acid Oxidation and Synthesis]] · [[Nucleic acid structure]] · [[Hormonal Regulation of Metabolism]]
