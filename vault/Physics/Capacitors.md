---
id: c-capacitors
concept: capacitors
title: Capacitors
subject: physics
topic: 4C
aamc: [4C]
knowledge_type: concept
difficulty: 4
verification: verified
provenance: tutor-generated
sources: ["https://openstax.org/books/university-physics-volume-2/pages/8-1-capacitors-and-capacitance", "https://openstax.org/books/university-physics-volume-2/pages/8-2-capacitors-in-series-and-in-parallel", "https://openstax.org/books/university-physics-volume-2/pages/8-3-energy-stored-in-a-capacitor", "https://openstax.org/books/university-physics-volume-2/pages/8-4-capacitor-with-a-dielectric"]
related: ["[[Electrostatics]]", "[[DC Circuits and Ohm's Law]]", "[[Work, Energy, and Power]]", "[[Neuron Structure and Action Potential]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Recomputed geometry, energy, defibrillator, series examples and dielectric table; no errors."
---
# Capacitors

## ELI5
A capacitor is a tiny rechargeable bucket for electric charge: two metal plates close together with a gap between them. Connect a battery, charge piles up on the plates, and the bucket stores energy you can release later in a quick burst, like a camera flash.

## What is actually happening
A battery moves charge +Q onto one plate and -Q onto the other. The plates create a nearly uniform electric field E = V/d in the gap. The ratio of stored charge to voltage is the capacitance, C = Q/V, which depends only on geometry and the material between the plates, not on Q or V. A dielectric (insulator) between the plates polarizes: its molecular dipoles line up and partially cancel the field, so for the same charge the voltage is lower, which means higher capacitance.

## MCAT-level detail
**Core equations.**
- C = Q/V; unit farad, F = C/V (practical sizes: pF, nF, μF).
- Parallel plate: C = κε₀A/d, with ε₀ = 8.85×10⁻¹² F/m, κ = dielectric constant (κ = 1 for vacuum, about 1 for air, about 80 for water, a few for plastics and membrane lipids).
- Energy stored: U = ½CV² = ½QV = Q²/(2C). Energy density u = ½κε₀E².
- Worked geometry: A = 1.0 cm² = 1.0×10⁻⁴ m², d = 1.0 mm. C = (8.85×10⁻¹²)(1.0×10⁻⁴)/(1.0×10⁻³) = 8.85×10⁻¹³ F = 0.89 pF. Doubling A doubles C; doubling d halves C.
- Worked energy: a 10 μF capacitor at 100 V stores ½(10×10⁻⁶)(100)² = 0.050 J. A defibrillator delivering 200 J from 5.0 kV needs C = 2U/V² = 400/(2.5×10⁷) = 16 μF.

**Combinations (opposite of resistors).**
- Parallel: C_eq = C₁ + C₂ + ... (same V; charges add).
- Series: 1/C_eq = 1/C₁ + 1/C₂ + ... (same Q; voltages add; C_eq is smaller than the smallest).
- Worked: 2.0 μF and 4.0 μF. Parallel: 6.0 μF. Series: 1/C = 1/2 + 1/4 = 3/4, so C = 1.33 μF. On 12 V in series: Q = 1.33 × 12 = 16 μC on each; V₁ = 16/2.0 = 8.0 V, V₂ = 16/4.0 = 4.0 V; sum 12 V. ✓ The smaller capacitor takes the larger voltage.

**Dielectric insertion (the classic two-case problem).**
| Quantity | Battery stays connected (V fixed) | Battery disconnected (Q fixed) |
|---|---|---|
| C | × κ | × κ |
| V | unchanged | ÷ κ |
| Q | × κ | unchanged |
| E | unchanged | ÷ κ |
| U | × κ | ÷ κ |
In the disconnected case energy falls because the dielectric is pulled in (the field does positive work on the slab). Check: U = Q²/2C with Q fixed and C × κ gives U ÷ κ. ✓

**RC circuits.** Time constant τ = RC (units Ω × F = s). Charging: Q(t) = Q_max(1 − e^(−t/τ)); discharging: Q(t) = Q₀e^(−t/τ). After one τ a charging capacitor is at 63% of final charge; a discharging one has 37% left; after about 5τ essentially complete. R = 1.0 kΩ, C = 10 μF: τ = 10 ms. At t = 0 a discharged capacitor acts like a wire (short); at steady state in DC it acts like an open circuit (no current).

**Biological link.** A cell membrane is a capacitor: lipid bilayer is the dielectric, about 7 nm thick, with capacitance around 1 μF per cm² of membrane. Together with ion-channel resistance it forms an RC circuit; the membrane time constant explains why potentials do not change instantly.

## How passages test it
- A capacitor in a circuit with a switch: asks the current immediately after closing (V/R), at steady state (zero), or the voltage across the capacitor at long times (equal to the battery for a single RC branch).
- Changing plate separation, plate area, or inserting a dielectric, then asking how Q, V, E, U change; the key move is deciding whether the battery stays attached.
- Combination networks: reduce series and parallel pieces step by step to find equivalent C, then back out the voltage on each.
- Defibrillator or camera-flash passage asking for stored energy.
- Membrane passage using capacitance per area and a measured potential to estimate charge separation (Q = CV).

## Traps and misconceptions
- Capacitors in series/parallel follow the OPPOSITE rule to resistors.
- "C depends on the charge or voltage." It depends on geometry and dielectric only.
- Using C = Q/V to claim that doubling V doubles C. It doubles Q instead.
- Forgetting that energy is ½CV², not CV².
- Treating a charged, isolated capacitor as if V stayed constant when a dielectric is inserted.
- "Current flows through the gap." In DC, charge does not cross the dielectric; current only flows while charging or discharging.
- Mixing mm with m or μF with F in calculations.

## Memory hook
"Capacitors are the opposite of resistors in combos: parallel is plus." Picture two buckets side by side (parallel): more total storage. Stack them end to end (series) and the narrowest one limits you.

## Retrieval check
> [!question]- Retrieval check
> 1. A 5.0 μF capacitor is charged to 20 V. Charge and energy? **A:** Q = CV = 100 μC; U = ½CV² = ½(5.0×10⁻⁶)(400) = 1.0×10⁻³ J.
> 2. A capacitor is charged and disconnected, then a κ = 4 dielectric fills the gap. What happens to V and U? **A:** Both fall to one quarter.
> 3. Three 6.0 μF capacitors in series have what equivalent capacitance? **A:** 2.0 μF.

## Connections
[[Electrostatics]] · [[DC Circuits and Ohm's Law]] · [[Work, Energy, and Power]] · [[Electromagnetic Radiation]] · [[Neuron Structure and Action Potential]] · [[Electrochemical Cells]]
