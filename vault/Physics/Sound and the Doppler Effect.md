---
id: c-sound-and-the-doppler-effect
concept: sound-and-the-doppler-effect
title: Sound and the Doppler Effect
subject: physics
topic: 4D
aamc: [4D]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["https://openstax.org/books/university-physics-volume-1/pages/17-3-sound-intensity", "https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect", "https://en.wikipedia.org/wiki/Doppler_effect"]
related: ["[[Electromagnetic Radiation]]", "[[Fluid Dynamics and Continuity]]", "[[Geometric Optics - Mirrors and Lenses]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Doppler signs and all numbers recomputed (correct); softened 'sudden drop' trap; ear-canal and tissue sound-speed figures not checked on an opened page."
---
# Sound and the Doppler Effect

## ELI5
Sound is a wave of squeezing and stretching that travels through air, water, or bone. Loud sounds squeeze harder; high-pitched sounds wiggle faster. When an ambulance races toward you, the waves get bunched up so the pitch sounds higher; as it speeds away, they stretch out and the pitch drops.

## What is actually happening
Sound is a longitudinal pressure wave: particles oscillate parallel to the direction of travel, forming compressions and rarefactions. It needs a medium. The speed depends on the medium's stiffness and density, v = √(B/ρ) for fluids, not on the source's frequency or loudness. The Doppler effect arises because relative motion between source and observer changes the rate at which wave crests reach the observer.

## MCAT-level detail
**Wave basics.** v = fλ. Speed of sound: about 343 m/s in air at 20°C (increases about 0.6 m/s per °C), about 1480 m/s in water, about 1540 m/s in soft tissue, several thousand m/s in solids (steel about 5000 m/s). Sound is faster in stiffer, less compressible media. When a wave enters a new medium, FREQUENCY stays the same; speed and wavelength change. Human hearing: about 20 Hz to 20 kHz; ultrasound is above 20 kHz (diagnostic imaging uses 1-15 MHz).

**Intensity and decibels.**
- Intensity I = P/A (W/m²). For a point source, I = P/(4πr²): doubling the distance cuts I to one quarter.
- Level: β = 10 log₁₀(I/I₀), I₀ = 1.0×10⁻¹² W/m² (threshold of hearing; 0 dB). Unit: decibel (dB), dimensionless.
- Rules of thumb: +10 dB is ×10 in intensity; +3 dB is about ×2; doubling the distance from a point source lowers the level by about 6 dB (I falls by a factor of 4; 10 log 4 = 6.0).
- Worked: I = 1.0×10⁻⁵ W/m². β = 10 log(10⁷) = 70 dB. Two identical 60 dB sources together: I doubles to 2×10⁻⁶ W/m²; β = 10 log(2×10⁶) = 63 dB. (Decibels do not add directly: 60 + 60 ≠ 120.)
- Pain threshold is about 120-130 dB (I ≈ 1 W/m²); normal conversation about 60 dB.

**Standing waves and resonance.**
- String fixed at both ends / pipe open at both ends: fₙ = nv/(2L), n = 1, 2, 3 ... (all harmonics).
- Pipe closed at one end: fₙ = nv/(4L), n = 1, 3, 5 ... (odd harmonics only; closed end = node, open end = antinode).
- Worked: L = 0.50 m, v = 343 m/s. Open: f₁ = 343/(2 × 0.50) = 343 Hz. Closed: f₁ = 343/(4 × 0.50) = 172 Hz. The ear canal (closed pipe of about 2.5 cm) resonates near 3.4 kHz: f = 343/(4 × 0.025) ≈ 3.4 kHz.
- Beats: two close frequencies f₁, f₂ give beat frequency |f₁ − f₂|.

**Doppler effect (sound).** f' = f (v ± v_D)/(v ∓ v_S), where v is the speed of sound, v_D = observer (detector) speed, v_S = source speed.
- Sign rule: choose the sign that makes the frequency go UP when source and observer approach each other. Numerator: + if the observer moves toward the source, − if away. Denominator: − if the source moves toward the observer, + if away.
- Worked: source 700 Hz moving at 30 m/s toward a stationary observer: f' = 700 × 343/(343 − 30) = 767 Hz. Moving away: 700 × 343/(343 + 30) = 644 Hz. Observer moving toward a stationary source at 20 m/s: f' = 700(343 + 20)/343 = 741 Hz.
- Only the component of velocity along the line joining source and observer matters. A source moving past you at the closest approach (perpendicular) produces no shift at that instant.
- Reflection from a moving target (ultrasound, radar): a double shift. Approximate shift for blood: Δf ≈ 2 f v cosθ / c. For f = 5.0 MHz, v = 0.50 m/s, θ = 0°, c = 1540 m/s: Δf = 2(5.0×10⁶)(0.50)/1540 = 3.2 kHz (audible, so it is played through a speaker). Flow toward the probe raises the frequency; flow away lowers it.
- Supersonic: when v_S > v, a shock wave (sonic boom) forms; Mach number = v_S/v.

**Attenuation and tissue.** Ultrasound reflects at interfaces with different acoustic impedance (Z = ρv); higher frequency gives better resolution but more absorption (less depth). Gel removes the air gap, which would reflect nearly everything.

## How passages test it
- A decibel table with sources (whisper, traffic, jackhammer) and a question about intensity ratios, or what happens to the level when you move twice as far away or add a second source.
- Echocardiography/Doppler ultrasound: given the measured shift, find the blood velocity, or decide whether flow is toward or away from the probe.
- Closed vs open pipe resonance, e.g., modeling the vocal tract, ear canal, or a sound-tube experiment.
- Doppler with both source and observer moving, requiring correct signs.
- A figure of waves in two media; asks which quantity stays constant (frequency).

## Traps and misconceptions
- "Sound speed depends on frequency (high pitches travel faster) or amplitude." In a given medium, no.
- "Frequency changes when sound enters water." Wavelength and speed change; frequency does not.
- Adding decibels like ordinary numbers.
- Doppler sign mistakes: the observer moving toward adds to the numerator; the source moving toward subtracts in the denominator.
- Believing the source's actual frequency changes. Only the OBSERVED frequency changes.
- Thinking the pitch is high all the way as an approaching ambulance goes by: for a source moving at constant velocity it stays high while approaching and low while receding; the drop happens as it passes (abrupt only if it passes very close, more gradual if it passes at a distance).
- Sound travels faster in warm air and in water than in cold air.
- Using L instead of 2L (open) or 4L (closed) for the fundamental.

## Memory hook
"Toward = Tighter crests = Top pitch." Decibels are "Ten per Ten": every +10 dB is ten times the intensity. A siren is a bunching-and-stretching accordion.

## Retrieval check
> [!question]- Retrieval check
> 1. Sound level rises from 50 dB to 80 dB. Intensity factor? **A:** 30 dB is 3 factors of 10, so ×1000.
> 2. A source of 500 Hz moves away from a stationary listener at 34.3 m/s (v = 343). Observed frequency? **A:** 500 × 343/(343 + 34.3) = 455 Hz.
> 3. Ultrasound enters tissue from gel. What stays constant: frequency, wavelength, or speed? **A:** Frequency.

## Connections
[[Electromagnetic Radiation]] (light has its own Doppler shift; no medium needed) · [[Fluid Dynamics and Continuity]] · [[Circulatory System]] · [[Geometric Optics - Mirrors and Lenses]] · [[Kinematics]] · [[Work, Energy, and Power]]
