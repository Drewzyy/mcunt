---
id: c-bioenergetics-and-atp
concept: bioenergetics-and-atp
title: Bioenergetics and ATP
subject: biochem
topic: 1D
aamc: [1D]
knowledge_type: concept
difficulty: 3
verification: verified
provenance: tutor-generated
sources: ["https://openstax.org/books/biology-2e/pages/7-2-glycolysis", "AAMC MCAT content outline, category 1D (as encoded in server/engine/curriculum.js)", "https://en.wikipedia.org/wiki/Adenosine_triphosphate"]
related: ["[[Glycolysis]]", "[[Oxidative Phosphorylation]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Fixed ATP turnover (body weight per day, not pool mass); phosphoryl-transfer values match Lehninger table (PEP -61.9, 1,3-BPG -49.3, PCr -43.0, ATP -30.5, G6P -13.8); recomputed -16.7 and -220 kJ/mol"
---
# Bioenergetics and ATP

## ELI5
Cells run on a rechargeable battery called ATP. Burning food charges the battery; spending the battery powers everything that would not happen on its own, by hooking a downhill reaction to an uphill one.

## What is actually happening
Free energy change decides spontaneity: delta G < 0 is spontaneous (exergonic), > 0 requires input (endergonic). ATP hydrolysis (ATP + H2O to ADP + Pi) is strongly exergonic and is coupled to endergonic processes through shared intermediates (phosphorylating a substrate) or conformational coupling (ion pumps, motors). Cells keep ATP/ADP far from equilibrium, which makes actual delta G of hydrolysis much more negative than standard.

## MCAT-level detail
- delta G = delta G°' + RT ln Q; delta G°' = -RT ln Keq. At equilibrium delta G = 0. Biochemical standard state (°'): pH 7, [water] taken as 1. R = 8.314 J/(mol K).
- delta G°' for ATP hydrolysis about -30.5 kJ/mol (-7.3 kcal/mol); in cells about -50 to -65 kJ/mol because [ATP]/[ADP][Pi] is held high.
- Why ATP releases energy: relief of charge repulsion among the phosphates, greater resonance stabilization of products (ADP, Pi), better solvation of products, and Pi entropy. The "high-energy bond" label is misleading; the energy is in the whole reaction, not the bond itself.
- Phosphoryl-transfer potential (kJ/mol, hydrolysis delta G°'): PEP about -62, 1,3-BPG about -49, creatine phosphate about -43, ATP about -30.5, glucose-6-P about -14. Compounds higher on the list can phosphorylate ADP; ATP can phosphorylate glucose.
- Coupling: delta G values are additive. Hexokinase: glucose + Pi (+13.8) coupled with ATP hydrolysis (-30.5) gives about -16.7 kJ/mol.
- Redox: delta G°' = -n F delta E°' with F = 96.5 kJ/(V mol). NAD+/NADH E°' = -0.32 V; 1/2 O2/H2O = +0.82 V. Oxidation of NADH by O2: delta E = 1.14 V, delta G°' = -2 x 96.5 x 1.14 = about -220 kJ/mol.
- Thermodynamics vs kinetics: a negative delta G says nothing about rate; enzymes provide rate, not direction.
- Activated carriers: ATP (phosphoryl), NADH/FADH2 (electrons for ATP), NADPH (electrons for biosynthesis), acetyl-CoA (acyl), UDP-glucose, SAM (methyl), biotin (CO2). The ATP pool is small (on the order of 100 g or less) but is recycled so fast that a person hydrolyzes roughly their own body weight of ATP per day; creatine phosphate buffers it in muscle.
- Substrate-level phosphorylation (glycolysis, TCA) vs oxidative phosphorylation (ETC) vs photophosphorylation.

## How passages test it
Given delta G°' of two reactions, compute the coupled reaction and decide if it is spontaneous. Given concentrations, evaluate Q and the sign of delta G (a reaction with positive delta G°' can still go forward if Q is small). Interpret energy diagrams. Compare ATP yield across substrates.

## Traps and misconceptions
- "The bond breaking releases energy." Breaking bonds costs energy; the net reaction releases it.
- "Positive delta G°' means it never happens." Concentrations (Q) can make delta G negative; that is how many glycolytic reactions run near equilibrium.
- "Enzymes change delta G." They do not.
- "ATP is stored energy." Turnover is minutes; fat and glycogen are the stores.

## Memory hook
"ATP is cash, fat is the savings account, glycogen is the checking account."

## Retrieval check
> [!question]- Retrieval check
> 1. Relation of delta G and delta G°'? **A:** delta G = delta G°' + RT ln Q.
> 2. Why is cellular ATP hydrolysis more exergonic than standard? **A:** [ATP]/[ADP][Pi] is kept far above equilibrium.
> 3. Which has higher phosphoryl-transfer potential, PEP or ATP? **A:** PEP.

## Connections
[[Glycolysis]] · [[Oxidative Phosphorylation]] · [[Citric Acid Cycle]] · [[Enzyme Catalysis and Active Sites]] · [[Thermodynamics: enthalpy, entropy, Gibbs free energy]]
