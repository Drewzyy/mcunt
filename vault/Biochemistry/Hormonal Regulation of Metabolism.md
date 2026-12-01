---
id: c-hormonal-regulation-of-metabolism
concept: hormonal-regulation-of-metabolism
title: Hormonal Regulation of Metabolism
subject: biochem
topic: 1D
aamc: [1D]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["https://openstax.org/books/biology-2e/pages/7-6-connections-of-carbohydrate-protein-and-lipid-metabolic-pathways", "Claims in this note not covered by the listed opened pages were written from author background knowledge (Berg/Tymoczko/Stryer; Lehninger) and still need independent verification", "AAMC MCAT content outline, category 1D (as encoded in server/engine/curriculum.js)", "https://en.wikipedia.org/wiki/Starvation_response", "https://en.wikipedia.org/wiki/Ketone_bodies"]
related: ["[[Glycolysis]]", "[[Gluconeogenesis]]", "[[Glycogen Metabolism]]", "[[Fatty Acid Oxidation and Synthesis]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Replaced unsupported starvation gluconeogenesis figure (25-30 vs 150 g/day) with brain glucose need ~30 g/day; brain ketone ~2/3 after ~24 days confirmed; phase time boundaries remain approximate/unsourced"
---
# Hormonal Regulation of Metabolism

## ELI5
After you eat, insulin says "store it." When you haven't eaten, glucagon says "release it." Stress hormones say "release it now!" Together they keep blood sugar steady so the brain never runs out of fuel.

## What is actually happening
**Insulin** (pancreatic beta cells; raised by high blood glucose, amino acids): binds a receptor tyrosine kinase (insulin receptor), activating IRS/PI3K/Akt and the MAP kinase pathway. Effects: GLUT4 insertion in muscle and adipose (increasing glucose uptake; liver GLUT2 and brain GLUT3 are insulin-independent), increased glycolysis, glycogen synthesis, fatty acid and triglyceride synthesis, protein synthesis, K+ uptake; decreased gluconeogenesis, glycogenolysis, lipolysis, and ketogenesis.
**Glucagon** (alpha cells; raised by low glucose, amino acids): GPCR coupled to Gs, adenylyl cyclase, cAMP, PKA; acts on liver (and adipose) not muscle. Raises glycogenolysis, gluconeogenesis, lipolysis, ketogenesis; lowers glycolysis (via lower F2,6BP) and glycogen and fatty acid synthesis.
**Epinephrine** (adrenal medulla, fight-or-flight): beta receptors (cAMP) in muscle, liver, adipose; mobilizes glycogen (liver and muscle), fatty acids; alpha1 receptors act via Gq/IP3/Ca2+.
**Cortisol** (adrenal cortex; slow, steroid, changes gene expression): raises gluconeogenesis (PEPCK, G6Pase), protein catabolism in muscle, lipolysis, and causes insulin resistance with chronic excess (Cushing).
Others: growth hormone and thyroid hormone raise metabolic rate; leptin and ghrelin set appetite; AMPK is the intracellular energy sensor (activated by AMP) that turns off anabolism and turns on catabolism.

## MCAT-level detail
Phases (times approximate; they vary):
| State | Time | Hormones | Main fuel supply |
|---|---|---|---|
| Fed (absorptive) | 0-4 h | high insulin | dietary glucose; storage as glycogen and fat; liver makes VLDL |
| Early fasting (postabsorptive) | about 4-16 h | insulin falls, glucagon rises | liver glycogenolysis |
| Fasting | about 16-48 h | glucagon, cortisol, epinephrine | gluconeogenesis (lactate, glycerol, alanine), fatty acids from lipolysis; liver glycogen depleted |
| Prolonged starvation | days | low insulin, high glucagon; low T3 | ketone bodies supply brain; muscle protein breakdown slows; gluconeogenesis continues at a reduced rate because the brain's glucose need falls (to roughly 30 g/day once ketones dominate), sparing muscle protein |
- Tissue fuel use: brain, normally glucose (about 120 g/day), switches to ketone bodies (up to about two-thirds of its fuel after roughly 3 weeks of starvation); RBCs always glucose (anaerobic glycolysis); heart prefers fatty acids; muscle uses glucose/glycogen then fatty acids and ketones; liver uses fatty acids and amino acids for its own ATP and does not use ketones; adipose stores TG.
- Key phosphorylation logic: insulin dephosphorylates (activates PFK-2, glycogen synthase, ACC, PDH, HMG-CoA reductase) while glucagon (cAMP/PKA) phosphorylates (activates phosphorylase kinase, hormone-sensitive lipase; inactivates glycogen synthase, ACC, pyruvate kinase (liver), PFK-2).
- Type 1 diabetes: insulin deficiency leads to hyperglycemia, glycosuria, polyuria, lipolysis, ketoacidosis (DKA; fruity breath, Kussmaul respiration, anion gap acidosis). Type 2: insulin resistance with later beta-cell failure; hyperglycemia, usually without ketosis.
- Hormone mechanism types: peptide hormones (insulin, glucagon) bind surface receptors; steroid (cortisol) bind intracellular receptors and alter transcription; catecholamines bind GPCRs.
- Counter-regulatory hormones (glucagon, epinephrine, cortisol, GH) raise blood glucose; insulin is the only hormone that lowers it.
- Reference blood glucose: fasting about 70-100 mg/dL.

## How passages test it
Concentration graphs of insulin/glucagon/glucose over hours after a meal or fast; identify which curve and which metabolic state. Patient vignettes: insulinoma (high insulin, low glucose, ketones absent), DKA, or fasting marathon. Knockout of a receptor or phosphatase and predicted metabolite levels. Reasoning about why brain switches to ketones and why gluconeogenesis falls (spare protein).

## Traps and misconceptions
- "Insulin is needed for glucose uptake into all cells." Brain, liver, RBC uptake is insulin-independent.
- "Glucagon acts on muscle." It does not.
- "Fasting raises insulin to preserve glucose." Insulin falls.
- "Ketones are made in the fed state." Needs low insulin and high glucagon.
- "Cortisol acts as fast as epinephrine." Hours versus seconds-minutes.

## Memory hook
"Insulin = I Store It, Glucagon = Gets Glucose Going." Fed is "feast and file away," fasted is "raid the pantry, then the freezer, then the furniture (muscle protein)."

## Retrieval check
> [!question]- Retrieval check
> 1. Second messenger of glucagon? **A:** cAMP (Gs, PKA).
> 2. Which organ lacks glucagon response and glucose-6-phosphatase? **A:** Skeletal muscle.
> 3. What fuel does the brain use in prolonged starvation? **A:** Mostly ketone bodies, plus some glucose.

## Connections
[[Glycolysis]] · [[Gluconeogenesis]] · [[Glycogen Metabolism]] · [[Fatty Acid Oxidation and Synthesis]] · [[Endocrine hormones and mechanisms]] · [[Digestive system]]
