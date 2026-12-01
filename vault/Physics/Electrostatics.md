---
id: c-electrostatics
concept: electrostatics
title: Electrostatics
subject: physics
topic: 4C
aamc: [4C]
knowledge_type: concept
difficulty: 3
verification: drafted
provenance: tutor-generated
sources: ["OpenStax, University Physics Volume 1, https://openstax.org/details/books/university-physics-volume-1 (reference text; page could not be opened this session, web access blocked, content written from standard textbook physics and cross-checked by hand calculation)", "AAMC, MCAT Content Outline (Foundational Concept 4), https://students-residents.aamc.org/media/9391/download (not opened this session)"]
related: ["[[Capacitors]]", "[[DC Circuits and Ohm's Law]]", "[[Magnetism]]", "[[Work, Energy, and Power]]"]
last_reviewed: 2026-12-01
---
# Electrostatics

## ELI5
Like charges push apart and opposite charges pull together. A charge changes the space around it, creating an electric field, and another charge placed there feels a push or pull. Voltage is like height on a hill: positive charges roll "downhill" from high to low voltage.

## What is actually happening
Charge is conserved and quantized (e = 1.60×10⁻¹⁹ C). A source charge sets up an electric field E (a force per unit positive test charge), and a scalar potential V (energy per unit positive charge). Charges respond to the field with F = qE and to the potential with energy U = qV.

## MCAT-level detail
**Coulomb's law.** F = k|q₁q₂|/r², k = 8.99×10⁹ N·m²/C² (= 1/4πε₀, ε₀ = 8.85×10⁻¹² C²/N·m²). Along the line joining the charges; attractive for opposite signs.
- Worked: +2.0 μC and −3.0 μC, 0.30 m apart. F = 8.99×10⁹ × (2.0×10⁻⁶)(3.0×10⁻⁶)/(0.30)² = 8.99×10⁹ × 6.0×10⁻¹²/0.090 = 0.60 N, attractive. Doubling r gives F/4.

**Electric field.** E = F/q (N/C = V/m). Point charge: E = kQ/r², points away from +Q and toward −Q. Field lines start on + and end on −, never cross, and are denser where the field is stronger.
- 5.0 nC at r = 0.50 m: E = 8.99×10⁹ × 5.0×10⁻⁹/0.25 = 180 N/C.
- Fields add as vectors (superposition). Inside a conductor in equilibrium E = 0; excess charge lies on the surface.
- Uniform field between parallel plates: E = V/d. A 70 mV potential across a 7 nm membrane gives E = 10⁷ V/m.
- Force on charge: F = qE (direction along E for +q, opposite for −q).

**Electric potential and potential energy.**
- Point charge: V = kQ/r (scalar, sign included). Potential energy of two charges: U = kq₁q₂/r (positive for like charges: repelling charges brought together store energy).
- Work/energy: ΔU = qΔV; W_by field = −qΔV. A positive charge moves spontaneously from high V to low V; a negative charge moves toward high V.
- V from 5.0 nC at 0.50 m: 8.99×10⁹ × 5.0×10⁻⁹/0.50 = 90 V.
- Electron accelerated through 100 V gains KE = eΔV = 100 eV = 1.60×10⁻¹⁷ J; v = √(2KE/m) = √(2 × 1.60×10⁻¹⁷/9.11×10⁻³¹) = 5.9×10⁶ m/s.
- Relation: E = −dV/dx; field points toward decreasing potential; equipotential lines are perpendicular to field lines; no work is done moving a charge along an equipotential.
- Potential of several charges: algebraic sum (scalar). Field: vector sum.

**Dipoles.** Two equal and opposite charges separated by d: dipole moment p = qd (physics convention: points from the negative to the positive charge; chemists often draw the dipole arrow toward the negative end, so read the passage's convention). In a uniform field a dipole feels torque τ = pE sinθ but no net force; it aligns with the field. Water, peptide bonds, and the membrane potential are biological dipole contexts.

**Symmetry checks.** For a pair of equal +q charges, the midpoint has E = 0 but V ≠ 0; for +q and −q (dipole), the perpendicular bisector has V = 0 but E ≠ 0.

**Units.** C, N/C = V/m, V = J/C, eV = 1.60×10⁻¹⁹ J.

## How passages test it
- Two or three point charges on a line; asks the net force or the point where E = 0 (for like charges it lies between them, closer to the smaller charge; for opposite charges it lies outside, on the side of the smaller charge).
- A charged particle in a uniform field (parallel plates, a gel electrophoresis or mass spectrometer setup): treat like a projectile with a = qE/m.
- Equipotential map; asks the direction of the field or relative work to move a charge between points.
- Ion channels, membrane potential, Nernst-like intuition: the electric force on an ion across the membrane versus its concentration gradient.
- Charged protein or DNA migration in an electrophoresis field (force qE, drag opposes).

## Traps and misconceptions
- "Potential and field are the same thing." V is a scalar; E is a vector. E can be zero where V isn't, and vice versa.
- Dropping the sign in V = kQ/r; negative charges give negative potential.
- "Positive charges move toward high potential." They move toward low potential; negative charges the opposite.
- Using r instead of r² for E and F, or r² instead of r for V and U.
- "Field lines show the path a charge takes." Only the force direction at each point; the path depends on initial velocity.
- Forgetting that the force on a negative charge is opposite to E.
- Confusing eV (a unit of energy) with volt (a unit of potential).

## Memory hook
"Opposites attract; fields are slopes, potential is altitude." E points downhill from + to −. A + charge is a ball rolling down; a − charge is a helium balloon rising uphill.

## Retrieval check
> [!question]- Retrieval check
> 1. Distance between two charges doubles. What happens to the force? **A:** It drops to one quarter.
> 2. What is the potential energy change when a +1 μC charge moves from 100 V to 40 V? **A:** ΔU = qΔV = (1×10⁻⁶)(−60) = −6×10⁻⁵ J (it loses energy and gains KE).
> 3. In a uniform field of 200 N/C, what force acts on an electron? **A:** F = (1.6×10⁻¹⁹)(200) = 3.2×10⁻¹⁷ N, opposite to E.

## Connections
[[Capacitors]] · [[DC Circuits and Ohm's Law]] · [[Magnetism]] · [[Electromagnetic Radiation]] · [[Work, Energy, and Power]] · [[Electrochemical Cells]] · [[Neuron Structure and Action Potential]]
