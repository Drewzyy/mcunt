---
id: c-fatty-acid-oxidation-and-synthesis
concept: fatty-acid-oxidation-and-synthesis
title: Fatty Acid Oxidation and Synthesis
subject: biochem
topic: 1D
aamc: [1D]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["https://en.wikipedia.org/wiki/Beta_oxidation", "https://en.wikipedia.org/wiki/Fatty_acid_synthesis", "https://en.wikipedia.org/wiki/Ketone_bodies", "https://openstax.org/books/biology-2e/pages/7-6-connections-of-carbohydrate-protein-and-lipid-metabolic-pathways", "Claims in this note not covered by the listed opened pages were written from author background knowledge (Berg/Tymoczko/Stryer; Lehninger) and still need independent verification", "AAMC MCAT content outline, category 1D (as encoded in server/engine/curriculum.js)"]
related: ["[[Citric Acid Cycle]]", "[[Hormonal Regulation of Metabolism]]", "[[Pentose Phosphate Pathway]]"]
last_reviewed: 2026-12-01
---
# Fatty Acid Oxidation and Synthesis

## ELI5
Fat is the body's long-term fuel tank. To burn it, the cell snips fatty acid chains two carbons at a time into acetyl-CoA. To build it, the cell does the reverse job in a different room (the cytosol), stitching two carbons at a time using NADPH as the glue.

## What is actually happening
**Mobilization:** hormone-sensitive lipase (activated by epinephrine/glucagon via cAMP/PKA; inhibited by insulin) in adipocytes releases fatty acids and glycerol. Fatty acids travel on albumin. Glycerol goes to liver for gluconeogenesis. In the fed state lipoprotein lipase (LPL, insulin-induced, on capillary endothelium) takes fatty acids from chylomicrons and VLDL.
**Beta-oxidation (mitochondrial matrix):**
- Activation in cytosol: acyl-CoA synthetase, fatty acid + CoA + ATP gives acyl-CoA + AMP + PPi (costs 2 ATP equivalents).
- Carnitine shuttle: CPT-I (outer membrane; rate-limiting; inhibited by malonyl-CoA) converts acyl-CoA to acylcarnitine; translocase moves it; CPT-II regenerates acyl-CoA in the matrix.
- Repeating 4 steps: acyl-CoA dehydrogenase (FAD gives FADH2), enoyl-CoA hydratase, 3-hydroxyacyl-CoA dehydrogenase (NAD+ gives NADH), thiolase (cleaves off acetyl-CoA).
**Synthesis (cytosol, fed state, liver/adipose/mammary):** citrate is exported from mitochondria (when ATP is high and citrate accumulates), cleaved by ATP-citrate lyase to acetyl-CoA + OAA. Acetyl-CoA carboxylase (ACC; biotin; ATP + CO2) makes malonyl-CoA (the committed, rate-limiting step). Fatty acid synthase (multi-enzyme complex) adds two carbons per cycle from malonyl-CoA using NADPH, ending at palmitate (16:0). NADPH comes from the pentose phosphate pathway (and malic enzyme).

## MCAT-level detail
- Palmitate (C16): 7 rounds, yields 8 acetyl-CoA, 7 FADH2, 7 NADH. ATP: 8 x 10 + 7 x 1.5 + 7 x 2.5 = 108, minus 2 for activation = 106 net (older convention 129). Per carbon fat yields more than carbohydrate because it is more reduced.
- Beta-oxidation vs synthesis (mirror but distinct):
  | | Oxidation | Synthesis |
  |---|---|---|
  | Location | mitochondria | cytosol |
  | Carrier | CoA | acyl carrier protein (ACP) |
  | Redox | FAD, NAD+ | NADPH |
  | 2C unit | acetyl-CoA (removed) | malonyl-CoA (added; CO2 released) |
  | Regulation | malonyl-CoA inhibits CPT-I | insulin activates ACC; glucagon, epinephrine, AMPK (and palmitoyl-CoA) inhibit it by phosphorylation; citrate activates ACC |
  Malonyl-CoA inhibiting CPT-I prevents a futile cycle.
- Odd-chain fatty acids: last round gives propionyl-CoA, converted to methylmalonyl-CoA (propionyl-CoA carboxylase, biotin) then succinyl-CoA (methylmalonyl-CoA mutase, B12). So odd-chain FAs can feed gluconeogenesis; B12 deficiency raises methylmalonic acid.
- Unsaturated fatty acids need an isomerase (and reductase for polyunsaturated), so fewer FADH2.
- Very-long-chain fatty acids begin oxidation in peroxisomes (H2O2 produced, no ATP from the first step). Medium-chain acyl-CoA dehydrogenase (MCAD) deficiency: fasting hypoglycemia without ketones.
- Humans cannot introduce double bonds beyond carbon 9: linoleic (omega-6) and alpha-linolenic (omega-3) acids are essential.
- Ketone bodies (liver mitochondria in fasting): excess acetyl-CoA (OAA scarce, diverted to gluconeogenesis) makes acetoacetate and beta-hydroxybutyrate (acetone is exhaled) via HMG-CoA synthase (rate-limiting). The liver lacks the thiophorase (succinyl-CoA:acetoacetate CoA transferase) so cannot use them; brain, muscle, and heart use them. RBCs cannot (no mitochondria). In type 1 diabetic ketoacidosis ketones build up, lowering blood pH (acetoacetate and BHB are acids).
- Triglycerides are built on glycerol-3-phosphate (from DHAP, or glycerol kinase in liver; adipose lacks glycerol kinase and needs glucose to make glycerol-3-P).

## How passages test it
Predict outcome of CPT-I deficiency (muscle weakness during fasting, hypoketotic hypoglycemia), carnitine deficiency, or malonyl-CoA analogues. Regulation by hormones after meal vs exercise. ATP yield of a given fatty acid (count cycles = carbons/2 - 1). Why a fasting person's ketone production rises and why alcohol or a carbohydrate-free diet matters.

## Traps and misconceptions
- "Synthesis is just oxidation in reverse." Different location, carrier, cofactor, and enzymes.
- "Fatty acids make glucose." Only the glycerol (and odd-chain propionyl) can.
- "Brain burns fatty acids." Fatty acids bind albumin and don't cross the blood-brain barrier readily; the brain uses glucose and ketones.
- "Ketone bodies are all ketones." Beta-hydroxybutyrate is technically a hydroxy acid.
- Counting rounds: C16 needs 7 cuts, not 8.

## Memory hook
"Out of the cytosol, in through the shuttle: CPT-I is the revolving door, and malonyl-CoA is the 'Do Not Enter' sign."

## Retrieval check
> [!question]- Retrieval check
> 1. How many acetyl-CoA, NADH, FADH2 from palmitate? **A:** 8, 7, 7.
> 2. What inhibits CPT-I? **A:** Malonyl-CoA.
> 3. Which enzyme is the rate-limiting step of fatty acid synthesis and what activates it? **A:** Acetyl-CoA carboxylase; citrate and insulin.

## Connections
[[Citric Acid Cycle]] · [[Gluconeogenesis]] · [[Pentose Phosphate Pathway]] · [[Hormonal Regulation of Metabolism]] · [[Digestive system]] · [[Oxidative Phosphorylation]]
