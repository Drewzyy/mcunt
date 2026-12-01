---
id: c-work-energy-and-power
concept: work-energy-and-power
title: Work, Energy, and Power
subject: physics
topic: 4A
aamc: [4A]
knowledge_type: concept
difficulty: 3
verification: drafted
provenance: tutor-generated
sources: ["OpenStax, University Physics Volume 1, https://openstax.org/details/books/university-physics-volume-1 (reference text; page could not be opened this session, web access blocked, content written from standard textbook physics and cross-checked by hand calculation)", "AAMC, MCAT Content Outline (Foundational Concept 4), https://students-residents.aamc.org/media/9391/download (not opened this session)"]
related: ["[[Newton's Laws and Forces]]", "[[Kinematics]]", "[[Fluid Dynamics and Continuity]]", "[[Capacitors]]"]
last_reviewed: 2026-12-01
---
# Work, Energy, and Power

## ELI5
Work is what you do when you push something and it moves in the direction you push. Energy is the stored ability to do work, like a ball held high or a stretched spring. Power is how fast you do the work: carrying a box up the stairs by running takes the same work as walking but much more power.

## What is actually happening
A force transfers energy to an object when the object is displaced along the force. The work-energy theorem says the net work on an object equals its change in kinetic energy. When only conservative forces (gravity, spring, electrostatic) act, total mechanical energy KE + PE is constant. Non-conservative forces (friction, drag, a muscle) change the mechanical energy and usually produce heat.

## MCAT-level detail
**Definitions and units.**
| Quantity | Formula | Unit |
|---|---|---|
| Work | W = Fd cosθ | joule, J = N·m = kg·m²/s² |
| Kinetic energy | KE = ½mv² | J |
| Gravitational PE | U = mgh (near Earth) | J |
| Spring PE | U = ½kx² | J |
| Power | P = W/t = Fv cosθ | watt, W = J/s |
| Efficiency | e = W_out / E_in | dimensionless |
Other: 1 kWh = 3.6×10⁶ J; 1 hp ≈ 746 W; 1 kcal = 4184 J; 1 eV = 1.6×10⁻¹⁹ J.

**Sign of work.** θ = 0°: W positive; θ = 90°: W = 0 (centripetal force and normal force on a level surface do no work, magnetic force does no work); θ = 180°: W negative (friction, lowering a weight against gravity's pull by hand).

**Work-energy theorem.** W_net = ΔKE = ½mv² − ½mv₀².
- Worked: 1.0 kg block slides at 4.0 m/s on a surface with μ_k = 0.40. Friction does W = −μmgd. Set −μmgd = 0 − ½mv₀², d = v₀²/(2μg) = 16/(2×0.40×9.8) = 2.04 m. Mass cancels.

**Conservation of mechanical energy.** 2.0 kg dropped from 5.0 m: mgh = ½mv², v = √(2gh) = √(98) = 9.9 m/s. Units: √(m/s² × m) = m/s. ✓ Pendulum, roller coaster (frictionless), and projectile speed at a given height all use this.

**Work against friction on an incline.** Pushing a 10 kg crate 3 m up a 30° frictionless ramp requires W = mgh = 10(9.8)(3 sin30°) = 147 J. Force required along the ramp: 49 N (versus 98 N lifting vertically): the ramp trades force for distance. Work is the same; there is no work saved.

**Power.** Lifting a 70 kg person 3.0 m in 5.0 s: W = 70(9.8)(3.0) = 2058 J; P = 2058/5.0 = 412 W. For a vehicle or swimmer, P = Fv: a constant 20 N drag force at 2.0 m/s requires 40 W.

**Energy in the body.** Metabolic efficiency of muscle is about 20-25%; the rest becomes heat. Basal metabolic rate is on the order of 80 W.

**Conservative vs non-conservative.** Work done by a conservative force depends only on endpoints; around a closed path it is zero. W_conservative = −ΔU.

**Total energy with friction.** KE_i + U_i + W_nc = KE_f + U_f, where W_nc (friction) is negative.

## How passages test it
- A cart or ball released from different heights on a track; the question compares speeds at the bottom (v ∝ √h) or the stopping distance on a rough patch (d ∝ v², so doubling the speed quadruples the braking distance).
- Graph of force vs displacement: area under the curve is work (for a spring, the triangle ½kx²).
- Power output of a patient on an ergometer or a heart: P = pressure × flow rate (Pa × m³/s = W), linking to fluids.
- Calorimetry passages that convert mechanical work into temperature change.
- Ramp/pulley "machine" questions asking whether the work required decreases (it does not; the force does).

## Traps and misconceptions
- "Using a ramp reduces the work." It reduces the force and increases the distance; work (ignoring friction) is identical.
- "Doubling speed doubles KE." KE ∝ v²: it quadruples.
- "A force that does no work cannot change anything." A centripetal force changes direction, not speed.
- Using weight (N) where mass is needed in ½mv².
- Confusing power and energy: kilowatt-hour is an energy unit.
- Forgetting that friction work is negative and heats the surroundings; mechanical energy "lost" is not destroyed.
- Treating W = Fd as valid when F is not parallel to d; you need cosθ.

## Memory hook
"KE grows like the square of speed; speeding tickets are about KE." And: W-E-P = work done, Energy changed, Power per second. A ramp is a longer staircase: same height climbed, same energy, gentler push.

## Retrieval check
> [!question]- Retrieval check
> 1. A 0.50 kg ball is thrown upward at 12 m/s. Maximum height (g = 9.8, no drag)? **A:** h = v²/2g = 144/19.6 = 7.3 m.
> 2. A car doubles its speed. By what factor does its stopping distance change at constant braking force? **A:** KE quadruples, so stopping distance quadruples.
> 3. A machine delivers 600 J of work in 3.0 s. Power in watts, and in kilowatt-hours for one hour at that rate? **A:** 200 W; 0.2 kWh.

## Connections
[[Newton's Laws and Forces]] · [[Kinematics]] · [[Equilibrium and Torque]] · [[Fluid Dynamics and Continuity]] (Bernoulli is energy conservation) · [[Capacitors]] (stored electrical energy) · [[Electrostatics]] · [[Muscle System]]
