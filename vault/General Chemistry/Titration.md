---
id: c-titration
concept: titration
title: Titration
subject: genchem
topic: 5A
aamc: [5A]
knowledge_type: concept
difficulty: 4
verification: verified
provenance: tutor-generated
sources: ["OpenStax Chemistry 2e, 14.7 Acid-base titrations (half-equivalence pH = pKa; indicator choice), https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations"]
related: ["[[Acid-base equilibria and pH]]", "[[Buffers and Henderson-Hasselbalch]]", "[[Carboxylic acids and derivatives]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Checked all numbers/rules; no errors found."
---
# Titration

## ELI5
A titration is slowly adding a measured liquid (the titrant) to another liquid until a color change or pH jump tells you the two have exactly canceled. From how much you added, you work out how much was in the flask.

## What is actually happening
Acid and base react in a 1:1 mole ratio per proton (for monoprotic species). At the **equivalence point**, moles of titrant H+ (or OH-) added = moles of OH- (or H+) originally in the analyte, after allowing for stoichiometry. The **endpoint** is where the indicator changes color; a good indicator is chosen so the endpoint is close to the equivalence point.

## MCAT-level detail
**Core equation:** M_a V_a x (protons per acid) = M_b V_b x (hydroxides per base). The simple form M_a V_a = M_b V_b works for monoprotic/monohydroxy pairs.

**Strong acid + strong base:** pH 7 at equivalence; very steep vertical region.

**Weak acid + strong base (e.g. acetic acid + NaOH):**
- Start: pH from Ka (weak acid calculation).
- Before equivalence: a buffer; use Henderson-Hasselbalch, pH = pKa + log([A-]/[HA]).
- **Half-equivalence point:** [HA] = [A-], pH = pKa. This is the single most testable feature: read the pKa from the midpoint of the buffering plateau.
- **Equivalence point:** all HA converted to A-, so the solution contains a weak base and pH > 7 (often 8 to 9).
- After equivalence: excess OH- dominates.

**Weak base + strong acid:** mirror image; equivalence pH < 7 (conjugate acid BH+). Half-equivalence gives pH = pKa of BH+ (pOH = pKb).

**Weak acid + weak base:** no sharp equivalence jump; rarely used.

**Polyprotic acids:** a titration curve shows one equivalence point per acidic proton, each preceded by its own half-equivalence point. For H3PO4 titrated with NaOH: pH = pKa1 (2.15) at the first half-equivalence; pH = pKa2 (7.20) at 1.5 equivalents; pKa3 (12.35) at 2.5 equivalents. Equivalence points occur at 1, 2, 3 equivalents. Amino acids behave the same way, and the isoelectric point pI is the average of the two pKa values flanking the neutral zwitterion.

**Indicators:** pick one whose pKa (color transition range, roughly pKa +/- 1) brackets the equivalence-point pH. Phenolphthalein (transition about 8.2 to 10) suits weak acid + strong base; methyl orange (about 3.1 to 4.4) suits strong acid + weak base; bromothymol blue (about 6 to 7.6) suits strong-strong. Indicators are themselves weak acids and are used in tiny amounts.

**Buffer region:** the flat portion of the curve where pH changes slowly is the buffer region, centered on pKa.

**Calculation example:** 25.0 mL of unknown HCl needs 20.0 mL of 0.100 M NaOH. Moles OH- = 2.00 mmol; so 2.00 mmol HCl in 25.0 mL, M = 0.0800 M.

## How passages test it
- A titration curve is shown with labeled points; the student must identify the pKa, the equivalence volume, or the identity of the acid (weak vs strong, mono vs di-protic).
- Comparing two curves (different initial pH or different volumes) to infer which acid is stronger or more concentrated.
- Selecting an indicator for a given titration.
- A drug or amino-acid titration where the pI must be computed from the curve.

## Traps and misconceptions
- "Equivalence point is always pH 7." Only for strong-strong.
- Mixing equivalence point with half-equivalence point: the pKa is at half, not at full equivalence.
- For polyprotic titrations, forgetting that the volumes between equivalence points are equal for each proton, so the half-equivalence of the second proton is at 1.5 equivalents.
- Using Henderson-Hasselbalch at or past equivalence, where it does not apply.
- Indicator color changes at the endpoint, which is slightly different from equivalence.

## Memory hook
"**Half way, pH says pKa**: halfway there, the pH tells you where the acid stands." At the end of the road (equivalence), the *conjugate* decides: weak acid, so basic finish.

> [!question]- Retrieval check
> 1. What is the pH at the half-equivalence point of a weak acid titration? **A:** pH = pKa.
> 2. Why is the equivalence pH above 7 when titrating acetic acid with NaOH? **A:** The solution contains acetate, a weak base.
> 3. A diprotic acid curve has how many equivalence points and how many buffer regions? **A:** Two equivalence points and two buffer regions.

## Connections
[[Acid-base equilibria and pH]] · [[Buffers and Henderson-Hasselbalch]] · [[Carboxylic acids and derivatives]] · [[Chemical equilibrium and Le Chatelier]]
