---
id: c-thermodynamics-enthalpy-entropy-gibbs-free-energy
concept: thermodynamics-enthalpy-entropy-gibbs-free-energy
title: Thermodynamics - Enthalpy, Entropy, Gibbs Free Energy
subject: genchem
topic: 5E
aamc: [5E]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["OpenStax Chemistry 2e, 16.4 Free energy, https://openstax.org/books/chemistry-2e/pages/16-4-free-energy"]
related: ["[[Chemical equilibrium and Le Chatelier]]", "[[Reaction kinetics and rate laws]]", "[[Colligative properties]]", "[[Solubility and Ksp]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Replaced unsupported 'MCAT convention' first-law sign claim with both conventions; 400 K example recomputed OK; ATP -30.5 and heat capacities from standard knowledge."
---
# Thermodynamics: Enthalpy, Entropy, Gibbs Free Energy

## ELI5
Nature likes two things: letting go of energy (rolling downhill) and spreading out into more messy possibilities. Gibbs free energy combines both into one score that tells you whether a reaction will go by itself.

## What is actually happening
Thermodynamics tells you **whether** a process is favorable and how far it goes; kinetics tells you **how fast**. Heat flow at constant pressure is enthalpy (H); disorder or the number of accessible microstates is entropy (S); G = H - TS predicts spontaneity at constant T and P.

## MCAT-level detail
**First law:** delta U = q + w, where w = work done *on* the system (the chemistry/IUPAC convention). Physics texts and many MCAT prep books instead write delta U = Q - W with W = work done *by* the system; both describe the same physics. Read the passage for which convention it uses. Energy is conserved. For gases, w = -P delta V (work on the system when it is compressed).

**State functions** (path-independent): U, H, S, G, P, V, T. **Not** state functions: q (heat) and w (work).

**Enthalpy:** delta H = q at constant P. Negative = exothermic (heat released); positive = endothermic. Bond breaking absorbs energy; bond forming releases it: delta H ≈ sum(bonds broken) - sum(bonds formed).
- **Hess's law:** reverse a reaction -> flip sign of delta H; multiply by n -> multiply delta H by n; add reactions -> add delta H.
- delta H_rxn = sum(n delta H_f products) - sum(n delta H_f reactants). Standard enthalpy of formation of an element in its standard state = 0.
- **Calorimetry:** q = m c delta T (specific heat of water 4.184 J/g C); q = C delta T for a bomb calorimeter (constant volume, giving delta U). Heat of phase change q = n delta H_fus or n delta H_vap; temperature stays constant during the phase change.

**Entropy:** delta S_rxn = sum S(products) - sum S(reactants). S increases: solid < liquid << gas, with more moles of gas, with higher temperature, with mixing/dissolving (usually), and with larger/more flexible molecules. Second law: delta S_universe >= 0 for spontaneous processes. Third law: perfect crystal at 0 K has S = 0.

**Gibbs free energy:** delta G = delta H - T delta S (T in kelvin; watch units: delta H in kJ, delta S in J/K -> convert).

| delta H | delta S | Spontaneity |
|---|---|---|
| - | + | always spontaneous |
| + | - | never spontaneous |
| - | - | spontaneous at low T |
| + | + | spontaneous at high T |

- delta G < 0 spontaneous (exergonic); delta G > 0 nonspontaneous (endergonic); delta G = 0 at equilibrium.
- Crossover temperature: T = delta H / delta S.
- **delta G = delta G° + RT ln Q** and at equilibrium **delta G° = -RT ln K**. K > 1 means delta G° < 0. Also delta G° = -nFE° for electrochemistry (cross-link).
- Coupling: an unfavorable reaction (delta G > 0) can be driven by a favorable one (ATP hydrolysis, delta G°' about -30.5 kJ/mol) when summed.
- **Biochemical standard state:** delta G°' (pH 7); the sign tells direction under standard conditions, but actual delta G depends on concentrations (Q).
- Spontaneous does not mean fast: diamond to graphite is spontaneous but incredibly slow; glucose burning needs activation.
- **Temperature dependence of K (van 't Hoff):** endothermic reactions have K increasing with T; exothermic K decreasing with T.
- Heat capacity differences: c(ice) about 2.09, c(water) 4.18, c(steam) about 2.0 J/g K. Heating curves have plateaus for melting and boiling.

## How passages test it
- A table of delta H and delta S for a few reactions where the student determines at which temperature each becomes spontaneous.
- Heating curve graph with computation of total heat for warming and melting.
- Hess's-law cycle with given enthalpies for steps.
- Protein folding or hydrophobic effect: delta S of the solvent (water) increases when nonpolar groups cluster, driving folding despite ordering of the chain.
- Enzyme coupling diagrams with delta G values.

## Traps and misconceptions
- Mixing J and kJ in delta H - T delta S.
- Using Celsius for T.
- Believing negative delta G means a fast reaction; enzymes change kinetics, not delta G.
- Thinking a catalyst changes delta H or delta G; it only lowers activation energy, equally for forward and reverse.
- Thinking entropy of a system can never decrease: it can, if surroundings gain more.
- Calling heat a state function.
- Assigning delta H_f ≠ 0 to O2(g) or graphite.

## Memory hook
"**Gibbs = H minus T-S**: **Hot** days make **Entropy** count more." Table: "-/+ always, +/- never; matching signs depend on T: low T the enthalpy rules, high T the entropy rules."

> [!question]- Retrieval check
> 1. delta H = +40 kJ, delta S = +100 J/K. Above what T is it spontaneous? **A:** T > 400 K.
> 2. What is delta G at equilibrium, and what is delta G° if K = 1? **A:** delta G = 0; delta G° = 0.
> 3. Is heat a state function? **A:** No; q and w are path dependent, U, H, S, G are state functions.

## Connections
[[Chemical equilibrium and Le Chatelier]] · [[Reaction kinetics and rate laws]] · [[Electrochemical cells]] · [[Intermolecular forces]] · [[Colligative properties]]
