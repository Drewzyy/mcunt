---
id: c-equilibrium-and-torque
concept: equilibrium-and-torque
title: Equilibrium and Torque
subject: physics
topic: 4A
aamc: [4A]
knowledge_type: concept
difficulty: 3
verification: drafted
provenance: tutor-generated
sources: ["OpenStax, University Physics Volume 1, https://openstax.org/details/books/university-physics-volume-1 (reference text; page could not be opened this session, web access blocked, content written from standard textbook physics and cross-checked by hand calculation)", "AAMC, MCAT Content Outline (Foundational Concept 4), https://students-residents.aamc.org/media/9391/download (not opened this session)"]
related: ["[[Newton's Laws and Forces]]", "[[Work, Energy, and Power]]", "[[Skeletal System]]", "[[Muscle System]]"]
last_reviewed: 2026-12-01
---
# Equilibrium and Torque

## ELI5
A seesaw balances when a heavy kid sits close to the middle and a light kid sits far out. Torque is "push times how far from the pivot." Something is in equilibrium when no push makes it move and no twist makes it spin.

## What is actually happening
A force can change an object's motion (translation) and its rotation. The rotational effect is torque: τ = rF sinθ, where r is the distance from the pivot to the point where the force acts and θ is the angle between r and F. Only the force component perpendicular to the lever arm twists. Static equilibrium needs two conditions: ΣF = 0 (no translation) and Στ = 0 about ANY chosen point (no rotation).

## MCAT-level detail
- τ = rF sinθ = r⊥F = rF⊥; unit N·m (same dimensions as the joule, but torque is not energy). Counterclockwise is conventionally positive.
- You may choose the pivot anywhere; choosing the point where an unknown force acts eliminates that force from the torque equation.
- Center of mass (and center of gravity in a uniform field): treat weight as acting there. Uniform beam: at its midpoint.
- Stability: stable if the center of gravity lies over the base of support; low center and wide base raise stability.

**Seesaw.** Child of 30 kg at 2.0 m left of pivot; child of 40 kg on the right at x: 30(2.0) = 40x gives x = 1.5 m. (g cancels.) Pivot force = (30 + 40)g = 686 N upward.

**Biceps lever (class 3).** Forearm horizontal, biceps tendon attaches 4 cm from the elbow, 3.0 kg ball held 35 cm from the elbow (ignore forearm weight). Στ about elbow: F(0.04) = (3.0)(9.8)(0.35) = 10.29 N·m. F = 257 N, about 9 times the load weight. The muscle sacrifices force to gain range and speed at the hand: mechanical advantage = 0.04/0.35 = 0.11. Check units: N·m / m = N. ✓

**Plank with hanging load.** Uniform 4 m, 20 kg beam hinged at the left wall, held horizontal by a vertical cable at the right end; a 10 kg load sits 3 m from the wall. Torque about hinge: T(4) = 20(9.8)(2) + 10(9.8)(3) = 392 + 294 = 686, so T = 171.5 N. Hinge force up = total weight − T = 294 − 171.5 = 122.5 N (g = 9.8; weights total 30 × 9.8 = 294 N).

**Lever classes.** Class 1 fulcrum in the middle (seesaw, neck); class 2 load in the middle (wheelbarrow, standing on tiptoe); class 3 effort in the middle (biceps, most limb muscles). Simple machines trade force for distance but conserve work (no free energy).

**Rotational Newton's second law (brief).** Στ = Iα, but the MCAT focuses on statics.

## How passages test it
- A human-body diagram (arm, jaw, spine, foot) with muscle force at a short lever arm and a load at a long one; asks for the muscle force, which is much larger than the load.
- A beam, ladder, or sign supported by cable and wall; asks for tension when the cable angle changes (use τ = rT sinθ; a steeper cable gives smaller T).
- What happens to the needed force if the load is moved closer to the pivot (it decreases linearly).
- Lifting posture: bending at the waist puts the load far from the spine, producing very large back-muscle forces.

## Traps and misconceptions
- "Equilibrium means at rest." Constant velocity and constant rotation also count as equilibrium; static equilibrium is the at-rest subset.
- Using the total force magnitude rather than its perpendicular component in τ = rF sinθ. Using the wrong angle (θ between r and F, not between F and the beam's horizontal necessarily).
- Forgetting the beam's own weight at its center.
- Thinking the ΣF = 0 equation alone suffices; many problems require Στ = 0 too.
- Assuming torques must be measured about the actual hinge. You can pick any point and the answer is the same.
- Confusing torque (N·m) with energy: a torque of 10 N·m does not mean 10 J of anything.

## Memory hook
"Long lever, light touch": a long wrench makes bolts easy. The biceps is the opposite: it holds the wrench by the short end, so it must pull like a strongman.

## Retrieval check
> [!question]- Retrieval check
> 1. A 50 kg child sits 1.2 m from the pivot of a seesaw. Where must a 30 kg child sit to balance? **A:** 50(1.2) = 30x gives x = 2.0 m on the other side.
> 2. A 20 N weight hangs 0.30 m from an elbow; the muscle acts perpendicular 0.05 m from the elbow. Muscle force? **A:** F(0.05) = 20(0.30), F = 120 N.
> 3. Why is a net force of zero not enough to guarantee equilibrium? **A:** Torques could still be unbalanced (a couple); the object would rotate.

## Connections
[[Newton's Laws and Forces]] · [[Work, Energy, and Power]] · [[Skeletal System]] · [[Muscle System]] · [[Fluid Statics and Buoyancy]]
