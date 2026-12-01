---
id: c-nuclear-decay-and-half-life
concept: nuclear-decay-and-half-life
title: Nuclear Decay and Half-Life
subject: genchem
topic: 4E
aamc: [4E]
knowledge_type: concept
difficulty: 3
verification: drafted
provenance: tutor-generated
sources: ["OpenStax Chemistry 2e, 21.3 Radioactive decay, https://openstax.org/books/chemistry-2e/pages/21-3-radioactive-decay", "OpenStax Chemistry 2e, 21.4 Transmutation and nuclear energy (fission, chain reactions), https://openstax.org/books/chemistry-2e/pages/21-4-transmutation-and-nuclear-energy"]
related: ["[[Atomic structure and quantum numbers]]", "[[Reaction kinetics and rate laws]]", "[[Electromagnetic radiation]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Fixed beta shielding (foil -> few mm aluminum); half-life example recomputed (5 mg) OK; medical isotope details not source-checked."
---
# Nuclear Decay and Half-Life

## ELI5
Some atoms are unstable, like a wobbly tower of blocks. Sooner or later each one shakes off a piece to become steadier. You cannot say when one specific atom will go, but in a big pile, half of them will be gone after a fixed amount of time, every time.

## What is actually happening
The strong force holds nucleons together, but the proton-proton electric repulsion grows with size. Nuclei with the wrong neutron-to-proton ratio, or too many nucleons, decay toward the "belt of stability". Each decay is a random event with a constant probability per unit time, so decay is **first-order** kinetics.

## MCAT-level detail
**Decay types** (balance both mass number A on top and atomic number Z on bottom):

| Type | Emitted | Change in nucleus | Typical parent |
|---|---|---|---|
| Alpha | He-4 nucleus (2 p, 2 n) | Z -2, A -4 | heavy nuclei, Z > 83 |
| Beta-minus | electron + antineutrino | neutron becomes proton: Z +1, A same | neutron-rich |
| Beta-plus (positron) | positron + neutrino | proton becomes neutron: Z -1, A same | neutron-poor |
| Electron capture | inner electron absorbed | Z -1, A same | neutron-poor (competes with beta-plus) |
| Gamma | high-energy photon | no change in Z or A | excited nucleus after another decay |

Penetration: alpha (stopped by paper or skin; dangerous only if ingested) < beta (stopped by a few millimeters of aluminum or plastic) < gamma (needs dense lead or thick concrete).

**Half-life math:**
- N = N0 (1/2)^(t / t1/2) = N0 e^(-kt)
- k = ln 2 / t1/2 = 0.693 / t1/2
- Fraction remaining after n half-lives = (1/2)^n. After 3 half-lives, 12.5 percent remains.
- Activity A = kN (decays per second; becquerel = 1 per second).
- Example: a 40 mg sample of an isotope with t1/2 = 6 h; how much remains after 18 h? 3 half-lives gives 40/8 = 5 mg.
- Half-life does not depend on starting amount, temperature, or pressure (nuclear process, unlike chemical rates).

**Binding energy and mass defect:** the nucleus weighs less than its separate nucleons; that missing mass converts to binding energy, E = (delta m) c^2. Iron-56 / nickel-62 region has the highest binding energy per nucleon, so fusion of light nuclei and fission of heavy nuclei both release energy.

**Fission vs fusion:** fission splits a heavy nucleus (U-235 after neutron capture) into two medium nuclei plus neutrons, enabling chain reactions. Fusion joins light nuclei (H isotopes into He) and needs extreme temperature to beat Coulomb repulsion.

**Medical context:** Tc-99m (gamma emitter, t1/2 about 6 h) for imaging; F-18 (positron emitter) for PET, where the positron annihilates with an electron to give two 511 keV gamma photons at 180 degrees; I-131 for thyroid treatment; carbon-14 dating (t1/2 about 5730 y).

## How passages test it
- A decay-curve graph (activity vs time): read off half-life, then predict remaining fraction at some later time.
- A decay chain written in words ("alpha, then two betas"): track Z and A.
- A semilog plot of ln N vs t: slope = -k.
- Choosing an isotope for imaging versus therapy based on half-life and emission type (short t1/2 for diagnostics; therapy wants local energy deposition, such as beta or alpha).

## Traps and misconceptions
- "After two half-lives everything is gone." Half remains after one, a quarter after two.
- Beta decay does not eject an orbital electron; the electron is created when a neutron converts to a proton.
- Gamma emission does not change the element.
- Heating a sample does not speed up radioactive decay.
- Mixing up which direction Z moves for beta-plus (Z decreases).

## Memory hook
"Alpha is a fat Helium: **-2 and -4**. Beta-minus: the neutron *promotes* itself (Z up by one). Gamma just sheds its coat." Half-life is a game of "take half, again, and again; never zero".

> [!question]- Retrieval check
> 1. U-238 undergoes alpha decay; what is the daughter? **A:** Th-234 (Z = 90).
> 2. A sample has t1/2 = 10 min. What fraction remains after 40 min? **A:** (1/2)^4 = 1/16.
> 3. What happens to Z and A in beta-minus decay? **A:** Z increases by 1, A unchanged.

## Connections
[[Atomic structure and quantum numbers]] · [[Reaction kinetics and rate laws]] · [[Electromagnetic radiation]] · [[Periodic trends]]
