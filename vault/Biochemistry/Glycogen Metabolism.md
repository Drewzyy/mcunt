---
id: c-glycogen-metabolism
concept: glycogen-metabolism
title: Glycogen Metabolism
subject: biochem
topic: 1D
aamc: [1D]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["https://en.wikipedia.org/wiki/Glycogenolysis", "https://en.wikipedia.org/wiki/Glycogenesis", "https://en.wikipedia.org/wiki/Glycogen_storage_disease", "Claims in this note not covered by the listed opened pages were written from author background knowledge (Berg/Tymoczko/Stryer; Lehninger) and still need independent verification", "AAMC MCAT content outline, category 1D (as encoded in server/engine/curriculum.js)"]
related: ["[[Hormonal Regulation of Metabolism]]", "[[Gluconeogenesis]]", "[[Glycolysis]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "PKA/phosphorylase kinase/PP1/inhibitor-1, muscle Ca2+/AMP control, branch spacing and 4-residue stop checked as standard textbook content, no errors; full note not exhaustively source-checked"
---
# Glycogen Metabolism

## ELI5
Glycogen is a branching sugar storage tree. After a meal the liver and muscle hang glucose onto its branches; when you need energy they snip glucose off the tips. The liver shares its glucose with the whole body; muscle keeps its own.

## What is actually happening
Glycogen is a branched polymer of glucose: alpha-1,4 linkages in chains, alpha-1,6 branches about every 8-12 residues. Branching gives many free non-reducing ends so synthesis and breakdown happen fast, and makes it compact and soluble. Stores: liver about 100 g (maintains blood glucose, roughly a day of fasting); skeletal muscle about 400 g (local use only).
**Glycogenesis (cytosol):** glucose to G6P (hexokinase/glucokinase), to G1P (phosphoglucomutase), to UDP-glucose (UDP-glucose pyrophosphorylase; PPi hydrolysis pulls it forward). Glycogenin (self-glucosylating primer) starts a chain; glycogen synthase (rate-limiting) adds glucose to non-reducing ends by alpha-1,4 bonds; branching enzyme moves a 6-7 residue block to make an alpha-1,6 branch.
**Glycogenolysis:** glycogen phosphorylase (rate-limiting; cofactor pyridoxal phosphate, B6) cleaves alpha-1,4 bonds by phosphorolysis (using Pi, not water), releasing glucose-1-phosphate without spending ATP. It stops 4 residues from a branch. Debranching enzyme has two activities: a transferase moves 3 residues to another chain, and alpha-1,6-glucosidase releases the branch glucose as free glucose (about 10% of product). G1P becomes G6P (phosphoglucomutase). Liver G6P is dephosphorylated by glucose-6-phosphatase in the ER to free glucose; muscle lacks it, so muscle G6P enters glycolysis.

## MCAT-level detail
**Regulation** (reciprocal; the two key enzymes are opposite in phosphorylation state):
| | Glycogen phosphorylase | Glycogen synthase |
|---|---|---|
| Phosphorylated | active (a) | inactive (b) |
| Dephosphorylated | inactive (b) | active (a) |
- Glucagon (liver only) and epinephrine bind GPCRs, raise cAMP, activate PKA, which phosphorylates phosphorylase kinase (activating it) and glycogen synthase (inactivating it); phosphorylase kinase phosphorylates phosphorylase (activating). PKA also phosphorylates and activates inhibitor-1, which blocks protein phosphatase-1 (PP1).
- Insulin activates PP1 (via Akt/ phosphatase signaling), which dephosphorylates, activating synthase and inactivating phosphorylase and phosphorylase kinase.
- Epinephrine in liver also works through alpha1 receptors (IP3, Ca2+); in muscle only epinephrine acts (muscle has no glucagon receptor).
- Muscle allosteric regulation: Ca2+ (via calmodulin) activates phosphorylase kinase during contraction; AMP activates phosphorylase b; ATP and G6P inhibit. Muscle glycogenolysis matches demand.
- Liver allosteric: glucose binds phosphorylase a and promotes dephosphorylation (inhibiting breakdown); G6P activates glycogen synthase b.
- Glycogen storage diseases:
  | Type | Enzyme defect | Features |
  |---|---|---|
  | I von Gierke | glucose-6-phosphatase | severe fasting hypoglycemia, hepatomegaly, high lactate, uric acid, lipids |
  | II Pompe | lysosomal alpha-1,4-glucosidase | cardiomegaly, hypotonia |
  | III Cori/Forbes | debranching enzyme | milder hypoglycemia, limit dextrin accumulates |
  | IV Andersen | branching enzyme | abnormal long chains, cirrhosis |
  | V McArdle | muscle phosphorylase | exercise cramps, no lactate rise, myoglobinuria |
  | VI Hers | liver phosphorylase | mild hypoglycemia |
- Energetics: storing one glucose as glycogen costs about 2 ATP-equivalents (ATP at hexokinase, UTP at UDP-glucose formation); breakdown gives G1P without spending ATP, so glycolysis from glycogen nets 3 ATP per glucose instead of 2.

## How passages test it
Hormone treatment of liver vs muscle tissue: which responds to glucagon vs epinephrine. A phospho-state question: after a drug raising cAMP, predict phosphorylation and activity of phosphorylase and synthase. McArdle vs von Gierke case descriptions (lactate during exercise; fasting glucose). Experiments with PP1 inhibitors.

## Traps and misconceptions
- "Phosphorylation activates everything." It inactivates glycogen synthase.
- "Muscle glycogen raises blood glucose." No glucose-6-phosphatase in muscle.
- "Phosphorylase uses water." It uses inorganic phosphate (phosphorolysis).
- "Glucagon works on muscle." Muscle has no glucagon receptors.
- "Debranching enzyme makes mostly glucose." Most product is G1P.

## Memory hook
"Phosphorylation = Phosphorylase fires, synthase sleeps." Liver is the Generous Bank (shares glucose), muscle is the Private Safe (hoards).

## Retrieval check
> [!question]- Retrieval check
> 1. Product of glycogen phosphorylase? **A:** Glucose-1-phosphate.
> 2. State of glycogen synthase after glucagon? **A:** Phosphorylated, inactive.
> 3. Why does muscle not release free glucose? **A:** It lacks glucose-6-phosphatase.

## Connections
[[Hormonal Regulation of Metabolism]] · [[Gluconeogenesis]] · [[Glycolysis]] · [[Endocrine hormones and mechanisms]] · [[Allosteric and Cooperative Regulation]]
