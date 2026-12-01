---
id: c-enzyme-catalysis-and-active-sites
concept: enzyme-catalysis-and-active-sites
title: Enzyme Catalysis and Active Sites
subject: biochem
topic: 1A
aamc: [1A]
knowledge_type: concept
difficulty: 3
verification: drafted
provenance: tutor-generated
sources: ["https://en.wikipedia.org/wiki/Michaelis%E2%80%93Menten_kinetics", "Claims in this note not covered by the listed opened pages were written from author background knowledge (Berg/Tymoczko/Stryer; Lehninger) and still need independent verification", "AAMC MCAT content outline, category 1A (as encoded in server/engine/curriculum.js)"]
related: ["[[Michaelis-Menten Kinetics]]", "[[Enzyme Inhibition]]", "[[Allosteric and Cooperative Regulation]]"]
last_reviewed: 2026-12-01
---
# Enzyme Catalysis and Active Sites

## ELI5
An enzyme is a lock that is slightly the wrong shape for its key in just the right way: it squeezes the substrate into the awkward in-between shape needed for the reaction, so the reaction goes much faster. It does not change where the reaction ends up, only how fast it gets there.

## What is actually happening
Enzymes (mostly proteins; ribozymes are catalytic RNAs) lower the activation energy (Ea) by stabilizing the transition state. They do NOT change delta G of the reaction, the equilibrium constant, or the direction; they speed both forward and reverse reactions equally. The active site is a small cleft formed by residues often distant in sequence, giving a specific microenvironment (polarity, charge). Binding follows the induced-fit model (enzyme and substrate adjust shape on binding), an improvement on rigid lock-and-key.

## MCAT-level detail
Catalytic strategies:
- Acid-base catalysis (His is the classic general acid/base)
- Covalent catalysis (transient enzyme-substrate bond, e.g. Ser in chymotrypsin forming an acyl-enzyme)
- Metal ion catalysis (stabilize charge, activate water; Zn2+ in carbonic anhydrase)
- Proximity and orientation (effective concentration), strain/distortion toward the transition state

Cofactors and coenzymes: an apoenzyme plus cofactor is a holoenzyme. Metals (Mg2+, Zn2+, Fe) are cofactors; organic coenzymes derive largely from vitamins: NAD+/NADP+ (niacin, B3), FAD (riboflavin, B2), CoA (pantothenate, B5), TPP (thiamine, B1), biotin (carboxylations), PLP (B6, transamination), THF (folate), lipoic acid. Prosthetic groups are tightly or covalently bound.

Enzyme classes (EC): oxidoreductases, transferases, hydrolases, lyases, isomerases, ligases (synthetases need ATP); a seventh class, translocases, was added in 2018 but the MCAT-level lists are usually six.

Conditions: each enzyme has a pH optimum (pepsin about 2, trypsin about 8, most intracellular about 7.4) and temperature optimum (human about 37 C); excess heat denatures. Rate roughly doubles per 10 C until denaturation.

Rate numbers: kcat (turnover number) and kcat/Km (specificity constant, upper limit about 10^8-10^9 M-1 s-1, diffusion limit). Regulation overview: allosteric effectors, covalent modification (phosphorylation), zymogen activation (trypsinogen cleaved by enteropeptidase), feedback inhibition, compartmentalization, isozymes (LDH-H vs LDH-M).

Serine protease (chymotrypsin): triad Ser195-His57-Asp102; His deprotonates Ser, which attacks the carbonyl; the oxyanion hole stabilizes the tetrahedral intermediate; water then hydrolyzes the acyl-enzyme.

## How passages test it
Reaction coordinate diagrams: identify which curve is catalyzed (lower peak, same start and end energies). Mutating a catalytic residue (His to Ala) abolishes kcat but may leave binding unchanged. Questions on vitamin deficiency that stalls a specific enzyme. pH-activity curves: bell-shaped curve implies two ionizable groups (e.g. Glu and His) needed in opposite protonation states.

## Traps and misconceptions
- "Enzymes make nonspontaneous reactions spontaneous." They cannot; delta G is unchanged.
- "Enzymes lower the energy of the transition state's products." They lower Ea by stabilizing the transition state specifically.
- "Enzymes are consumed." They are regenerated.
- "Coenzyme and cofactor are the same." Coenzymes are organic subset of cofactors.

## Memory hook
"The enzyme is a matchmaker at a party: it doesn't change whether the couple likes each other (delta G), only how fast they meet (Ea)."

## Retrieval check
> [!question]- Retrieval check
> 1. What does an enzyme change: delta G, Keq, or Ea? **A:** Only Ea.
> 2. Catalytic triad of chymotrypsin? **A:** Ser, His, Asp.
> 3. Which vitamin gives NAD+? **A:** Niacin (B3).

## Connections
[[Michaelis-Menten Kinetics]] · [[Enzyme Inhibition]] · [[Allosteric and Cooperative Regulation]] · [[Bioenergetics and ATP]] · [[Peptide Bond Formation and Hydrolysis]]
