---
id: c-nucleophiles-electrophiles-and-leaving-groups
concept: nucleophiles-electrophiles-and-leaving-groups
title: Nucleophiles, Electrophiles, and Leaving Groups
subject: orgo
topic: 5D
aamc: [5D]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["OpenStax Organic Chemistry 21.2 Nucleophilic acyl substitution, https://openstax.org/books/organic-chemistry/pages/21-2-nucleophilic-acyl-substitution-reactions", "OpenStax Organic Chemistry 19.4 Nucleophilic addition to aldehydes and ketones, https://openstax.org/books/organic-chemistry/pages/19-4-nucleophilic-addition-reactions-of-aldehydes-and-ketones", "OpenStax Chemistry 2e 6.5 Periodic variations (electronegativity/size trends), https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties"]
related: ["[[Aldehydes and ketones]]", "[[Carboxylic acids and derivatives]]", "[[Alcohols]]", "[[Stereochemistry and isomerism]]", "[[Periodic trends]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Clarified conjugate-acid pKa list (H2O leaving group -> H3O+ -1.7); aprotic halide order is the standard textbook simplification."
---
# Nucleophiles, Electrophiles, and Leaving Groups

## ELI5
Most organic reactions are a "giver" meeting a "taker". The nucleophile is the giver, rich in electrons and looking for a positive spot. The electrophile is the taker, short on electrons. A leaving group is the piece that walks out the door when the new bond forms.

## What is actually happening
A nucleophile ("nucleus-loving") donates an electron pair to form a new bond; an electrophile ("electron-loving") accepts it. Curved arrows track the electron pair from the nucleophile's lone pair or pi bond to the electrophile (a partially positive carbon or a cation). When the electrophilic carbon already has a leaving group, the leaving group departs with the bonding pair.

## MCAT-level detail
- **Nucleophilicity vs basicity:** both involve electron-pair donation. Basicity is thermodynamic (attack on H+); nucleophilicity is kinetic (attack on carbon). They often track each other, but size and solvent matter.
- **Trends:** across a period, more electronegative means less nucleophilic (R3C- > R2N- > RO- > F-). With the same atom, negative charge beats neutral (HO- > H2O; RO- > ROH). Down a group in **polar protic** solvents (water, alcohols), larger atoms are better nucleophiles (I- > Br- > Cl- > F-) because small anions are strongly solvated by H bonding. In **polar aprotic** solvents (DMSO, DMF, acetone), the order follows basicity (F- > Cl- > Br- > I-), because nothing cages the anion. Bulky bases (tert-butoxide) are poor nucleophiles but good bases.
- **Electrophiles:** carbonyl carbons (delta+ from C=O polarization), alkyl halides, protonated carbonyls (stronger), carbocations, Lewis acids. Carbonyl reactivity is raised by acid catalysis (protonation) and by electron-withdrawing groups.
- **Leaving groups:** good leaving groups are weak bases, the conjugate bases of strong acids: I- > Br- > Cl- >> F-; tosylate/mesylate/triflate excellent; H2O (from protonated OH) good; **OH-, NH2-, OR-, and R- are bad** leaving groups. This is why alcohols need acid (to make H2O+) or conversion to tosylates. Rule: the weaker the base, the better the leaving group; compare pKa of the conjugate acid (HI about -10 for I-; HCl about -7 for Cl-; H3O+ about -1.7 for H2O; H2O 15.7 for OH-; NH3 about 38 for NH2-).
- **SN2:** one step, rate = k[Nu][RX], backside attack, **inversion** of configuration, favored by methyl > primary >> secondary (tertiary does not react), strong nucleophile, polar aprotic solvent. **SN1:** two steps, rate = k[RX], carbocation intermediate, racemization (typically with some inversion), favored by tertiary/allylic/benzylic substrates, weak nucleophile, polar protic solvent; carbocation rearrangements possible. **E2** (strong, bulky base, anti-periplanar H) and **E1** compete; heat favors elimination.
- **Carbonyl chemistry:** aldehydes/ketones undergo nucleophilic **addition** (no good leaving group), while carboxylic acid derivatives undergo nucleophilic **acyl substitution** (tetrahedral intermediate, then leaving group expelled). Reactivity of derivatives follows leaving-group ability: acid chloride > anhydride > thioester > ester ~ acid > amide.
- **Resonance and sterics**: electron donation by resonance (amide N lone pair) reduces electrophilicity of the carbonyl; steric bulk blocks backside attack.

## How passages test it
- A table of relative rates for halides leaving, or for several nucleophiles under different solvents; the student infers mechanism (SN1 vs SN2) from rate law and stereochemical outcome.
- Choosing conditions to convert an alcohol to a halide or tosylate.
- Curved-arrow mechanism questions with an unfamiliar reagent: identify the nucleophile, electrophile, and which bond breaks.
- Biochemical analogs: phosphate transfer (ATP), serine protease active site as nucleophile.

## Traps and misconceptions
- "Strong base means good leaving group": opposite; weak bases leave best.
- Using a single nucleophilicity order for all solvents.
- Thinking SN2 can occur at tertiary carbons.
- Forgetting that OH- cannot leave from an alcohol without activation.
- SN1 gives *exactly* 50:50: usually mostly racemization, often with slight inversion excess.
- Confusing nucleophile (donates) with electrophile (accepts) when drawing arrow direction: arrows start at the electron source.

## Memory hook
"**Nuke** = **Nu**cleophile **k**eeps giving electrons to the nucleus (positive spot)." Leaving group: "**Weak bases walk away happy**; strong bases cling."

> [!question]- Retrieval check
> 1. Rank I-, Cl-, OH- as leaving groups. **A:** I- > Cl- > OH-.
> 2. What stereochemical result does SN2 give? **A:** Inversion of configuration.
> 3. Which solvent type makes F- more nucleophilic, protic or aprotic? **A:** Polar aprotic.

## Connections
[[Aldehydes and ketones]] · [[Carboxylic acids and derivatives]] · [[Alcohols]] · [[Stereochemistry and isomerism]] · [[Acid-base equilibria and pH]] · [[Reaction kinetics and rate laws]]
