---
id: c-newtons-laws-and-forces
concept: newtons-laws-and-forces
title: Newton's Laws and Forces
subject: physics
topic: 4A
aamc: [4A]
knowledge_type: concept
difficulty: 3
verification: drafted
provenance: tutor-generated
sources: ["OpenStax, University Physics Volume 1, https://openstax.org/details/books/university-physics-volume-1 (reference text; page could not be opened this session, web access blocked, content written from standard textbook physics and cross-checked by hand calculation)", "AAMC, MCAT Content Outline (Foundational Concept 4), https://students-residents.aamc.org/media/9391/download (not opened this session)"]
related: ["[[Kinematics]]", "[[Equilibrium and Torque]]", "[[Work, Energy, and Power]]", "[[Fluid Statics and Buoyancy]]"]
last_reviewed: 2026-12-01
---
# Newton's Laws and Forces

## ELI5
Things keep doing what they are already doing unless something pushes or pulls on them. A bigger push makes a bigger change, and a heavier thing changes less for the same push. When you push on a wall, the wall pushes back equally.

## What is actually happening
Force is a vector interaction that changes an object's momentum. The net force (vector sum of all forces on one object) sets the acceleration: ΣF = ma. Drawing a free-body diagram for ONE object, listing every force on it, and choosing axes is the whole technique.

## MCAT-level detail
**Three laws.**
1. Inertia: if ΣF = 0, velocity is constant (including zero). Equilibrium does not mean at rest.
2. ΣF = ma, unit newton: 1 N = 1 kg·m/s².
3. Action-reaction: forces come in equal and opposite pairs acting on DIFFERENT objects, so they never cancel in one free-body diagram.

**Common forces.**
- Weight W = mg (about 9.8 N per kg). Mass is invariant; weight depends on g.
- Normal force N: perpendicular to the surface; adjusts to whatever is needed, N is not always mg.
- Tension T: along the rope; massless ideal rope has the same T everywhere.
- Friction: static f_s ≤ μ_s N (adjusts up to a maximum); kinetic f_k = μ_k N (constant); μ_s ≥ μ_k. Friction is parallel to the surface and opposes (impending) relative sliding. It is independent of contact area.
- Gravitation: F = Gm₁m₂/r², G = 6.67×10⁻¹¹ N·m²/kg²; g = GM/r² at a planet's surface.
- Centripetal force is a role, not a new force: F_c = mv²/r supplied by tension, gravity, friction, or normal force.
- Drag: grows with speed; terminal velocity when drag = weight (a = 0).

**Incline (angle θ above horizontal).** Axes along and perpendicular to the plane.
- Component along plane: mg sinθ; perpendicular: mg cosθ, so N = mg cosθ.
- Sliding block with friction: a = g(sinθ − μ_k cosθ).
- Worked: 5 kg block, θ = 30°, μ_k = 0.20. Along-plane weight = 5(9.8)(0.5) = 24.5 N. N = 5(9.8)(0.866) = 42.4 N; f_k = 0.20 × 42.4 = 8.49 N. Net = 24.5 − 8.49 = 16.0 N; a = 16.0/5 = 3.20 m/s². Check by formula: 9.8(0.5 − 0.2×0.866) = 9.8(0.3268) = 3.20 m/s². ✓
- Block is on the verge of slipping when tanθ = μ_s (mass cancels).

**Atwood machine** (m₁ = 2 kg, m₂ = 4 kg, ideal pulley): a = (m₂ − m₁)g/(m₁ + m₂) = 2(9.8)/6 = 3.27 m/s²; T = m₁(g + a) = 2(13.07) = 26.1 N. Check using m₂: T = m₂(g − a) = 4(6.53) = 26.1 N. ✓

**Apparent weight in an elevator.** N = m(g + a) with a positive upward: accelerating up feels heavier; accelerating down feels lighter; free fall N = 0.

**Momentum and impulse.** p = mv; impulse J = FΔt = Δp. A longer stopping time lowers the average force (airbags, bending knees on landing). Units N·s = kg·m/s.

**Equal action-reaction example.** A 70 kg person stepping off a 700 kg boat: both feel the same force magnitude; accelerations are inversely proportional to masses (10:1).

## How passages test it
- Friction on a ramp used in a rehabilitation or biomechanics setup, with a graph of force vs time at the point where a block starts to slide (peak = static, plateau = kinetic).
- Centrifuge passages: in a centrifuge particles move outward in the rotating frame because the tube wall supplies the inward force; sedimentation depends on mass/density and r ω².
- Terminal velocity of a cell or particle falling through a medium (Stokes drag), asking how velocity changes with radius.
- Tension in a traction setup or a pulley system, asking what happens to T if a mass is added.
- Which of two forces on different bodies are an action-reaction pair (the question hides the pair by describing the same body).

## Traps and misconceptions
- "The normal force always equals mg." Only on a flat surface with no other vertical forces. On an incline N = mg cosθ; in an accelerating elevator N = m(g + a).
- "Action-reaction forces cancel." They act on different objects.
- "Motion requires a net force." Constant velocity requires zero net force.
- "Friction depends on surface area / speed." In the MCAT model, only μ and N.
- "There is a centrifugal force pushing out." In an inertial frame there is only inward net force; the outward feeling is inertia.
- "Heavier objects slide down an incline faster." Mass cancels in a = g(sinθ − μ cosθ).
- Applying f = μN when the object is static and not about to slip; static friction equals whatever balances the other force, up to μ_sN.

## Memory hook
"Net force is the boss of acceleration: F-ma." And for ramps: **sin slides, cos pushes in**. Sine goes down the slope; cosine presses into the surface.

## Retrieval check
> [!question]- Retrieval check
> 1. A 10 kg box is pulled across a floor at constant velocity by a 30 N horizontal force. What is μ_k (g = 10)? **A:** Net force zero, so f_k = 30 N; N = 100 N; μ_k = 0.30.
> 2. In an elevator accelerating upward at 2 m/s², what does a 60 kg person's scale read (g = 10)? **A:** N = m(g + a) = 60(12) = 720 N.
> 3. Earth pulls on the Moon; what is the reaction force? **A:** The Moon pulls on Earth with equal magnitude and opposite direction.

## Connections
[[Kinematics]] · [[Equilibrium and Torque]] · [[Work, Energy, and Power]] · [[Fluid Statics and Buoyancy]] · [[Electrostatics]] (Coulomb's law has the same inverse-square form) · [[Magnetism]]
