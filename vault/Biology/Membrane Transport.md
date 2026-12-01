---
id: c-membrane-transport
concept: membrane-transport
title: Membrane Transport
subject: bio
topic: 2A
aamc: [2A]
knowledge_type: concept
difficulty: 4
verification: verified
provenance: tutor-generated
sources: ["OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/5-2-passive-transport", "OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/5-3-active-transport", "OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/5-4-bulk-transport"]
related: ["[[Plasma Membrane Structure]]", "[[Membrane Potential]]", "[[Renal System]]", "[[Colligative Properties]]", "[[Thermodynamics: enthalpy, entropy, Gibbs free energy]]", "[[Bioenergetics and ATP]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Full pass; no errors"
---
# Membrane Transport

## ELI5
Some things slide through the membrane by themselves, some need a helper door, and some must be pushed uphill by a pump that burns fuel (ATP). Water moves toward the side with more dissolved stuff.

## What is actually happening
Transport is classified by whether it needs energy and what it moves. Passive transport moves solutes down their concentration (or electrochemical) gradient and needs no energy input; active transport moves them against the gradient and requires an energy source.

## MCAT-level detail
| Type | Gradient | Protein? | Energy | Examples |
|---|---|---|---|---|
| Simple diffusion | down | no | none | O2, CO2, steroids |
| Facilitated diffusion (channel) | down | yes (channel; gated) | none | ion channels, aquaporins |
| Facilitated diffusion (carrier) | down | yes (saturable, specific) | none | GLUT glucose transporters |
| Primary active | up | pump | ATP hydrolysis | Na+/K+-ATPase, Ca2+-ATPase, H+-ATPase |
| Secondary active | up for one solute, driven by another's gradient | co-transporter | indirect (Na+ gradient) | SGLT (Na+/glucose symport), Na+/Ca2+ antiport |
| Endo-/exocytosis | bulk | vesicles | ATP | phagocytosis, pinocytosis, receptor-mediated endocytosis (LDL) |

- **Carrier kinetics**: facilitated transport shows saturation (Vmax, Km) and competitive inhibition, like enzymes; simple diffusion shows linear dependence on gradient. Channels can be gated (voltage-, ligand-, mechanically gated).
- **Fick's law** (qualitatively): flux increases with concentration difference, surface area, and permeability; decreases with membrane thickness. Lipid solubility predicts permeability.
- **Na+/K+-ATPase**: 3 Na+ out and 2 K+ in per ATP, which is electrogenic (net 1 positive charge out per cycle), keeps [Na+] low and [K+] high inside, and supports resting potential and secondary transport. Inhibited by ouabain and digoxin.
- **Secondary active transport**: symport (same direction, e.g., SGLT1 in intestine and kidney) vs antiport (opposite directions). The energy comes from the electrochemical Na+ gradient, so ultimately depends on the pump.
- **Osmosis**: water moves across a semipermeable membrane toward higher solute concentration (lower water potential). Osmotic pressure pi = iMRT (van 't Hoff). Tonicity compares solution to the cell: hypotonic (cell swells, may lyse), isotonic (no net movement, ~0.9% NaCl or 300 mOsm), hypertonic (cell shrinks, crenation). Tonicity depends on nonpenetrating solutes only: urea can permeate and so does not hold water in the same way. Plant cells have walls and turgor pressure; in hypertonic solutions they plasmolyze.
- **Free energy for transport**: moving a neutral solute up a gradient costs deltaG = RT ln(C2/C1); for ions include the membrane potential: deltaG = RT ln(C2/C1) + zF deltaPsi.
- **Receptor-mediated endocytosis**: clathrin-coated pits; LDL receptors; defects cause familial hypercholesterolemia. Exocytosis: Golgi-derived vesicles fuse with the membrane via SNARE proteins; also adds membrane (the cell surface area balances endo- and exocytosis).
- **Kidney and gut**: transcellular vs paracellular transport (through cells vs between them), polarized epithelial cells with different transporters on apical and basolateral surfaces.

## How passages test it
A graph of uptake rate vs external concentration is linear (simple diffusion) or plateaus (carrier); adding a competitive inhibitor or an ATP-depleting poison (cyanide, 2,4-DNP) tests whether transport is active or passive. A cell is placed in solutions of various tonicities and the student predicts volume change or computes osmolarity (NaCl counts as 2 osmoles per mole, ignoring ion pairing). Questions about why digoxin increases cardiac contractility (inhibits Na+/K+ pump, raises intracellular Na+, reduces Na+/Ca2+ exchange, raises Ca2+). Glucose absorption passages combine SGLT and GLUT.

## Traps and misconceptions
- "Facilitated diffusion needs ATP." It does not; it is passive but saturable.
- "Secondary active transport uses no energy." It uses stored gradient energy created by ATP.
- "Water moves toward lower solute concentration." Toward higher.
- "Isotonic means equal concentration of everything." Equal effective osmolarity of nonpenetrating solutes.
- "Channels are always open." Most are gated.
- "Osmotic pressure is the pressure a solution exerts on its own." It is the pressure needed to prevent water inflow.

## Memory hook
Passive = downhill coasting on a bike; primary active = pedaling uphill (ATP); secondary active = hitching a ride on another cyclist's downhill (Na+ going in drags glucose in). "Water follows salt."

## Retrieval check
> [!question]- Retrieval check
> 1. A transport process saturates and requires no ATP. What is it? **A:** Carrier-mediated facilitated diffusion.
> 2. How many Na+ and K+ are moved per cycle of the Na+/K+-ATPase? **A:** 3 Na+ out and 2 K+ in.
> 3. Why is a red blood cell in 0.5% NaCl likely to swell? **A:** The solution is hypotonic; water enters the cell by osmosis.

## Connections
[[Plasma Membrane Structure]] · [[Membrane Potential]] · [[Renal System]] · [[Colligative Properties]] · [[Thermodynamics: enthalpy, entropy, Gibbs free energy]] · [[Bioenergetics and ATP]]
