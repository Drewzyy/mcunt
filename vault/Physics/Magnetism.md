---
id: c-magnetism
concept: magnetism
title: Magnetism
subject: physics
topic: 4C
aamc: [4C]
knowledge_type: concept
difficulty: 4
verification: verified
provenance: tutor-generated
sources: ["https://openstax.org/books/university-physics-volume-2/pages/11-3-motion-of-a-charged-particle-in-a-magnetic-field", "https://openstax.org/books/university-physics-volume-2/pages/11-4-magnetic-force-on-a-current-carrying-conductor"]
related: ["[[Electrostatics]]", "[[DC Circuits and Ohm's Law]]", "[[Electromagnetic Radiation]]", "[[Newton's Laws and Forces]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Recomputed force, radius, wire field examples; right-hand rule checked; no errors."
---
# Magnetism

## ELI5
Moving electric charges make magnetic fields, and magnetic fields push on other moving charges, but always sideways to the way the charge is going. That sideways push makes charges curve in circles instead of speeding up.

## What is actually happening
A magnetic field B is produced by moving charges (currents) and by intrinsic spins in magnets. A charge q moving with velocity v in field B experiences F = qv × B, perpendicular to both v and B. Because the force is always perpendicular to the velocity, it does no work and cannot change the particle's speed, only its direction. A stationary charge feels no magnetic force.

## MCAT-level detail
**Force on a moving charge.** F = |q|vB sinθ, θ = angle between v and B. Unit of B: tesla, T = N/(A·m) = N·s/(C·m); 1 T = 10⁴ gauss; Earth's field ≈ 5×10⁻⁵ T.
- Right-hand rule for a POSITIVE charge: point the fingers along v, bend (curl) them toward B, and the thumb gives the direction of F = qv × B. For a NEGATIVE charge, reverse the result.
- Maximum force at θ = 90°; zero when v is parallel or antiparallel to B.
- Worked: proton, v = 1.0×10⁶ m/s perpendicular to B = 0.50 T. F = (1.60×10⁻¹⁹)(1.0×10⁶)(0.50) = 8.0×10⁻¹⁴ N.

**Circular motion.** Magnetic force supplies the centripetal force: qvB = mv²/r, so r = mv/(qB); period T = 2πm/(qB), independent of speed.
- Proton example: r = (1.67×10⁻²⁷)(1.0×10⁶)/((1.60×10⁻¹⁹)(0.50)) = 0.021 m = 2.1 cm.
- Mass spectrometer: ions of equal speed and charge curve with r ∝ m; heavier ions land farther out.
- Velocity selector: with crossed E and B, particles with v = E/B go straight (qE = qvB), independent of charge and mass.
- Helical motion if v has a component parallel to B (parallel component unchanged, perpendicular component circles).
- Combined: F = q(E + v × B).

**Force on a current-carrying wire.** F = ILB sinθ, direction by the same right-hand rule with the fingers along the current (conventional). A 2.0 A current in a 0.50 m wire perpendicular to 0.40 T: F = 2.0 × 0.50 × 0.40 = 0.40 N.

**Fields produced by currents.**
- Long straight wire: B = μ₀I/(2πr), μ₀ = 4π×10⁻⁷ T·m/A. For I = 10 A at r = 2.0 cm: B = (2×10⁻⁷)(10)/0.020 = 1.0×10⁻⁴ T. Direction: thumb along the current, fingers curl in the field direction (circles around the wire).
- Parallel wires with currents in the same direction attract; opposite directions repel.
- Solenoid: B = μ₀nI inside (n = turns per length), nearly uniform; a loop of radius R at its center: B = μ₀I/(2R).
- Bar magnet: field lines leave the north pole and enter the south pole outside the magnet (they form closed loops, continuing inside from S to N). Magnetic monopoles have never been observed: cutting a magnet gives two smaller dipoles.

**Induction (brief).** Changing magnetic flux induces an EMF: ε = −dΦ/dt (Faraday); the minus sign is Lenz's law (induced current opposes the change). Motional EMF: ε = BLv. This underlies generators, transformers, and MRI signal detection.

**Materials.** Ferromagnets (Fe, Co, Ni) form domains and stay magnetized; paramagnets are weakly attracted; diamagnets (water, most biological tissue) are weakly repelled. Biological and MRI contexts: MRI uses a strong static B (about 1.5-3 T) and radio-frequency pulses; proton precession frequency is proportional to B (about 42.6 MHz per tesla).

## How passages test it
- A particle beam entering a region of B, with a diagram of the deflection: determine the sign of the charge, or compare radii for different masses or speeds.
- A mass spectrometer or cyclotron-like setup asking how r changes if B doubles (halves) or v doubles (doubles).
- A wire in a field with a balance or spring measuring force; asks which way the force points or how F depends on angle.
- Two parallel current-carrying wires; asks attraction vs repulsion.
- A conducting loop moved into or out of a field (Lenz's law direction of induced current).

## Traps and misconceptions
- "Magnetic force speeds the particle up." It does no work; speed stays constant.
- Right-hand rule on a negative charge (electron): the force is reversed. Electron flow is opposite to conventional current.
- "The force is along B (like electric force along E)." It is perpendicular to both v and B.
- Using sinθ with θ measured from the wrong axis; maximum is when v is perpendicular to B.
- "Stationary charges feel a magnetic force." No.
- Confusing the field around a wire with the field inside a solenoid or loop.
- Forgetting that the cyclotron period does not depend on speed or radius.

## Memory hook
"Magnets are bouncers, not boosters": they steer you sideways but never speed you up. Right-hand rule: Fingers = velocity, Bend toward field, thumb = force (flip it for negative charges).

## Retrieval check
> [!question]- Retrieval check
> 1. An electron and a proton enter the same B field with the same speed. Which has the smaller radius and why? **A:** The electron: r = mv/(qB) and its mass is about 1/1836 of the proton's.
> 2. How much work does the magnetic force do on a charged particle in uniform circular motion? **A:** Zero; force is perpendicular to displacement.
> 3. B = 0.20 T, a charge of 3.0 μC moves at 4.0×10³ m/s at 30° to B. Force? **A:** F = (3.0×10⁻⁶)(4.0×10³)(0.20)(0.5) = 1.2×10⁻³ N.

## Connections
[[Electrostatics]] · [[Electromagnetic Radiation]] · [[DC Circuits and Ohm's Law]] · [[Newton's Laws and Forces]] · [[Spectroscopy (IR, UV-Vis, NMR)]] (NMR and MRI rely on nuclear spin in B fields)
