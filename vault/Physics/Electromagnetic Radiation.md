---
id: c-electromagnetic-radiation
concept: electromagnetic-radiation
title: Electromagnetic Radiation
subject: physics
topic: 4D
aamc: [4D]
knowledge_type: concept
difficulty: 3
verification: verified
provenance: tutor-generated
sources: ["https://openstax.org/books/university-physics-volume-2/pages/16-1-maxwells-equations-and-electromagnetic-waves", "https://openstax.org/books/university-physics-volume-2/pages/16-2-plane-electromagnetic-waves", "https://openstax.org/books/university-physics-volume-2/pages/16-5-the-electromagnetic-spectrum"]
related: ["[[Sound and the Doppler Effect]]", "[[Geometric Optics - Mirrors and Lenses]]", "[[Spectroscopy (IR, UV-Vis, NMR)]]", "[[Magnetism]]", "[[Atomic Structure and Quantum Numbers]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Recomputed photon energy, critical angle, fringe spacing, wavelength in glass; no errors."
---
# Electromagnetic Radiation

## ELI5
Light is a ripple of electric and magnetic fields that needs no air to travel. Radio waves, visible light, and X-rays are all the same kind of thing, differing only in how fast they wiggle. The faster the wiggle, the more energy each packet of light carries.

## What is actually happening
Oscillating electric and magnetic fields sustain each other as a transverse wave that travels at c = 3.00×10⁸ m/s in vacuum. The two fields are perpendicular to each other and to the direction of travel. Light also behaves as photons, packets of energy E = hf. The wave picture explains interference, diffraction, and polarization; the photon picture explains absorption, emission, and the photoelectric effect.

## MCAT-level detail
**Core relations.**
- c = fλ (in vacuum); frequency f in Hz, wavelength λ in m.
- E = hf = hc/λ, h = 6.63×10⁻³⁴ J·s. Convenient: hc = 1240 eV·nm (1 eV = 1.60×10⁻¹⁹ J).
- Worked: λ = 500 nm. f = (3.00×10⁸)/(500×10⁻⁹) = 6.0×10¹⁴ Hz. E = 1240/500 = 2.48 eV = 3.97×10⁻¹⁹ J.
- Visible: about 400 nm (violet, about 3.1 eV) to 700 nm (red, about 1.8 eV).
- Higher f means shorter λ and higher E. Frequency is set by the source and stays constant in any medium.

**Spectrum (low to high frequency).** Radio, microwave, infrared, visible (ROYGBV, red lowest f), ultraviolet, X-ray, gamma ray.
| Region | Rough wavelength | What it does |
|---|---|---|
| Radio | > 1 mm to km | NMR/MRI RF pulses, communication |
| Microwave | 1 mm - 1 m | rotates polar molecules (heating water) |
| Infrared | 700 nm - 1 mm | excites bond vibrations (IR spectroscopy), felt as heat |
| Visible | 400-700 nm | excites electrons; vision; retinal isomerization |
| UV | 10-400 nm | electronic transitions, DNA damage (thymine dimers), sunburn |
| X-ray | 0.01-10 nm | inner-shell ionization, imaging |
| Gamma | < 0.01 nm | nuclear origin, highly penetrating |
Ionizing radiation (high UV, X-ray, gamma) has enough photon energy to strip electrons from atoms; intensity alone does not make low-energy photons ionizing.

**Light in matter.** Refractive index n = c/v (n ≥ 1; water 1.33, glass about 1.5). In a medium v = c/n, λ = λ₀/n, f unchanged.
- Snell's law: n₁sinθ₁ = n₂sinθ₂ (angles from the normal). Going into a higher n, light bends toward the normal.
- Total internal reflection only from higher n to lower n beyond θc = sin⁻¹(n₂/n₁). Water to air: sinθc = 1/1.33 = 0.752, θc = 48.8°. This is how fiber optics and endoscopes work.
- Dispersion: n depends on wavelength, so prisms separate colors (violet bends most).

**Wave phenomena.**
- Double slit: bright fringes at d sinθ = mλ; on a screen at distance L, fringe spacing y = λL/d. Worked: λ = 600 nm, d = 0.10 mm, L = 2.0 m: y = (6.0×10⁻⁷)(2.0)/(1.0×10⁻⁴) = 1.2×10⁻² m = 1.2 cm.
- Single slit: dark fringes at a sinθ = mλ (m = ±1, ±2 ...). Diffraction is significant when the opening is comparable to λ.
- Thin-film interference: a reflection off a higher-n medium inverts phase by half a wavelength.
- Polarization: only transverse waves can be polarized; polarizers pass one orientation (Malus: I = I₀cos²θ).
- Photoelectric effect: KE_max = hf − φ; below the threshold frequency there is no emission regardless of intensity; intensity changes the number of electrons, not their energy.
- Doppler for light: red shift for receding sources, blue shift for approaching.
- Intensity of an EM wave is proportional to E-field amplitude squared.

## How passages test it
- A table of wavelengths for different sources; asks which has the highest photon energy or which is ionizing.
- A diffraction/interference pattern experiment where the slit width or separation or wavelength is varied.
- A photoelectric or photochemical experiment (e.g., UV-induced DNA damage) comparing photon energy against a threshold.
- Light entering water or a lens: which quantity stays unchanged (f), which changes (λ, v).
- Linking absorbed wavelength to molecular process: IR to vibrations, UV-Vis to electronic transitions, radio to nuclear spin flips.

## Traps and misconceptions
- "Light slows down so its frequency decreases." Frequency is fixed; wavelength shortens.
- "Brighter light has more energetic photons." Brightness = number of photons; photon energy depends on f only.
- "Higher wavelength means higher energy." It is the opposite: E ∝ 1/λ.
- Mixing eV with J, or nm with m, in E = hc/λ.
- Believing EM waves require a medium.
- Confusing ionizing with merely hot: infrared heats but does not ionize.
- Total internal reflection from low n to high n; it cannot happen.

## Memory hook
Roy G. Biv runs from low-energy red to high-energy violet. Whole spectrum, low to high energy: "Raging Martians Invaded Venus Using X-ray Guns."

## Retrieval check
> [!question]- Retrieval check
> 1. Photon energy of 250 nm UV in eV? **A:** 1240/250 = 4.96 eV.
> 2. Red light (700 nm in air) enters glass n = 1.5. New wavelength and frequency? **A:** λ = 467 nm; frequency unchanged (4.3×10¹⁴ Hz).
> 3. Why can't a bright red lamp ionize atoms that a dim UV lamp can? **A:** Ionization depends on photon energy (f), not photon count.

## Connections
[[Sound and the Doppler Effect]] · [[Geometric Optics - Mirrors and Lenses]] · [[Spectroscopy (IR, UV-Vis, NMR)]] · [[Magnetism]] · [[Electrostatics]] · [[Atomic Structure and Quantum Numbers]] · [[Nuclear Decay and Half-Life]]
