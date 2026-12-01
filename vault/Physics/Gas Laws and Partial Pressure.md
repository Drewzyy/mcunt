---
id: c-gas-laws-and-partial-pressure
concept: gas-laws-and-partial-pressure
title: Gas Laws and Partial Pressure
subject: physics
topic: 4B
aamc: [4B]
knowledge_type: concept
difficulty: 3
verification: verified
provenance: tutor-generated
sources: ["https://openstax.org/books/chemistry-2e/pages/9-1-gas-pressure", "https://openstax.org/books/chemistry-2e/pages/9-2-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law", "https://openstax.org/books/chemistry-2e/pages/9-3-stoichiometry-of-gaseous-substances-mixtures-and-reactions", "https://openstax.org/books/chemistry-2e/pages/9-4-effusion-and-diffusion-of-gases", "https://openstax.org/books/chemistry-2e/pages/9-5-the-kinetic-molecular-theory"]
related: ["[[Fluid Statics and Buoyancy]]", "[[Respiratory System]]", "[[Fluid Dynamics and Continuity]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Recomputed combined-gas, n, partial pressures, v_rms, Graham; no errors found."
---
# Gas Laws and Partial Pressure

## ELI5
A gas is a crowd of tiny bouncing balls. Squeeze the box and they hit the walls more often (more pressure). Heat them and they bounce harder (more pressure again). If several kinds of gas share a box, each kind pushes on the walls as if it were alone, and the pushes add up.

## What is actually happening
Gas pressure comes from molecular collisions with the container walls. Temperature (in kelvin) is proportional to the average translational kinetic energy of the molecules. At low pressure and moderate-to-high temperature gases behave nearly ideally, because molecules are far apart and attractions and molecular volume are negligible.

## MCAT-level detail
**Ideal gas law.** PV = nRT.
- R = 0.0821 L·atm/(mol·K) = 8.314 J/(mol·K) = 62.4 L·torr/(mol·K). T must be in kelvin: K = °C + 273.
- STP (0°C, 1 atm): 22.4 L/mol. (IUPAC's modern STP uses 1 bar: 22.7 L/mol; the MCAT uses 22.4.)
- Combined: P₁V₁/(n₁T₁) = P₂V₂/(n₂T₂).
- Boyle (T, n const): P₁V₁ = P₂V₂. Charles (P, n const): V/T = const. Gay-Lussac (V, n const): P/T = const. Avogadro: V ∝ n at fixed T, P.
- Worked: 2.0 L of gas at 1.0 atm and 300 K is compressed to 0.50 L and heated to 600 K. P₂ = P₁V₁T₂/(V₂T₁) = 1.0 × 2.0 × 600/(0.50 × 300) = 8.0 atm.
- Moles in that sample: n = PV/RT = (1.0)(2.0)/(0.0821 × 300) = 0.081 mol.
- Density: ρ = PM/(RT). Heavier molar mass or higher pressure means denser; higher T means less dense.

**Dalton's law.** P_total = ΣP_i; P_i = X_i P_total, where X_i = n_i/n_total (mole fraction).
- Air at sea level (760 torr): O₂ is 21%, so P_O₂ = 160 torr; N₂ 78% gives about 593 torr.
- Inspired air is humidified in the airways at 37°C: water vapor pressure 47 torr. P_IO₂ = 0.21(760 − 47) = 150 torr. Typical alveolar P_O₂ is about 100 torr and P_CO₂ about 40 torr; the drop reflects O₂ uptake and CO₂ addition.
- At altitude the fraction stays 21% but barometric pressure falls. At P_B = 380 torr (about 5,500 m): P_IO₂ = 0.21(380 − 47) = 70 torr. Hypoxia occurs because partial pressure drives diffusion, not the percentage.
- Gas collected over water: P_dry = P_total − P_H₂O.

**Diffusion and partial pressure.** Gases move down their partial-pressure gradients (alveolus to capillary for O₂; capillary to alveolus for CO₂). Henry's law: dissolved concentration c = k_H P (more pressure, more dissolved gas), explaining decompression sickness and why hyperbaric O₂ raises dissolved oxygen.

**Kinetic molecular theory.** Average KE per molecule = (3/2)k_B T, same for all ideal gases at the same T. Root-mean-square speed v_rms = √(3RT/M) (M in kg/mol). O₂ at 300 K: √(3 × 8.314 × 300/0.032) = √(2.34×10⁵) = 484 m/s.
- Graham's law: rate ∝ 1/√M; light gases effuse/diffuse faster. H₂ effuses 4 times faster than O₂ (√(32/2) = 4).

**Real gases.** Deviations at high P (molecular volume matters; PV/nRT > 1) and low T (attractions matter; PV/nRT < 1 at moderate pressure). Van der Waals: (P + a n²/V²)(V − nb) = nRT. Stronger attractions raise the 'a' constant (e.g., CO₂ > He).

**Lungs and Boyle's law.** Diaphragm contraction increases thoracic volume; intrapulmonary pressure falls below atmospheric by a few mmHg; air flows in. Pneumothorax equalizes pleural and atmospheric pressure and the lung collapses.

## How passages test it
- Table of gas partial pressures across the respiratory or circulatory system; asks which direction a gas moves or what happens at altitude.
- A closed syringe or balloon experiment with changes in T or V; the question wants the direction and magnitude of change in P or V.
- Gas mixtures in a scuba tank (partial pressure of O₂ rises with depth; toxicity above about 1.4 atm, nitrogen narcosis).
- Graham's law passages with a gaseous diffusion tube.
- Graphs of PV/nRT vs P for real gases.

## Traps and misconceptions
- Using Celsius in PV = nRT. Always kelvin.
- "Partial pressure depends on the gas's mass or size." Only on its mole fraction (for ideal gases).
- "At altitude air contains less oxygen by percent." Same 21%; lower total pressure.
- "Doubling the Celsius temperature doubles the volume." Double the kelvin temperature.
- Mixing R values with units (L·atm vs J).
- Thinking the average speed is the same for all gases at the same T; the average KE is the same, speed depends on M.
- Forgetting vapor pressure of water in humidified or wet-collected gas.

## Memory hook
"PiVoT": PV = nRT. Dalton: "every gas pays its own rent" (mole fraction × total). Altitude doesn't thin the *recipe* of air, it thins the *crowd*.

## Retrieval check
> [!question]- Retrieval check
> 1. A balloon of 4.0 L at 20°C (293 K) is heated to 40°C (313 K) at constant P. New volume? **A:** 4.0 × 313/293 = 4.27 L.
> 2. Dry air total pressure 600 torr, 21% O₂. P_O₂? **A:** 126 torr.
> 3. Which diffuses faster, He (4 g/mol) or CH₄ (16 g/mol)? By how much? **A:** He, by a factor √(16/4) = 2.

## Connections
[[Fluid Statics and Buoyancy]] · [[Respiratory System]] · [[Fluid Dynamics and Continuity]] · [[Electrostatics]] · [[Acid-Base Equilibria and pH]] (CO₂ and bicarbonate buffering)
