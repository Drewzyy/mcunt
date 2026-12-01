---
id: c-oxidative-phosphorylation
concept: oxidative-phosphorylation
title: Oxidative Phosphorylation
subject: biochem
topic: 1D
aamc: [1D]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["https://openstax.org/books/biology-2e/pages/7-4-oxidative-phosphorylation", "https://en.wikipedia.org/wiki/Oxidative_phosphorylation", "Claims in this note not covered by the listed opened pages were written from author background knowledge (Berg/Tymoczko/Stryer; Lehninger) and still need independent verification", "AAMC MCAT content outline, category 1D (as encoded in server/engine/curriculum.js)"]
related: ["[[Citric Acid Cycle]]", "[[Bioenergetics and ATP]]", "[[Glycolysis]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Proton stoichiometry (I 4, III 4, IV 2; 10/NADH, 6/FADH2; ~4 H+/ATP incl. transport) checked as standard textbook values, no errors; rest of note not exhaustively source-checked"
---
# Oxidative Phosphorylation

## ELI5
Think of a hydroelectric dam. Electrons from food run through a chain of protein stations that pump protons uphill into a reservoir (the space between the mitochondrial membranes). The protons then rush back down through a turbine (ATP synthase) that makes ATP. Oxygen is the drain that keeps the electrons flowing.

## What is actually happening
Inner mitochondrial membrane. Electrons from NADH enter at Complex I (NADH dehydrogenase) and from FADH2 via Complex II (succinate dehydrogenase) (and glycerol-3-P dehydrogenase, fatty acyl-CoA dehydrogenase) into the quinone pool (coenzyme Q/ubiquinone), then Complex III (cytochrome bc1, Q cycle), cytochrome c (mobile, in the intermembrane space), Complex IV (cytochrome c oxidase), finally reducing O2 to H2O. Complexes I, III, IV pump H+ from matrix to intermembrane space, building the proton-motive force (a pH gradient plus a membrane potential, inside negative). ATP synthase (F0 channel, F1 catalytic head) lets H+ flow back into the matrix and makes ATP from ADP + Pi (chemiosmotic coupling, Mitchell).

## MCAT-level detail
- Proton pumping: Complex I 4 H+, Complex III 4 H+ (net), Complex IV 2 H+; Complex II 0. About 10 H+ per NADH, 6 per FADH2.
- Electron flow follows rising reduction potential (NAD+/NADH -0.32 V to O2/H2O +0.82 V); the drop of 1.14 V per 2 electrons gives about -220 kJ/mol.
- ATP yield: about 2.5 ATP/NADH and 1.5 ATP/FADH2 (modern P/O ratios, about 4 H+ per ATP including Pi/ADP transport), older 3 and 2. Glucose total about 30-32 net (older texts 36-38; the 36-38 figure ignores proton leak and transport costs). The MCAT is usually fine with either, expecting a stated convention; with passage numbers, use the passage.
- Shuttles: cytosolic NADH cannot cross the inner membrane. Malate-aspartate shuttle (liver, heart, kidney) delivers NADH to the matrix (2.5 ATP each). Glycerol-3-phosphate shuttle (skeletal muscle, brain) transfers electrons to FAD (1.5 ATP each).
- Respiratory control: ATP synthase and thus the whole chain slows when ADP is low (high ATP/ADP), and speeds up when ADP is high (exercise). Oxygen is required as the terminal acceptor; without it the chain backs up, NADH accumulates, and the TCA cycle and PDH stall.

| Agent | Target | Effect |
|---|---|---|
| Rotenone, amytal | Complex I | block electron flow, ATP drops, O2 use drops |
| Malonate | Complex II (SDH) | competitive inhibitor |
| Antimycin A | Complex III | blocks electron flow |
| Cyanide, azide, CO, H2S | Complex IV | blocks electron flow (binds a3 Fe/Cu) |
| Oligomycin | ATP synthase F0 | stops H+ flow; gradient builds; ETC stalls (O2 use falls) |
| 2,4-DNP, FCCP, aspirin overdose | uncouplers (proton ionophores) | dissipate gradient; O2 use rises, ATP falls, heat |
| UCP1 (thermogenin) | brown fat | physiological uncoupling, heat |
- Chemical uncouplers raise O2 consumption (chain runs unrestrained) but lower ATP, producing hyperthermia. Oligomycin lowers O2 consumption; adding an uncoupler then restores it (classic Seahorse-type trace).
- ATP/ADP exchange (ANT) is driven by the membrane potential; phosphate carrier brings in Pi (H+ symport).
- Reactive oxygen species leak mainly from Complexes I and III; Mn-SOD, catalase, glutathione peroxidase handle them. Carbon monoxide also binds hemoglobin.
- Mitochondria have maternally inherited DNA; defects (Leber hereditary optic neuropathy, Complex I) hit high-ATP tissues.

## How passages test it
Oxygen electrode traces with sequential addition of substrate, ADP, oligomycin, uncoupler, and cyanide: predict slope changes. Which complex is blocked given accumulation of reduced versus oxidized carriers upstream/downstream of the block (upstream reduced, downstream oxidized). Gradients: pH inside the matrix is higher (more alkaline). Calculating ATP from substrates entering at different points.

## Traps and misconceptions
- "ATP is made directly by the electron transport chain." It is made by ATP synthase using the proton gradient.
- "Uncouplers lower oxygen consumption." They raise it.
- "Glycolytic NADH always yields 2.5 ATP." Depends on the shuttle.
- "The matrix is acidic." The intermembrane space is more acidic; the matrix is more basic and negative.
- "Cyanide blocks ATP synthase." It blocks Complex IV.

## Memory hook
Dam analogy: ETC = pumps, gradient = reservoir, ATP synthase = turbine, O2 = drain, 2,4-DNP = a hole in the dam (water drains without spinning the turbine; furnace heats up).

## Retrieval check
> [!question]- Retrieval check
> 1. Which complex does not pump protons? **A:** Complex II.
> 2. Effect of 2,4-DNP on O2 consumption and ATP? **A:** O2 use rises, ATP synthesis falls, heat increases.
> 3. Why do FADH2 yield less ATP than NADH? **A:** They enter at Complex II, bypassing Complex I's pumping.

## Connections
[[Citric Acid Cycle]] · [[Bioenergetics and ATP]] · [[Glycolysis]] · [[Fatty Acid Oxidation and Synthesis]] · [[Organelles]] · [[Membrane potential]]
