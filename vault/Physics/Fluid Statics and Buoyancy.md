---
id: c-fluid-statics-and-buoyancy
concept: fluid-statics-and-buoyancy
title: Fluid Statics and Buoyancy
subject: physics
topic: 4B
aamc: [4B]
knowledge_type: concept
difficulty: 3
verification: drafted
provenance: tutor-generated
sources: ["OpenStax, University Physics Volume 1, https://openstax.org/details/books/university-physics-volume-1 (reference text; page could not be opened this session, web access blocked, content written from standard textbook physics and cross-checked by hand calculation)", "AAMC, MCAT Content Outline (Foundational Concept 4), https://students-residents.aamc.org/media/9391/download (not opened this session)"]
related: ["[[Fluid Dynamics and Continuity]]", "[[Gas Laws and Partial Pressure]]", "[[Circulatory System]]", "[[Newton's Laws and Forces]]"]
last_reviewed: 2026-12-01
---
# Fluid Statics and Buoyancy

## ELI5
The deeper you dive, the more water is stacked on top of you, so the harder it squeezes. A fluid also pushes up on anything dunked in it, as much as the weight of the fluid that got shoved out of the way. That is why a steel ship floats but a steel ball sinks.

## What is actually happening
In a fluid at rest, pressure acts equally in all directions at a point and increases with depth because each layer supports the weight of the fluid above. An object immersed displaces fluid; the pressure difference between its bottom (deeper, higher P) and top (shallower, lower P) produces a net upward buoyant force equal to the weight of the displaced fluid (Archimedes).

## MCAT-level detail
**Pressure.** P = F/A; SI unit pascal, Pa = N/m². Conversions: 1 atm = 101.3 kPa = 760 mmHg = 760 torr = 1.013 bar; 1 mmHg = 133.3 Pa.
- Hydrostatic: P = P₀ + ρgh (absolute pressure). Gauge pressure = P − P_atm = ρgh.
- Only vertical depth h matters, not container shape or amount of fluid.
- Water: ρ = 1000 kg/m³, so every 10 m adds about 98 kPa, i.e. about 1 atm. At 30 m depth the absolute pressure is about 4 atm.
- Blood pressure readings (e.g., 120/80 mmHg) are gauge pressures. A 1.0 m rise in an IV bag over the patient: ΔP = ρgh = (1060)(9.8)(1.0) = 1.04×10⁴ Pa = 78 mmHg (ρ ≈ 1060 kg/m³ for blood; plasma-like IV fluid ≈ 1000 gives 74 mmHg).
- Standing: blood pressure at the feet exceeds that at the heart by ρgh; for 1.3 m, ΔP ≈ 13.5 kPa ≈ 101 mmHg. This is why veins have valves and why fainting occurs on standing quickly.

**Pascal's principle.** A pressure change applied to an enclosed incompressible fluid is transmitted undiminished everywhere. Hydraulic lift: P₁ = P₂, so F₂ = F₁(A₂/A₁). With A₁ = 0.01 m² and A₂ = 0.50 m², a 200 N force lifts 10,000 N. Work is conserved: d₁A₁ = d₂A₂ (input piston moves 50 times farther).

**Archimedes.** F_B = ρ_fluid V_displaced g.
- Fully submerged: V_displaced = V_object. Floating: F_B = W, so fraction submerged = ρ_object/ρ_fluid. Ice (917 kg/m³) in fresh water floats with 91.7% submerged; in seawater (≈1025) about 89%.
- Apparent weight W_app = W − F_B. Worked: an object weighs 10.0 N in air and 6.0 N when fully submerged in water. F_B = 4.0 N. V = F_B/(ρg) = 4.0/(1000×9.8) = 4.08×10⁻⁴ m³. Density = m/V = (10.0/9.8)/4.08×10⁻⁴ = 2500 kg/m³. Shortcut: specific gravity = W_air/(W_air − W_app) = 10/4 = 2.5. ✓
- Net force on a fully submerged object: sinks if ρ_object > ρ_fluid; rises if less; hovers if equal. Its acceleration = g(1 − ρ_f/ρ_o) magnitude, directed down if denser.
- Specific gravity = ρ/ρ_water (dimensionless).
- If a floating object is moved to a denser fluid, F_B stays equal to the weight but V_displaced decreases (it floats higher). A boat in saltwater rides higher than in fresh.

**Surface tension (brief).** Energy cost of surface area; alveoli use surfactant to reduce it, preventing collapse (Laplace: P = 2γ/r for a bubble with one surface, so smaller alveoli would have higher pressure without surfactant).

## How passages test it
- A balance measuring apparent weight in air then in a liquid to find an unknown liquid's or solid's density.
- Hydrometer and urine specific gravity.
- Manometer, barometer, or open-tube manometer (gauge pressure = difference in column heights); a mercury barometer reading of 760 mm and what happens if the tube is tilted (height stays the same, vertical).
- Hydraulic system or syringe (area ratio, force advantage, distance trade-off).
- A diver ascending: pressure drops, gas volume expands (links to Boyle's law in gas laws), and risk of embolism.

## Traps and misconceptions
- "Pressure depends on the container's volume or width." Only on depth, density, and surface pressure.
- Forgetting P₀ (atmosphere) when the question asks for absolute pressure.
- "Buoyant force depends on the object's weight or depth." It depends on displaced volume and fluid density. A fully submerged object feels the same F_B at any depth for an incompressible fluid.
- "A floating object displaces its own volume." It displaces its own WEIGHT of fluid.
- "Hydraulic lifts multiply energy." They multiply force and reduce distance.
- Mixing units: ρgh gives Pa, not mmHg.
- Believing ice melting in a full glass overflows it (floating ice displaces its melt-water mass exactly; the level stays the same, but melting land ice does raise sea level).

## Memory hook
"Deep = Dense overhead": ρgh is the weight of the column above you per unit area. The submerged object is a tug-of-war between its weight and the weight of the water it kicked out.

## Retrieval check
> [!question]- Retrieval check
> 1. What is the gauge pressure at 5.0 m depth in fresh water (g = 9.8)? **A:** ρgh = 1000 × 9.8 × 5.0 = 49 kPa; absolute is about 150 kPa.
> 2. A block with density 600 kg/m³ floats in water. Fraction submerged? **A:** 0.60.
> 3. A 5 cm² piston is pushed with 20 N; the output piston has area 100 cm². Output force? **A:** F = 20 × 100/5 = 400 N.

## Connections
[[Fluid Dynamics and Continuity]] · [[Gas Laws and Partial Pressure]] · [[Circulatory System]] · [[Respiratory System]] · [[Newton's Laws and Forces]]
