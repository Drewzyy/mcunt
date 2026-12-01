---
id: c-fluid-dynamics-and-continuity
concept: fluid-dynamics-and-continuity
title: Fluid Dynamics and Continuity
subject: physics
topic: 4B
aamc: [4B]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["https://openstax.org/books/university-physics-volume-1/pages/14-5-fluid-dynamics", "https://openstax.org/books/university-physics-volume-1/pages/14-6-bernoullis-equation", "https://openstax.org/books/university-physics-volume-1/pages/14-7-viscosity-and-turbulence"]
related: ["[[Fluid Statics and Buoyancy]]", "[[Circulatory System]]", "[[DC Circuits and Ohm's Law]]", "[[Work, Energy, and Power]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Numbers recomputed and correct; capillary area ~1000x aorta, blood viscosity, and aneurysm-Bernoulli reasoning not checked on an opened page."
---
# Fluid Dynamics and Continuity

## ELI5
When a river squeezes through a narrow gorge it speeds up, and the same amount of water still gets through. Thin pipes are hard to push fluid through, and a pipe half as wide is *sixteen* times harder. Blood vessels follow these rules.

## What is actually happening
Moving fluid obeys conservation of mass (continuity) and conservation of energy (Bernoulli) in the ideal model (incompressible, nonviscous, steady, laminar). Real fluids are viscous, so a pressure difference is needed to keep them flowing; Poiseuille's law describes laminar viscous flow in a tube.

## MCAT-level detail
**Flow rate and continuity.**
- Volume flow rate Q = Av (m³/s). For an incompressible fluid A₁v₁ = A₂v₂. Narrower section means faster flow.
- Worked: pipe narrows from 4.0 cm² to 1.0 cm², v₁ = 2.0 m/s; v₂ = 2.0 × 4.0/1.0 = 8.0 m/s.
- Blood: cardiac output about 5 L/min = 5×10⁻³/60 = 8.3×10⁻⁵ m³/s. For an aorta of radius 1.25 cm (A = 4.9×10⁻⁴ m²), mean v = 0.17 m/s. The total cross-sectional area of all capillaries is roughly a thousand times the aorta's, so capillary velocity is on the order of a millimeter per second, giving time for exchange. Branching vessels: total A rises while individual radius falls; velocity follows total A, not single-vessel A.

**Bernoulli.** P + ½ρv² + ρgh = constant along a streamline.
- Horizontal pipe from the example: ΔP = ½ρ(v₂² − v₁²) = 500(64 − 4) = 3.0×10⁴ Pa lower pressure in the narrow part (water, ρ = 1000). Fast flow means low static pressure.
- Torricelli: speed out of a hole at depth h below an open surface v = √(2gh). At h = 1.25 m, v = 4.95 m/s.
- Venturi meter, atomizer, airplane wing lift, shower curtain: speed up means pressure down.
- Each term has units of pressure (Pa); ρgh and ½ρv² are "pressure equivalents."

**Viscosity and Poiseuille.** Q = πr⁴ΔP/(8ηL), i.e. ΔP = QR with R = 8ηL/(πr⁴). Units of η: Pa·s (blood about 3-4×10⁻³ Pa·s, water 1×10⁻³ at 20°C).
- Fourth-power dependence: halving the radius multiplies resistance by 16 (flow falls to 1/16 at fixed ΔP). A 10% reduction in radius raises resistance by about 52% (1/0.9⁴ = 1.52).
- Resistance rises with length and viscosity (higher hematocrit raises η).
- Resistance behaves like electrical resistance: series add (R = R₁ + R₂), parallel add reciprocals. Q = ΔP/R is "Ohm's law" with P as voltage and Q as current.
- Mean arterial pressure MAP ≈ CO × TPR. Most pressure drop occurs across arterioles because their radius is controlled (vasoconstriction/vasodilation).
- Assumptions: laminar, Newtonian, rigid tube, steady flow. Velocity profile is parabolic: maximum at center, zero at the wall.

**Laminar vs turbulent.** Reynolds number Re = ρvD/η. Below about 2000 flow is laminar; above about 3000 turbulent. Turbulence is audible (Korotkoff sounds, murmurs, bruits) and needs a larger pressure drop.

**Clinical applications.**
- Stenosis: flow velocity rises at the narrowing and static pressure drops locally; may promote turbulence or even collapse of a compliant vessel wall.
- Aneurysm: wider lumen means slower flow, higher pressure (Bernoulli), and greater wall stress (Laplace: T ∝ Pr), so it enlarges further, a positive feedback.
- Blood is non-Newtonian (shear-thinning) in reality; the MCAT treats it as Newtonian unless told otherwise.

## How passages test it
- Table of vessel types (aorta, arteries, arterioles, capillaries, veins) with radius and number; asks which has highest velocity (aorta/large arteries) or highest total cross-sectional area (capillaries).
- Experiment varying tube radius, length, or fluid and plotting flow rate; the key insight is r⁴ vs r² confusion.
- A stenosis or catheter passage: asks about pressure drop, velocity, or Reynolds number.
- Device passages (syringe pumps, IV drips, Venturi masks) using Bernoulli and continuity together.

## Traps and misconceptions
- "Narrower vessel means higher velocity" applied to branching networks. Velocity depends on the SUM of areas of parallel vessels; capillaries are individually narrow but collectively wide, so slow.
- "Narrow vessel = higher pressure." In Bernoulli (horizontal, ideal) it is LOWER static pressure; in Poiseuille, the pressure DROP along a narrow vessel is higher.
- Using r² instead of r⁴ for resistance, or mixing diameter and radius (D⁴ also works; just stay consistent).
- Applying Bernoulli across a significant viscous loss; it neglects friction.
- Forgetting the ρgh term when heights differ (e.g., IV bag, standing person).
- Thinking higher flow velocity always implies higher flow rate; Q = Av needs both.

## Memory hook
"Squeeze the hose: speed up, pressure down." And Poiseuille is Ohm's law with a fourth-power penalty: halve the radius and you've made the road sixteen times worse.

## Retrieval check
> [!question]- Retrieval check
> 1. A vessel's radius is reduced to one third by a plaque. Resistance changes by what factor (same length, viscosity)? **A:** × 3⁴ = 81.
> 2. Blood moves at 0.30 m/s in an artery of area 1.0 cm². The artery widens to 3.0 cm². New velocity? **A:** 0.10 m/s.
> 3. Which single change raises flow in a tube more at fixed ΔP: doubling radius or halving length? **A:** Doubling radius (×16) vs halving length (×2).

## Connections
[[Fluid Statics and Buoyancy]] · [[Circulatory System]] · [[DC Circuits and Ohm's Law]] · [[Work, Energy, and Power]] · [[Gas Laws and Partial Pressure]] · [[Respiratory System]]
