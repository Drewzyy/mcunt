---
id: c-atomic-structure-and-quantum-numbers
concept: atomic-structure-and-quantum-numbers
title: Atomic Structure and Quantum Numbers
subject: genchem
topic: 4E
aamc: [4E]
knowledge_type: concept
difficulty: 3
verification: verified
provenance: tutor-generated
sources: ["OpenStax Chemistry 2e, 6.4 Electronic structure of atoms (electron configurations), https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations", "OpenStax Chemistry 2e, 6.2 The Bohr model, https://openstax.org/books/chemistry-2e/pages/6-2-the-bohr-model"]
related: ["[[Periodic trends]]", "[[Electromagnetic radiation]]", "[[Spectroscopy (IR, UV-Vis, NMR)]]", "[[Covalent bonding and hybridization]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Checked all numbers/rules; no errors found."
---
# Atomic Structure and Quantum Numbers

## ELI5
An atom is like a huge apartment building. The nucleus is a tiny marble in the lobby, and the electrons live in rooms around it. Each room has an address made of four numbers, and no two electrons can have the exact same address.

## What is actually happening
Electrons are not tiny planets; they are described by wavefunctions (orbitals) that give the probability of finding the electron somewhere. Solving the Schrodinger equation for hydrogen gives allowed energy states, each labeled by quantum numbers. Light is absorbed or emitted when an electron jumps between quantized levels, which is why atoms have line spectra rather than continuous ones.

## MCAT-level detail
**Quantum numbers**

| Symbol | Name | Allowed values | Determines |
|---|---|---|---|
| n | principal | 1, 2, 3 ... | shell, energy, size |
| l | angular momentum | 0 to n-1 (s=0, p=1, d=2, f=3) | subshell shape |
| m_l | magnetic | -l to +l (2l+1 values) | orbital orientation |
| m_s | spin | +1/2 or -1/2 | spin direction |

- Subshell capacity: s = 2, p = 6, d = 10, f = 14 electrons. Shell n holds 2n^2 electrons.
- Number of orbitals in shell n = n^2.
- **Pauli exclusion:** no two electrons share all four quantum numbers (max 2 per orbital, opposite spins).
- **Hund's rule:** fill degenerate orbitals singly with parallel spins before pairing.
- **Aufbau:** fill lowest energy first. Order: 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f ...

**Configuration exceptions (MCAT favorites):** Cr is [Ar] 4s1 3d5 (not 4s2 3d4) and Cu is [Ar] 4s1 3d10 (not 4s2 3d9), because half-filled and fully filled d subshells are extra stable. Mo and Ag follow the same pattern. When forming cations, **remove the outermost (highest n) electrons first**: Fe becomes Fe2+ by losing 4s electrons ([Ar] 3d6), not 3d.

**Magnetism:** paramagnetic = at least one unpaired electron (attracted to a field); diamagnetic = all paired (weakly repelled). Zn2+ ([Ar] 3d10) is diamagnetic, Fe3+ ([Ar] 3d5) is paramagnetic with five unpaired electrons.

**Bohr/hydrogen energies:** E_n = -13.6 eV / n^2 (hydrogen-like ions: -13.6 Z^2 / n^2 eV). Photon energy for a transition: E = hf = hc/lambda = |E_final - E_initial|. Emission: electron drops to lower n. Absorption: electron rises to higher n. Lyman series ends at n = 1 (UV), Balmer at n = 2 (visible), Paschen at n = 3 (IR).

**Atomic vocabulary:** atomic number Z = protons; mass number A = protons + neutrons; isotopes share Z but differ in A; average atomic mass is the abundance-weighted mean of isotope masses. Ions: charge = protons - electrons.

**Heisenberg uncertainty:** you cannot know position and momentum exactly at once (delta x delta p >= h/4pi). The Bohr orbit picture is wrong; orbitals are probability clouds. Nodes: radial nodes = n - l - 1; total nodes = n - 1.

## How passages test it
- A table of ionization energies (successive IE) with a huge jump after the 2nd or 3rd value: identify the number of valence electrons and thus the group.
- An emission-spectrum figure with lines labeled by wavelength: compute which transition produced which line (shorter wavelength means bigger energy gap).
- A question asking which set of quantum numbers is illegal (for example l = n, or m_l outside -l to +l).
- Photoelectric-style setup: photon energy must exceed the work function; frequency, not intensity, controls whether electrons are ejected.

## Traps and misconceptions
- "4s fills before 3d, so 4s is lower in energy for ions too." For transition-metal ions, the 4s electrons leave first.
- Writing Cr as 4s2 3d4: the real configuration is 4s1 3d5.
- Treating n = 2, l = 2 as legal: l runs only to n-1.
- Thinking higher intensity gives higher energy photons: energy depends on frequency only.
- Confusing spin quantum number with physical spinning.

## Memory hook
"Four addresses: **N**eighborhood (shell), **L**ayout (shape), **M**ailbox (orientation), **S**pin (which way the resident sleeps)." Cr and Cu are "half-full snobs": they steal one 4s electron to get a flat d5 or d10.

> [!question]- Retrieval check
> 1. How many orbitals and how many electrons are in the n = 3 shell? **A:** 9 orbitals (n^2), 18 electrons (2n^2).
> 2. What is the ground-state configuration of Cu, and why? **A:** [Ar] 4s1 3d10; a full d subshell is extra stable.
> 3. Which electrons does Fe lose first to make Fe2+? **A:** The two 4s electrons, giving [Ar] 3d6.

## Connections
[[Periodic trends]] · [[Nuclear decay and half-life]] · [[Electromagnetic radiation]] · [[Spectroscopy (IR, UV-Vis, NMR)]] · [[Covalent bonding and hybridization]]
