---
id: c-allosteric-and-cooperative-regulation
concept: allosteric-and-cooperative-regulation
title: Allosteric and Cooperative Regulation
subject: biochem
topic: 1A
aamc: [1A]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["Claims in this note not covered by the listed opened pages were written from author background knowledge (Berg/Tymoczko/Stryer; Lehninger) and still need independent verification", "AAMC MCAT content outline, category 1A (as encoded in server/engine/curriculum.js)"]
related: ["[[Enzyme Inhibition]]", "[[Michaelis-Menten Kinetics]]", "[[Protein Structure - Primary to Quaternary]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Fixed wording that labeled all right-shift factors (incl. 2,3-BPG, temperature) as the Bohr effect; Hb/Mb P50 (~26 / ~2-3 torr) and Hill n ~2.8-3 standard; no opened source, ATCase details unconfirmed"
---
# Allosteric and Cooperative Regulation

## ELI5
Some proteins have a dimmer switch somewhere other than where the work happens. Pressing the switch changes the protein's shape so it works better or worse. In teams of subunits, once one grabs its partner the rest grab much more easily, like people getting through a door once the first holds it open.

## What is actually happening
Allosteric regulation: an effector binds at a site distinct from the active site (allosteric site), shifting the equilibrium between a low-affinity tense (T) state and a high-affinity relaxed (R) state. Cooperativity: ligand binding to one subunit of a multi-subunit protein changes affinity of the others. Positive cooperativity gives a sigmoidal binding or velocity curve; it is steepest in the middle, which allows sensitive response to small changes in ligand concentration.

Two models: concerted (MWC; all subunits switch T to R together, symmetry preserved) and sequential (KNF; subunits change one at a time, induced fit). Real proteins fall between; the MCAT mostly expects the concept.

## MCAT-level detail
**Hemoglobin vs myoglobin**
- Myoglobin: monomer, hyperbolic O2 binding, P50 about 2-3 torr, stores O2.
- Hemoglobin (alpha2beta2, four hemes): sigmoidal, P50 about 26 torr, Hill coefficient n about 2.8-3 (max 4), delivers O2.
- Right shift (lower affinity, more O2 release to tissue): increased H+ (lower pH), CO2, 2,3-BPG, temperature. The H+/CO2 part is the Bohr effect (CO2 and H+ stabilize T state; CO2 also forms carbamates).
- Left shift: HbF (gamma chains bind 2,3-BPG less strongly, so fetal blood takes O2 from maternal blood), CO (binds Fe2+ and left-shifts remaining sites, so poisoning is worse than just lost sites).
- Fe2+ in heme; oxidized Fe3+ (methemoglobin) cannot bind O2.

**Allosteric enzymes**
- Sigmoidal v vs [S]; use K0.5 rather than Km; they do not obey Michaelis-Menten. K-type effectors shift K0.5; V-type change Vmax.
- Homotropic: the substrate itself is the effector (O2 on Hb); heterotropic: another molecule (2,3-BPG).
- Classic example: ATCase (aspartate transcarbamoylase), activated by ATP, inhibited by CTP (end-product feedback).
- Metabolic key points: PFK-1 (+AMP, +F2,6BP; -ATP, citrate), pyruvate carboxylase (+acetyl-CoA), glycogen phosphorylase, ACC.
- Covalent modification (phosphorylation) and G protein/ cAMP signaling are other regulatory mechanisms that act via conformational change.

Hill equation: log(Y/(1-Y)) = n log[L] - log K'; slope n in the middle indicates cooperativity (n = 1 none; n > 1 positive).

## How passages test it
Oxygen-dissociation curves with a shifted curve: decide whether pH decreased or 2,3-BPG increased. Enzyme assays where v vs [S] is S-shaped plus an inhibitor that moves the curve rightward and makes it steeper: allosteric inhibitor stabilizing T. Mutated subunit that cannot undergo T to R transitions: loss of cooperativity (n falls toward 1).

## Traps and misconceptions
- "Allosteric inhibitors compete with substrate." They bind elsewhere, though they can act competitively in effect (K-type).
- "Cooperativity increases total capacity." It increases sensitivity, not Vmax or maximum saturation.
- "A right shift means higher affinity." Right = lower affinity = higher P50.
- "Fetal Hb has higher intrinsic O2 affinity." It is mainly lower 2,3-BPG binding.

## Memory hook
"Right shift: CADET, face Right": CO2, Acid, 2,3-DPG, Exercise, Temperature all shift right. Hemoglobin is a rowing crew; myoglobin a solo paddler.

## Retrieval check
> [!question]- Retrieval check
> 1. Does cooperativity change the maximum O2 binding? **A:** No, it changes the shape (sigmoid) and sensitivity.
> 2. Effect of lower pH on Hb affinity? **A:** Lower affinity (Bohr effect); curve shifts right.
> 3. Why can't allosteric enzymes be fit with Km? **A:** Their v vs [S] curve is sigmoidal; use K0.5.

## Connections
[[Enzyme Inhibition]] · [[Michaelis-Menten Kinetics]] · [[Enzyme Catalysis and Active Sites]] · [[Glycolysis]] · [[Respiratory system]] · [[Circulatory system]]
