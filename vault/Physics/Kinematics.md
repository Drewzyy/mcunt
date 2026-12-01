---
id: c-kinematics
concept: kinematics
title: Kinematics
subject: physics
topic: 4A
aamc: [4A]
knowledge_type: concept
difficulty: 2
verification: drafted
provenance: tutor-generated
sources: ["OpenStax, University Physics Volume 1, https://openstax.org/details/books/university-physics-volume-1 (reference text; page could not be opened this session, web access blocked, content written from standard textbook physics and cross-checked by hand calculation)", "AAMC, MCAT Content Outline (Foundational Concept 4), https://students-residents.aamc.org/media/9391/download (not opened this session)"]
related: ["[[Newton's Laws and Forces]]", "[[Work, Energy, and Power]]", "[[Fluid Dynamics and Continuity]]"]
last_reviewed: 2026-12-01
---
# Kinematics

## ELI5
Kinematics is the bookkeeping of motion: where something is, how fast it is going, and how quickly its speed is changing. It does not ask why it moves, only how. Throw a ball and you can predict where it lands using nothing but its starting speed, its angle, and gravity.

## What is actually happening
Position (x), velocity (v = dx/dt) and acceleration (a = dv/dt) are linked by calculus. In constant acceleration the calculus collapses into four algebra equations. A projectile is just two independent one-dimensional problems stuck together: horizontal motion at constant velocity (no horizontal force once released, ignoring air) and vertical motion at constant acceleration g = 9.8 m/s² downward (MCAT often allows g = 10).

## MCAT-level detail
**Scalars vs vectors.** Distance and speed are scalars; displacement, velocity, acceleration are vectors. Average speed = total distance / time; average velocity = displacement / time. A round trip has zero average velocity.

**Constant-acceleration equations** (one axis at a time; a must be constant):
| Equation | Missing variable |
|---|---|
| v = v₀ + at | Δx |
| Δx = v₀t + ½at² | v |
| v² = v₀² + 2aΔx | t |
| Δx = ½(v + v₀)t | a |

**Graphs.** On x-t: slope = velocity. On v-t: slope = acceleration, area under curve = displacement. On a-t: area = change in velocity. A straight line on v-t means constant a; a parabola on x-t means constant a.

**Free fall.** From rest, dropped 20 m: t = √(2h/g) = √(40/9.8) = 2.02 s; v = gt = 19.8 m/s. Check by v² = 2gh = 392, v = 19.8 m/s. Units: m/s² × s = m/s.

**Projectile launched at 20 m/s, 30° above horizontal (level ground).**
- vₓ = 20 cos30° = 17.3 m/s (constant); v_y0 = 20 sin30° = 10 m/s.
- Time of flight: t = 2v_y0/g = 20/9.8 = 2.04 s.
- Max height: H = v_y0²/(2g) = 100/19.6 = 5.1 m.
- Range: R = vₓt = 17.3 × 2.04 = 35.3 m. Formula check: R = v²sin2θ/g = 400(0.866)/9.8 = 35.3 m.
- At the top v_y = 0 but vₓ = 17.3 m/s, so the speed is NOT zero; a is still 9.8 m/s² down.
- Range is maximal at 45° (on level ground); complementary angles (30° and 60°) give equal range.

**Sign convention.** Pick "up" as positive and be consistent: then a = −9.8 m/s² throughout the whole flight, going up and coming down.

**Relative motion.** Velocities add as vectors: boat 4 m/s across a river flowing 3 m/s gives resultant speed √(4²+3²) = 5 m/s (3-4-5 triangle, MCAT favorite). Time to cross depends only on the perpendicular component.

**Uniform circular motion.** Speed constant but velocity changes direction, so acceleration a_c = v²/r points to the center. Period T = 2πr/v.

## How passages test it
- A velocity-time graph of a sprinter, runner, or red blood cell in a flow chamber, asking for displacement (area) or acceleration (slope).
- A ball or water jet launched horizontally off a table or platform; the question asks which quantity is unchanged (horizontal velocity) or how landing time changes if the horizontal speed is doubled (it does not).
- Comparison questions: two objects released at the same height, one dropped and one launched horizontally, hit the ground at the same time.
- Terminal velocity passages that make you notice the constant-a equations stop applying once drag matters.

## Traps and misconceptions
- "At the peak, acceleration is zero." Wrong. Velocity's vertical component is zero momentarily; acceleration is still g.
- "Heavier objects fall faster." Without air resistance all fall with the same a. The MCAT will only break this via drag.
- "Negative acceleration means slowing down." Slowing down happens when a and v have opposite signs. A negative a with negative v speeds the object up.
- Using the constant-a equations over an interval where a changes (e.g., before and after a parachute opens).
- Mixing horizontal and vertical quantities in one equation (e.g., using total speed as v₀ in the vertical equation).
- Forgetting that average speed ≠ (v₀+v)/2 unless a is constant.

## Memory hook
"Two movies on one screen": the horizontal movie is a cruise-control car (no acceleration), the vertical movie is an elevator that always accelerates downward at 9.8. Play both together and you get the arc. The area under v-t is the odometer.

## Retrieval check
> [!question]- Retrieval check
> 1. A ball is thrown straight up at 14.7 m/s. How long until it returns to the thrower's hand (g = 9.8)? **A:** t = 2v₀/g = 29.4/9.8 = 3.0 s.
> 2. Two stones are released from the same height at the same time; one is dropped, the other thrown horizontally at 10 m/s. Which lands first? **A:** They land together; vertical motion is independent of horizontal motion.
> 3. What does the area under a velocity-time graph represent, and what does its slope represent? **A:** Area = displacement (signed); slope = acceleration.

## Connections
[[Newton's Laws and Forces]] · [[Work, Energy, and Power]] · [[Equilibrium and Torque]] · [[Fluid Dynamics and Continuity]] · [[Electrostatics]] (charge in uniform field is a projectile problem)
