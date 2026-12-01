---
id: c-geometric-optics-mirrors-and-lenses
concept: geometric-optics-mirrors-and-lenses
title: Geometric Optics - Mirrors and Lenses
subject: physics
topic: 4D
aamc: [4D]
knowledge_type: concept
difficulty: 4
verification: verified
provenance: tutor-generated
sources: ["https://openstax.org/books/university-physics-volume-3/pages/2-2-spherical-mirrors", "https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses"]
related: ["[[Electromagnetic Radiation]]", "[[Sound and the Doppler Effect]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Sign conventions checked against OpenStax 2.4; all mirror/lens/eye-correction examples recomputed; no errors."
---
# Geometric Optics - Mirrors and Lenses

## ELI5
Mirrors bounce light and lenses bend it. A curved mirror or a lens can gather rays from a point on an object and bring them back together to make an image, which can be bigger, smaller, upside-down, or right-side-up. Your eye is a lens that makes a tiny upside-down picture on the back of your eye.

## What is actually happening
In the ray model, light travels in straight lines until it reflects (angle of incidence = angle of reflection, measured from the normal) or refracts (Snell's law). A spherical mirror of radius R focuses parallel rays at f = R/2. A thin lens bends rays at both surfaces, so parallel rays converge (converging, thicker in the middle) or diverge (diverging, thinner in the middle). A REAL image is where rays actually converge and can be projected on a screen; a VIRTUAL image is where rays only appear to originate.

## MCAT-level detail
**Master equations (mirrors and thin lenses, same form).**
- 1/f = 1/dₒ + 1/dᵢ
- Magnification m = −dᵢ/dₒ = hᵢ/hₒ. Negative m means inverted; |m| > 1 enlarged.
- Mirror: f = R/2. Lens power P = 1/f in diopters (D) when f is in meters.

**Sign conventions (use these every time).**
| Quantity | Positive (+) | Negative (−) |
|---|---|---|
| dₒ | real object, in front of mirror/lens (almost always) | virtual object (rare) |
| dᵢ (mirror) | real image, in front of mirror (same side as object) | virtual image, behind mirror |
| dᵢ (lens) | real image, on the opposite side from the object | virtual image, on the same side as the object |
| f (mirror) | concave (converging) | convex (diverging) |
| f (lens) | converging (convex lens) | diverging (concave lens) |
| m | upright | inverted |
Rule of thumb: positive dᵢ means real, inverted; negative dᵢ means virtual, upright.

**Concave (converging) mirror, f = +10 cm.**
- Object at 30 cm (beyond center of curvature, 2f = 20 cm): 1/dᵢ = 1/10 − 1/30 = 2/30, dᵢ = +15 cm, m = −15/30 = −0.5. Real, inverted, reduced.
- Object at 20 cm (at C): dᵢ = 20 cm, m = −1.
- Object at 10 cm (at F): no image (rays parallel, dᵢ → ∞).
- Object at 5 cm (inside f): 1/dᵢ = 1/10 − 1/5 = −1/10, dᵢ = −10 cm, m = +2. Virtual, upright, enlarged (makeup or shaving mirror).
- Convex mirror (f < 0): always a virtual, upright, reduced image (wide-angle mirrors). Plane mirror: dᵢ = −dₒ, m = +1, virtual, upright (R → ∞).

**Converging lens, f = +20 cm.**
- Object at 60 cm: 1/dᵢ = 1/20 − 1/60 = 2/60, dᵢ = +30 cm (opposite side), m = −0.5: real, inverted, reduced (camera).
- Object at 40 cm (= 2f): dᵢ = 40, m = −1.
- Object inside f, say 10 cm: 1/dᵢ = 1/20 − 1/10 = −1/20, dᵢ = −20, m = +2: virtual, upright, enlarged (magnifying glass).
**Diverging lens, f = −15 cm.** Object at 30 cm: 1/dᵢ = −1/15 − 1/30 = −3/30, dᵢ = −10 cm; m = +1/3. Always virtual, upright, reduced.

**Ray tracing quick rules.** Converging: ray parallel to axis goes through F; ray through the center is undeviated; ray through F emerges parallel. For a diverging element the ray appears to come from the focal point on the object side.

**Multiple lenses.** The image of lens 1 is the object for lens 2: dₒ₂ = separation − dᵢ₁ (negative if the intermediate image lies beyond lens 2). Total m = m₁m₂. Thin lenses in contact: P = P₁ + P₂ (powers add in diopters).

**Refraction at a surface and the eye.** Total eye power is about 60 D, with most (about 40 D) from the cornea because of the large n change from air (1.0) to cornea (about 1.38); the lens (about 20 D, adjustable) provides accommodation. Near point of a normal eye is about 25 cm; far point is infinity.
- Myopia (nearsighted): image focuses in front of the retina; far point is too close; corrected with a DIVERGING lens (negative power). Worked: far point 50 cm. The lens must make distant objects appear at 50 cm on the same side: dᵢ = −50 cm, dₒ = ∞, f = −50 cm = −0.50 m, P = −2.0 D.
- Hyperopia (farsighted): image falls behind the retina; near point too far; corrected with a CONVERGING lens. Worked: near point 100 cm, wants to read at 25 cm: dₒ = 25, dᵢ = −100 (virtual). 1/f = 1/25 − 1/100 = 3/100, f = +33 cm, P = +3.0 D.
- Presbyopia: lens stiffens with age; reading glasses are converging.
- Simple magnifier: angular magnification M ≈ 25 cm/f (image at infinity: M = 25/f with f in cm); a compound microscope multiplies objective and eyepiece magnifications.

**Aberrations.** Spherical (rays far from the axis focus at different points), chromatic (n varies with wavelength; violet focuses closer than red).

## How passages test it
- A bench experiment with a lens and a screen: determine f from several (dₒ, dᵢ) pairs, or predict where the screen should be moved when the object moves.
- Ray diagrams requiring identification of the image type (real/virtual, orientation, size).
- Vision-correction scenario (near/far point data): the question gives the vision defect and asks for the correcting lens power or type.
- Two-lens system (microscope, telescope): find the final image position.
- Changing the surrounding medium: a lens in water has a longer focal length because the index mismatch shrinks.

## Traps and misconceptions
- Using the wrong sign for f on a diverging lens or convex mirror (always negative).
- Treating "real" and "upright" as unrelated: real images from a single mirror or lens are inverted; virtual are upright (for single elements with real objects).
- "A virtual image cannot be seen." The eye can see it; it just cannot be projected on a screen.
- Forgetting that mirror images in front of the mirror are real (opposite of lenses where real images are behind the lens).
- Mixing cm and m in diopter calculations.
- Believing that covering half a lens removes half the image; it only dims it.
- Adding focal lengths instead of powers for lens combinations.

## Memory hook
"Plus is Projectable": positive dᵢ means a real image you can catch on a screen. Concave mirrors and convex lenses "converge" (positive f); the opposites diverge. Myopic = can't see far = minus (diverging) lens.

## Retrieval check
> [!question]- Retrieval check
> 1. Object 15 cm from a converging lens, f = 10 cm. Image distance and type? **A:** 1/dᵢ = 1/10 − 1/15 = 1/30, dᵢ = +30 cm, m = −2: real, inverted, enlarged.
> 2. Which mirror type can produce both real and virtual images? **A:** Concave (converging); convex gives only virtual.
> 3. A correcting lens has P = −2.5 D. Is the patient nearsighted or farsighted, and what is f? **A:** Nearsighted (diverging lens); f = −0.40 m.

## Connections
[[Electromagnetic Radiation]] (refraction, n = c/v) · [[Sound and the Doppler Effect]] · [[Spectroscopy (IR, UV-Vis, NMR)]] · [[Kinematics]] (sign-convention discipline) · [[Skeletal System]]
