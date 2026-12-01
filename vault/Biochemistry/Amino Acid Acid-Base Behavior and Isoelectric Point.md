---
id: c-amino-acid-acid-base-behavior-and-isoelectric-point
concept: amino-acid-acid-base-behavior-and-isoelectric-point
title: Amino Acid Acid-Base Behavior and Isoelectric Point
subject: biochem
topic: 1A
aamc: [1A]
knowledge_type: concept
difficulty: 3
verification: drafted
provenance: tutor-generated
sources: ["https://en.wikipedia.org/wiki/Isoelectric_point", "https://en.wikipedia.org/wiki/Amino_acid", "Claims in this note not covered by the listed opened pages were written from author background knowledge (Berg/Tymoczko/Stryer; Lehninger) and still need independent verification", "AAMC MCAT content outline, category 1A (as encoded in server/engine/curriculum.js)"]
related: ["[[Amino Acid Structure and Classification]]", "[[Protein Folding and Denaturation]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Fixed Asp pI example (1.99+3.90 gives 2.9, not 2.8; now Lehninger 1.88+3.65=2.77) and Lys pI (9.8 -> 9.7 from 8.95/10.53); pKa table standard textbook values"
---
# Amino Acid Acid-Base Behavior and Isoelectric Point

## ELI5
Each amino acid has little handles that can gain or lose a proton depending on how acidic the solution is. Add acid and the molecule picks up positive charge; add base and it picks up negative charge. The isoelectric point is the pH at which the positives and negatives exactly cancel.

## What is actually happening
Every ionizable group has a pKa, the pH at which it is half protonated. When pH < pKa the group is mostly protonated; when pH > pKa mostly deprotonated (Henderson-Hasselbalch: pH = pKa + log([A-]/[HA])). Protonated carboxyl (-COOH) is neutral; deprotonated is -1. Protonated amine (-NH3+) is +1; deprotonated is neutral. A titration curve shows a plateau (buffer region) around each pKa and a steep jump at the isoelectric point (pI) of the neutral form.

## MCAT-level detail
Approximate pKa values (textbooks differ by a few tenths; the MCAT gives values or expects ranges):
| Group | pKa |
|---|---|
| alpha-COOH | about 2 |
| alpha-NH3+ | about 9-10 |
| Asp side chain | about 3.7-3.9 |
| Glu side chain | about 4.1-4.3 |
| His side chain | about 6.0 |
| Cys side chain | about 8.3 |
| Tyr side chain | about 10.1-10.5 |
| Lys side chain | about 10.5 |
| Arg side chain | about 12.5 |

**Computing pI:** average the two pKa values that bracket the neutral (zwitterion) species.
- No ionizable side chain: pI = (pKa1 + pKa2)/2. Gly: (2.34 + 9.60)/2 = 5.97.
- Acidic side chain (Asp, Glu): average the two lowest pKa values. Asp: (1.88 + 3.65)/2 = about 2.8.
- Basic side chain (Lys, Arg, His): average the two highest. Lys: (8.95 + 10.53)/2 = about 9.7.
Step-by-step: draw the species from fully protonated (most positive) to fully deprotonated; find the one with net 0; pI is the midpoint of the pKa values on either side of it.

**Net charge vs pH:** pH < pI gives net positive (migrates to the cathode, - electrode); pH > pI gives net negative (migrates to the anode, + electrode); at pI no net migration and solubility is minimum. Applications: isoelectric focusing, ion-exchange chromatography (cation exchanger binds positive proteins), and electrophoresis. For a protein, pI reflects the balance of acidic and basic residues.

## How passages test it
A titration curve of an unknown amino acid with three plateaus: identify side-chain type (three pKa values means ionizable R). Or: a peptide in pH 7 buffer on an ion-exchange column: determine net charge from pI and decide elution order. Or: a drug or enzyme residue's protonation state in a pH-shifted compartment (lysosome pH about 5 vs cytosol 7.2), asking whether His becomes charged.

## Traps and misconceptions
- "The pI is always the midpoint of the first and last pKa." Only the two flanking the neutral species count.
- "Zwitterion means neutral overall at any pH." It means both charges on one molecule; net charge is zero only at pI.
- "pH = pKa means neutral." It means 50% protonated; net charge is usually fractional.
- Confusing the direction of migration: below pI the molecule is positive and goes to the negative electrode.

## Memory hook
"Low pH, loaded with protons, positive and proud." Acids' pI is low (Asp about 2.8), bases' pI is high (Lys about 9.7). The pI is the "Peace Index": all charges at peace, net zero.

## Retrieval check
> [!question]- Retrieval check
> 1. pI of Glu with pKa 2.2, 4.3, 9.7? **A:** (2.2 + 4.3)/2 = 3.25.
> 2. At pH 7, which way does Lys (pI about 9.7) migrate in an electric field? **A:** Toward the cathode (net positive).
> 3. Why is His a good physiological buffer? **A:** Its side-chain pKa (about 6) is near physiological pH.

## Connections
[[Amino Acid Structure and Classification]] · [[Protein Folding and Denaturation]] · [[Enzyme Catalysis and Active Sites]]
