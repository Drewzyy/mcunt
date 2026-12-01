---
id: c-neuron-structure-and-action-potential
concept: neuron-structure-and-action-potential
title: Neuron Structure and Action Potential
subject: bio
topic: 3A
aamc: [3A]
knowledge_type: concept
difficulty: 4
verification: drafted
reviewed: 2026-12-02
reviewer_notes: "Read in full; no errors found. Not every claim source-checked by reviewer (writer confirmed rest/threshold/saltatory)."
provenance: tutor-generated
sources: ["OpenStax Biology 2e, 35.1 Neurons and Glial Cells, https://openstax.org/books/biology-2e/pages/35-1-neurons-and-glial-cells", "OpenStax Biology 2e, 35.2 How Neurons Communicate, https://openstax.org/books/biology-2e/pages/35-2-how-neurons-communicate", "Wikipedia, Action potential (Na+/K+ channel kinetics, refractoriness), https://en.wikipedia.org/wiki/Action_potential", "Wikipedia, Resting potential, https://en.wikipedia.org/wiki/Resting_potential"]
related: ["[[Membrane Potential]]", "[[Synaptic Transmission]]", "[[Membrane Transport]]", "[[Nervous System Organization]]"]
last_reviewed: 2026-12-01
---
# Neuron Structure and Action Potential

## ELI5
A neuron is a cell shaped like a tree with one long wire. When it gets a strong enough nudge, a wave of electrical change runs down the wire like a line of dominoes, always the same size, never fading. Stronger nudges don't make a bigger wave, they make more waves per second.

## What is actually happening
**Structure.** Dendrites receive input; the soma (cell body) holds the nucleus and integrates it; the **axon hillock / axon initial segment** has the highest density of voltage-gated Na+ channels and is the usual spike-initiation zone; the axon carries the signal to axon terminals (synaptic boutons). Oligodendrocytes (CNS) and Schwann cells (PNS) make myelin, a lipid insulator wrapped around axons, with gaps called **nodes of Ranvier**. Other glia: astrocytes (blood-brain barrier, K+ and neurotransmitter buffering), microglia (immune), ependymal cells (CSF).

**Resting state.** Resting potential is about -70 mV (neuron). It is set mostly by K+ leak channels (membrane is far more permeable to K+ than Na+ at rest) and maintained long-term by the **Na+/K+ ATPase** (3 Na+ out, 2 K+ in per ATP; electrogenic, contributes a few mV). Inside is negative, [K+] high inside, [Na+] high outside.

**Action potential sequence** (all-or-none):
1. Stimulus depolarizes the membrane (e.g., EPSPs summing at the hillock).
2. If threshold (about -55 mV) is reached, voltage-gated Na+ channels open (activation gate); Na+ rushes in (positive feedback), depolarizing toward +30 to +40 mV (near E_Na, never reaching it).
3. At the peak, Na+ channels **inactivate** (inactivation gate closes, time-dependent) and slower voltage-gated K+ channels open.
4. K+ leaves, **repolarizing** the membrane.
5. K+ channels close slowly, so the membrane overshoots below rest: **hyperpolarization (afterhyperpolarization)**.
6. Na+ channels recover from inactivation; leak channels and the Na+/K+ ATPase restore resting potential and ion gradients.

**Refractory periods.** *Absolute*: Na+ channels are open or inactivated, no stimulus can fire another spike; this guarantees one-way propagation and caps firing frequency. *Relative*: during hyperpolarization a stronger-than-normal stimulus can fire a spike.

**Propagation.** Local current from the active patch depolarizes the next patch. In myelinated axons the signal jumps node to node (**saltatory conduction**): channels are clustered at nodes, myelin raises membrane resistance and lowers capacitance, so current spreads far inside the axon. Faster, and energetically cheaper (less Na+ to pump). Larger axon diameter also increases speed (lower internal resistance).

## MCAT-level detail
- Nernst: E_ion = (61.5 mV / z) log([ion]out/[ion]in) at 37 C. Typical E_K about -90 mV, E_Na about +60 mV. Resting potential lies near E_K. See [[Membrane Potential]]; the Goldman equation weights ions by permeability.
- **All-or-none**: amplitude fixed once threshold is crossed. Intensity is encoded by **firing frequency** and by number of neurons recruited.
- Graded potentials (EPSP/IPSP) vary in size, decay with distance, and can summate (temporal and spatial). Action potentials do not decay.
- Changing extracellular [K+]: raising it makes E_K less negative, so resting potential depolarizes (hyperkalemia can inactivate Na+ channels and block firing). Lowering [Na+]out lowers spike amplitude but not resting potential much.
- Drugs/toxins: tetrodotoxin and lidocaine block voltage-gated Na+ channels (no spike); TEA blocks K+ channels (prolonged repolarization); ouabain inhibits Na+/K+ ATPase (gradients run down slowly).
- Demyelination (multiple sclerosis; Guillain-Barre in PNS) slows or blocks conduction.

| Phase | Dominant event | Membrane potential |
|---|---|---|
| Rest | K+ leak | about -70 mV |
| Depolarization | Na+ influx | toward +30 mV |
| Repolarization | K+ efflux, Na+ inactivated | falling |
| Hyperpolarization | K+ channels still open | below -70 mV |

## How passages test it
- A voltage-vs-time trace with a drug added: identify which channel is blocked from the change (no upstroke: Na+ block; slow/absent downstroke: K+ block).
- Experiments varying extracellular ion concentrations; predict which parameter shifts (use Nernst reasoning).
- Conduction velocity comparisons between myelinated and unmyelinated axons, or with a lesion.
- Threshold stimulation graphs: peak height flat while frequency rises with stimulus.

## Traps and misconceptions
- "The Na+/K+ pump generates each action potential." No, passive channel flux does; the pump slowly restores gradients (thousands of spikes can occur with the pump blocked).
- "Na+ and K+ concentrations change a lot during a spike." Very little ion actually moves; the gradients are essentially unchanged per spike.
- "The refractory period is because the neuron runs out of Na+." It is Na+ channel inactivation.
- "Action potentials get weaker with distance." They are regenerated; graded potentials decay.
- "Myelin makes Na+ channels everywhere." Channels are concentrated at nodes; the internodal axon has few.

## Memory hook
Na+ goes In to make the spike Pop up (Na-In-Up); K+ Kicks out to Knock it back down. Inactivation gate = the bouncer who locks the door right after the rush.

## Retrieval check
> [!question]- Retrieval check
> 1. Why can't an action potential travel backward? **A:** Na+ channels behind the wave are inactivated (absolute refractory period).
> 2. A toxin blocks voltage-gated K+ channels. What happens to the spike? **A:** Upstroke is normal but repolarization is delayed/broadened.
> 3. How does the nervous system encode stimulus strength if spikes are all-or-none? **A:** Firing frequency and number of neurons recruited.

## Connections
[[Membrane Potential]] · [[Membrane Transport]] · [[Synaptic Transmission]] · [[Nervous System Organization]] · [[Tissue Types]]
