---
id: c-synaptic-transmission
concept: synaptic-transmission
title: Synaptic Transmission
subject: bio
topic: 3A
aamc: [3A]
knowledge_type: concept
difficulty: 4
verification: drafted
reviewed: 2026-12-02
reviewer_notes: "Read in full; no errors found. Synaptic delay 0.5-1 ms not source-checked."
provenance: tutor-generated
sources: ["OpenStax Biology 2e, 35.2 How Neurons Communicate, https://openstax.org/books/biology-2e/pages/35-2-how-neurons-communicate", "OpenStax Biology 2e, 38.4 Muscle Contraction and Locomotion (neuromuscular junction), https://openstax.org/books/biology-2e/pages/38-4-muscle-contraction-and-locomotion"]
related: ["[[Neuron Structure and Action Potential]]", "[[Nervous System Organization]]", "[[Muscle System]]", "[[Membrane Transport]]"]
last_reviewed: 2026-12-01
---
# Synaptic Transmission

## ELI5
When the electrical wave reaches the end of a neuron, it can't jump to the next cell. Instead it squirts out chemical messages that float across a tiny gap and either say "go!" or "stop!" to the next cell. Then the leftover messages are cleaned up so the signal ends.

## What is actually happening
**Chemical synapse sequence:**
1. Action potential depolarizes the presynaptic terminal.
2. **Voltage-gated Ca2+ channels** open; Ca2+ enters (the trigger).
3. Ca2+ promotes fusion of neurotransmitter-filled vesicles with the membrane (SNARE proteins; synaptotagmin as Ca2+ sensor) and **exocytosis** into the synaptic cleft.
4. Neurotransmitter diffuses across the cleft and binds postsynaptic receptors.
5. Receptor response: **ionotropic** (ligand-gated ion channel, fast, ms) or **metabotropic** (GPCR with second messengers, slower, longer, modulatory).
6. Termination: enzymatic breakdown (acetylcholinesterase splits ACh into acetate + choline; choline is retaken up), **reuptake** into terminal or glia (monoamines, glutamate, GABA), or diffusion.

**Postsynaptic potentials.** EPSP: depolarizing, from Na+ (or cation) entry (e.g., glutamate AMPA/NMDA, nicotinic ACh). IPSP: hyperpolarizing, from Cl- entry or K+ exit (GABA-A, glycine). The postsynaptic neuron **integrates** them at the axon hillock: *temporal summation* (rapid repeated input from one synapse) and *spatial summation* (many synapses at once). Firing occurs if threshold is reached.

**Electrical synapses** (gap junctions): direct cytoplasmic coupling, fast, bidirectional, no neurotransmitter; found in cardiac muscle (intercalated discs), some smooth muscle, some CNS circuits.

## MCAT-level detail
| Transmitter | Class | Main roles / notes |
|---|---|---|
| Acetylcholine | choline ester | Neuromuscular junction (nicotinic, excitatory); parasympathetic targets (muscarinic); preganglionic of both ANS divisions (nicotinic); memory (Alzheimer's loses cholinergic neurons) |
| Norepinephrine | catecholamine | Sympathetic postganglionic (adrenergic receptors); arousal |
| Epinephrine | catecholamine | Adrenal medulla hormone |
| Dopamine | catecholamine | Reward, movement (loss in substantia nigra: Parkinson's) |
| Serotonin | monoamine | Mood, sleep (SSRIs block reuptake) |
| Glutamate | amino acid | Main excitatory CNS transmitter; learning (LTP via NMDA) |
| GABA, glycine | amino acid | Main inhibitory transmitters (GABA brain; glycine spinal cord) |
| Endorphins, substance P | peptides | Pain modulation (opioid receptors); substance P transmits pain |

- **Neuromuscular junction**: motor neuron releases ACh, nicotinic receptors on the motor end plate depolarize the muscle fiber (end-plate potential), triggering muscle action potential. Curare blocks nicotinic receptors (paralysis); botulinum toxin blocks ACh release (flaccid paralysis); organophosphates/nerve gases inhibit acetylcholinesterase (ACh accumulates, spasm); tetanus toxin blocks inhibitory glycine/GABA release (rigid paralysis).
- Synaptic delay about 0.5-1 ms. Transmission is unidirectional.
- Drug logic: agonist, antagonist, reuptake inhibitor, esterase inhibitor, release blocker. Cocaine blocks dopamine reuptake; amphetamines promote release.
- Plasticity: **long-term potentiation** (strengthened synapse) involves NMDA receptor (needs glutamate and depolarization to relieve Mg2+ block; Ca2+ influx), AMPA receptor insertion.

## How passages test it
- Patch-clamp or intracellular traces showing EPSP/IPSP summation; asked what happens when two inputs fire together or when a drug changes frequency.
- Removing extracellular Ca2+ or blocking Ca2+ channels: spike arrives, no release.
- Predicting symptoms from a toxin/drug at a named step of the sequence.
- A table of receptor ion permeability and reversal potentials: if E_rev is below threshold, the synapse is inhibitory even if depolarizing relative to rest in rare cases.

## Traps and misconceptions
- "Na+ entry triggers vesicle release." It is **Ca2+**.
- "Excitatory or inhibitory is a property of the transmitter." It depends on the **receptor** (ACh excites skeletal muscle, inhibits heart via muscarinic M2).
- "Neurotransmitters cross the postsynaptic membrane." They bind surface receptors; they don't enter.
- "More release means a bigger action potential." Postsynaptic response is graded; spikes stay all-or-none.
- Mixing up curare (receptor blocker) and botulinum (release blocker).

## Memory hook
Calcium is the Cashier: no Ca2+, no vesicle "purchase". Glutamate = Go, GABA = Gotta stop.

## Retrieval check
> [!question]- Retrieval check
> 1. What ion entry directly triggers vesicle fusion? **A:** Ca2+ through voltage-gated Ca2+ channels.
> 2. A nerve agent inhibits acetylcholinesterase. Effect at the NMJ? **A:** ACh persists, sustained depolarization, spasm then paralysis.
> 3. Which ion flux typically causes an IPSP? **A:** Cl- influx (GABA-A) or K+ efflux.

## Connections
[[Neuron Structure and Action Potential]] · [[Nervous System Organization]] · [[Muscle System]] · [[Membrane Transport]] · [[Endocrine Hormones and Mechanisms]]
