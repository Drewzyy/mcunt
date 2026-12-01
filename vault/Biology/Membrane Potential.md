---
id: c-membrane-potential
concept: membrane-potential
title: Membrane Potential
subject: bio
topic: 2A
aamc: [2A]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/35-2-how-neurons-communicate", "OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/5-3-active-transport"]
related: ["[[Membrane Transport]]", "[[Neuron Structure and Action Potential]]", "[[Synaptic Transmission]]", "[[Electrostatics]]", "[[Capacitors]]", "[[Muscle System]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Nernst constant 61.5 mV/z at 37 C, E_K worked example (-95 mV), E_Na/E_Ca/E_Cl and tissue resting potentials checked as standard values, no errors; full note not exhaustively source-checked"
---
# Membrane Potential

## ELI5
Cells keep more positive charge outside than inside, like a tiny battery. The battery is made by pumps and by leaky doors that let some ions slip out more easily than others.

## What is actually happening
The membrane potential (Vm) is the voltage difference across the membrane (inside relative to outside). Two things create it: (1) ion concentration gradients, set up mostly by the Na+/K+-ATPase, and (2) selective permeability: at rest, the membrane is much more permeable to K+ (through leak channels) than to Na+. K+ leaks out down its gradient, leaving behind uncompensated negative charge (mainly proteins and phosphates, which cannot cross), so the inside becomes negative until the electrical force pulling K+ back balances the chemical force pushing it out.

## MCAT-level detail
**Nernst equation** (equilibrium potential for one ion, no net flux):
E_ion = (RT/zF) ln([ion]out/[ion]in), which at 37 C is about (61.5 mV / z) log10([out]/[in]) (about 58 mV at 20-25 C).
- Typical mammalian neuron values (approximate): E_K about -90 mV, E_Na about +60 mV, E_Ca about +120 mV, E_Cl about -65 to -70 mV.
- Check: K+ outside 4 mM, inside 140 mM: 61.5 x log(4/140) = 61.5 x (-1.54), about -95 mV. A tenfold concentration ratio changes E by about 61.5/z mV.
- For a cation, a higher outside concentration gives a positive E; for an anion (z = -1) the sign flips.

**Goldman-Hodgkin-Katz (GHK) equation (qualitative for the MCAT)**: Vm is a permeability-weighted average of the Nernst potentials of all permeant ions. The ion with the highest permeability dominates. At rest, K+ permeability is far greater than Na+, so Vm (about -70 mV in neurons) is close to E_K but slightly less negative because some Na+ leaks in. During an action potential, Na+ permeability rises dramatically, Vm moves toward E_Na (about +30 to +40 mV peak, never reaching +60 because K+ channels begin to open and Na+ channels inactivate). Then K+ permeability rises (repolarization, undershoot toward E_K).

**Driving force** = Vm - E_ion. Current direction follows the driving force: if Vm = -70 mV and E_Na = +60, the driving force on Na+ is large and inward when channels open. When Vm = E_ion, there is no net flux of that ion.

**Role of the Na+/K+-ATPase**: not needed for the instantaneous potential (the leak creates it), but needed to maintain gradients over time. The direct electrogenic contribution is only a few mV. Blocking it causes slow depolarization as gradients run down.

**Terminology**: depolarization (Vm less negative), hyperpolarization (more negative), repolarization (return to rest). Resting potentials differ: neurons about -70 mV, skeletal muscle about -90 mV, cardiac myocytes about -85 mV, red blood cells about -10 mV.

**Effect of changing extracellular K+**: raising [K+]out (hyperkalemia) makes E_K less negative, so the cell depolarizes (inactivating Na+ channels, impairing excitability, cardiac arrhythmias). Lowering it hyperpolarizes. Changing extracellular Na+ has little effect on resting potential since permeability to Na+ is low.

**Capacitor model**: the bilayer separates charge like a capacitor (about 1 microfarad per cm^2); only a tiny number of ions need to move to change Vm substantially.

## How passages test it
A table gives intracellular and extracellular ion concentrations and asks which ion's equilibrium potential is closest to the measured resting potential, or the direction of ion movement when a channel opens. A graph of Vm as extracellular K+ is increased asks for the predicted slope (about 61 mV per decade at high K+ when K+ permeability dominates). Toxins (tetrodotoxin blocks voltage-gated Na+ channels, tetraethylammonium blocks K+ channels, ouabain blocks the pump) are linked to effects on Vm. Questions on how increasing Na+ permeability or adding a K+ ionophore (valinomycin) shifts the potential.

## Traps and misconceptions
- "The Na+/K+ pump creates the resting potential directly." The potential is mainly due to K+ leak down its gradient; the pump maintains the gradients.
- "At rest, Vm equals E_K exactly." It is slightly depolarized from E_K by Na+ leak.
- "Equilibrium means concentrations are equal." It means chemical and electrical forces balance.
- "Peak of action potential reaches E_Na." It approaches but does not reach it.
- Sign errors: the Nernst potential for Cl- flips sign (z = -1).
- "A lot of ions cross to set the potential." Very few relative to total.

## Memory hook
"Vm is a popularity vote weighted by permeability": the ion with the most open doors (K+ at rest) gets the loudest voice. Nernst = one ion's wish; Goldman = the committee's compromise.

## Retrieval check
> [!question]- Retrieval check
> 1. Why is the resting potential close to E_K? **A:** Resting membrane permeability is dominated by K+ leak channels.
> 2. What happens to resting Vm when extracellular K+ increases? **A:** E_K becomes less negative so the cell depolarizes.
> 3. If Vm = E_Cl, what is the net Cl- flux? **A:** Zero.

## Connections
[[Membrane Transport]] · [[Neuron Structure and Action Potential]] · [[Synaptic Transmission]] · [[Electrostatics]] · [[Capacitors]] · [[Muscle System]]
