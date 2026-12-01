---
id: c-carboxylic-acids-and-derivatives
concept: carboxylic-acids-and-derivatives
title: Carboxylic Acids and Derivatives
subject: orgo
topic: 5D
aamc: [5D]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["OpenStax Organic Chemistry 21.2 Nucleophilic acyl substitution reactions (opened), https://openstax.org/books/organic-chemistry/pages/21-2-nucleophilic-acyl-substitution-reactions", "OpenStax Organic Chemistry ch. 20 section list (20.2 structure/properties, 20.4 substituent effects on acidity), https://openstax.org/books/organic-chemistry/pages/20-2-structure-and-properties-of-carboxylic-acids"]
related: ["[[Nucleophiles, electrophiles, and leaving groups]]", "[[Aldehydes and ketones]]", "[[Alcohols]]", "[[Acid-base equilibria and pH]]", "[[Titration]]", "[[Extraction]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Anhydride IR corrected to ~1820/1760; pKa values match; acyl phosphate vs thioester ranking not source-checked."
---
# Carboxylic Acids and Derivatives

## ELI5
Carboxylic acids are the sour organic molecules (vinegar, citrus). Swap the -OH on the acid for another group (Cl, OR, NH2, another acid) and you get the "relatives": acid chlorides, esters, amides, and anhydrides. Some relatives are eager to trade partners; others, like amides, hold on tight.

## What is actually happening
In RCOOH the carbonyl carbon is attached to an OH. A nucleophile adds to C=O to make a **tetrahedral intermediate**; then the C=O reforms and expels the best leaving group. This addition-elimination is **nucleophilic acyl substitution** and differs from the plain addition seen with aldehydes and ketones, because acyl derivatives have a leaving group (Cl-, RCOO-, RO-, NR2-).

## MCAT-level detail
**Reactivity order (most to least):** acid chloride > acid anhydride > thioester > ester ~ carboxylic acid > amide > carboxylate. Basis: (1) leaving-group ability (weaker base leaves better: Cl- > RCOO- > RO- > R2N-) and (2) resonance donation from the substituent into C=O (large for N in amides, strongest for carboxylate O-, minimal for Cl). A more reactive derivative can be converted into a less reactive one, not the reverse (without special activation). Biochemical analogs: acyl phosphates and thioesters (acetyl-CoA) are activated acyl donors; acyl phosphates seem somewhat more reactive than thioesters.

**Acidity:** carboxylic acids have pKa about 4 to 5 (acetic acid 4.76), much more acidic than alcohols (about 16) because the carboxylate is **resonance stabilized** with the charge delocalized over two oxygens (equal C-O bonds of about 1.27 angstrom). Electron-withdrawing substituents nearby raise acidity (Cl-CH2-COOH pKa 2.86; CF3COOH about 0.5); electron donors lower it; the effect weakens with distance. Benzoic acid pKa 4.2. At physiological pH they are fully ionized (carboxylates), which matters in amino acids (alpha COOH pKa about 2) and fatty acids.

**Physical properties:** dimerize through two H bonds, so boiling points are very high (acetic acid 118 C, higher than propanol). Small acids are water-soluble. Amides H bond strongly (primary and secondary amides have high melting points; tertiary cannot donate).

**Key reactions:**
- Acid + SOCl2 -> acid chloride (SO2 and HCl leave).
- Acid chloride + ROH -> ester; + RNH2 -> amide (2 equiv. amine or add pyridine to absorb HCl); + RCOO- -> anhydride.
- **Fischer esterification:** RCOOH + R'OH (H+) <=> RCOOR' + H2O; equilibrium, driven by excess alcohol or removing water.
- **Saponification:** ester + NaOH -> carboxylate + alcohol; irreversible because the carboxylate is deprotonated. (Soap from triglycerides.)
- **Amide hydrolysis** requires strong acid or base and heat; in biology, proteases (serine, cysteine, aspartyl) make the process fast. The peptide bond is an amide with partial double-bond character, planar, trans.
- **Reduction:** LiAlH4 reduces acids, esters, to 1 degree alcohols and amides to amines. NaBH4 does not reduce esters or acids. DIBAL-H partially reduces esters to aldehydes at low temperature.
- Decarboxylation of beta-keto acids (and malonic acids) on heating gives CO2 + ketone via an enol.
- Lactones and lactams are cyclic esters and amides (penicillin's beta-lactam is strained and acylates the transpeptidase).
- **Nitriles** hydrolyze to carboxylic acids (via amide).

**Spectroscopy:** broad O-H stretch 2500 to 3300 cm-1; C=O about 1710 (acid), 1735 to 1745 (ester), about 1820 and 1760 (anhydride, two bands), about 1800 (acyl chloride), about 1650 (amide). 1H NMR: COOH proton at 10 to 12 ppm.

## How passages test it
- A scheme converting one derivative to another: decide which steps are feasible by reactivity ranking.
- pKa table of substituted acids; match or order by acidity using inductive effects.
- Mechanism with a tetrahedral intermediate (labeled with 18O to track which oxygen is lost).
- Peptide bond properties; ester vs amide hydrolysis rates; triglyceride saponification.
- Extraction schemes (acid -> carboxylate with NaHCO3).

## Traps and misconceptions
- "Esters can be made into acid chlorides directly": going uphill in reactivity needs activation.
- Calling the acid O-H hydrogen less acidic than an alcohol's: it is about 10^11 times more acidic.
- Thinking amides are basic: the N lone pair is delocalized into C=O; the amide O is the protonation site.
- Forgetting saponification is irreversible and Fischer is reversible.
- NaBH4 reduces esters: it does not.
- Assuming the carbonyl oxygen of the acid is the one lost in esterification (the OH of the acid leaves; the alcohol O stays).

## Memory hook
"**Cl, Anhydride, Thio, Ester, Amide: 'Can All Teachers Expect Attention?'** (from most to least reactive)". Acidity: "**Resonance makes the carboxylate happy**, so the proton leaves easily."

> [!question]- Retrieval check
> 1. Which is more reactive toward nucleophiles: ester or amide? **A:** Ester.
> 2. Why is acetic acid (pKa 4.76) more acidic than ethanol (about 16)? **A:** The acetate anion is resonance stabilized.
> 3. What does saponification of a triglyceride produce? **A:** Glycerol and fatty acid carboxylates (soap).

## Connections
[[Nucleophiles, electrophiles, and leaving groups]] · [[Aldehydes and ketones]] · [[Alcohols]] · [[Acid-base equilibria and pH]] · [[Titration]] · [[Extraction]] · [[Lipid structure]] · [[Covalent bonding and hybridization]]
