---
id: c-spectroscopy-ir-uv-vis-nmr
concept: spectroscopy-ir-uv-vis-nmr
title: Spectroscopy (IR, UV-Vis, NMR)
subject: physics
topic: 4D
aamc: [4D]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["https://openstax.org/books/organic-chemistry/pages/12-8-infrared-spectra-of-some-common-functional-groups", "https://openstax.org/books/organic-chemistry/pages/13-4-chemical-shifts-in-1h-nmr-spectroscopy", "https://openstax.org/books/organic-chemistry/pages/13-6-spin-spin-splitting-in-1h-nmr-spectra", "https://openstax.org/books/organic-chemistry/pages/14-7-ultraviolet-spectroscopy", "https://openstax.org/books/organic-chemistry/pages/14-8-interpreting-ultraviolet-spectra-the-effect-of-conjugation"]
related: ["[[Electromagnetic Radiation]]", "[[Magnetism]]", "[[Atomic Structure and Quantum Numbers]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Fixed 'odd spin' wording and n+1 coupling-distance statement; Beer-Lambert and DoU recomputed; IR/NMR ranges vary between texts."
---
# Spectroscopy (IR, UV-Vis, NMR)

## ELI5
Shine different kinds of light at a molecule and it only swallows the colors that match its own wiggles and jumps. By checking which light disappears, you can work out what the molecule is made of, like identifying a bell by the notes it rings.

## What is actually happening
A molecule absorbs a photon only if the photon energy equals the gap between two energy levels. Infrared photons match bond vibrations (stretching and bending). UV and visible photons match electronic transitions (an electron jumping to a higher orbital). Radio-frequency photons, in a strong magnetic field, match the flip of a nuclear spin (1H, 13C). The pattern of absorption is a fingerprint of the functional groups and their surroundings.

## MCAT-level detail
### Infrared (IR)
- Axis: wavenumber in cm⁻¹ (= 1/λ in cm; larger = higher energy); transmittance plotted so absorptions are downward peaks. Roughly 4000-400 cm⁻¹.
- A vibration is IR-active only if it changes the bond's dipole moment. Stretching frequency rises with bond strength and falls with heavier atoms (ν ∝ √(k/μ)): C≡C > C=C > C-C; C-H and O-H are high because H is light.
- Diagnostic peaks (approximate; ranges differ slightly between texts):
| Bond | Wavenumber (cm⁻¹) | Appearance |
|---|---|---|
| O-H alcohol | about 3200-3650 (3400-3650 in OpenStax) | strong, broad (hydrogen bonding) |
| O-H carboxylic acid | about 2500-3300 | very broad, overlaps C-H |
| N-H amine/amide | 3300-3500 | sharper, weaker than O-H; primary amines show two bands |
| ≡C-H terminal alkyne | about 3300 | sharp |
| =C-H (sp²) | 3020-3100 | medium |
| C-H (sp³) | 2850-2960 | strong |
| Aldehyde C-H | about 2750 and 2850 (OpenStax) | two weak bands |
| C≡C | 2100-2260 | weak |
| C≡N | about 2250 | medium, sharp |
| C=O | 1670-1780 | very strong, sharp |
| C=C | 1620-1680 | variable |
| Aromatic C=C | 1450-1600 | several |
- C=O positions: saturated aldehyde about 1730; ketone about 1715; ester about 1735-1750; carboxylic acid about 1710; amide about 1650-1690 (lowest). Conjugation lowers C=O by about 30 cm⁻¹.
- Region below about 1500 cm⁻¹ is the fingerprint region (unique pattern, rarely interpreted by hand).
- Method: first look for C=O (about 1700), then O-H/N-H (above 3200), then C-H (3000 divides sp² from sp³), then triple bonds.

### UV-Visible
- Electronic transitions (π → π*, n → π*). Absorbance by Beer-Lambert: A = εbc (ε molar absorptivity, M⁻¹cm⁻¹; b path length, cm; c concentration, M). A = log₁₀(I₀/I) = −log₁₀T. A = 1 means 10% transmitted; A = 2 means 1%.
- Worked: ε = 15,000 M⁻¹cm⁻¹, b = 1.0 cm, A = 0.60: c = A/(εb) = 0.60/15,000 = 4.0×10⁻⁵ M.
- More conjugation lowers the HOMO-LUMO gap, moving λmax to longer wavelengths (bathochromic shift): ethylene about 170 nm, 1,3-butadiene 217 nm, 1,3,5-hexatriene 258 nm, 1,3,5,7-octatetraene 290 nm; extended systems such as β-carotene absorb in the visible (blue-green, appears orange). A compound appears as the complementary color of what it absorbs.
- Biochemical uses: proteins absorb at 280 nm (Trp, Tyr), nucleic acids at 260 nm, NADH at 340 nm (NAD⁺ does not), so enzyme kinetics with dehydrogenases track A₃₄₀. Quantitation relies on a linear A vs c plot (calibration curve), valid at low A (about 0.1-1).

### NMR
- Nuclei with nonzero nuclear spin (here spin-½ 1H and 13C) in strong field B₀ split into two energy states; RF photons at the Larmor frequency (proportional to B₀; 1H about 42.6 MHz per tesla) flip them. MRI is proton NMR imaging.
- Chemical shift δ (ppm) relative to TMS at 0; electronegative neighbors and π systems DESHIELD (move downfield, to higher δ).
- 1H shifts (approximate): alkyl C-H 0.9-1.7; allylic and α to C=O 2.0-2.7; terminal alkyne 2.5; C-H on carbon bearing O or halogen 3.3-4.5; vinyl 4.5-6.5; aromatic 6.5-8.0; aldehyde 9.5-10; carboxylic acid 11-12; O-H and N-H variable (alcohol O-H roughly 2.5-5; OpenStax lists the range), broad, disappear with D₂O exchange.
- Number of signals = number of chemically distinct hydrogen environments. Integration gives the relative number of H in each signal. Splitting: n + 1 rule, n = number of equivalent neighboring H on adjacent carbons (singlet, doublet, triplet, quartet; relative intensities 1:1, 1:2:1, 1:3:3:1). Coupling constant J (Hz) is independent of B₀.
- Worked: ethyl acetate CH₃CH₂OC(O)CH₃. Signals: about 1.25 triplet (3H, CH₃ next to CH₂); about 2.05 singlet (3H, CH₃ on C=O, no H neighbors); about 4.1 quartet (2H, CH₂ attached to O, next to CH₃).
- 13C NMR: one signal per distinct carbon, normally decoupled (singlets). Approximate shifts: alkyl 0-50; C-O 50-90; alkene/aromatic 100-150; C=O 160-220.
- Degrees of unsaturation: (2C + 2 + N − H − X)/2. C₄H₈O₂: (10 − 8)/2 = 1 (one C=O or ring).
- Combined strategy: formula and DoU, then IR for functional groups, then NMR for connectivity.

## How passages test it
- An IR spectrum with labeled peaks; choose which structure fits (broad band near 3300 and a strong peak at 1710 suggests a carboxylic acid; no O-H but C=O at 1740 suggests an ester).
- A reaction followed by IR (disappearance of O-H, appearance of C=O when an alcohol is oxidized to a ketone).
- 1H NMR with integrations and splitting patterns; assign signals to a given structure or count signals.
- UV-Vis: enzyme assay (A₃₄₀ rises as NADH forms), Beer's law concentration calculation, or the effect of extended conjugation or pH (indicator dye) on λmax.
- MRI conceptual passages (proton density, relaxation, field strength).

## Traps and misconceptions
- Reading a high wavenumber as a long wavelength: higher cm⁻¹ means higher energy, shorter wavelength.
- Assuming every bond appears in IR; symmetric nonpolar bonds (such as O=O or a symmetric alkyne) are weak or invisible.
- Forgetting that O-H and N-H NMR signals are broad and exchangeable and may not split.
- Applying the n + 1 rule to equivalent H on the same carbon or to H separated by more than three bonds, i.e. not on adjacent carbons (usually no observable coupling); equivalent neighbors do not split each other.
- Mixing up upfield/downfield: downfield = higher δ = deshielded.
- Using Beer's law at very high absorbance, or forgetting path length.
- Believing shorter-wavelength absorption indicates more conjugation (it is longer).
- Expecting 13C signals to be split in standard spectra.

## Memory hook
IR = "I Remember the Bonds jiggling"; UV = "Unsaturated Vibes": more conjugation, more red. NMR: "the neighbors tell you the splitting, the next-door electronegative atom pushes you downfield." C=O is the loudest guest at the IR party: strong and sharp near 1700.

## Retrieval check
> [!question]- Retrieval check
> 1. A compound shows a very strong peak at 1715 cm⁻¹ and no band above 3100 cm⁻¹ except C-H. Likely functional group? **A:** A ketone (or aldehyde if the 2750 band is also present); no O-H or N-H.
> 2. A signal in 1H NMR is a quartet integrating for 2H at 4.1 ppm. What is next to this CH₂? **A:** A CH₃ (n = 3 gives a quartet), and the CH₂ is bonded to an electronegative atom such as O.
> 3. A sample has A = 0.30 at 280 nm in a 1.0 cm cuvette, ε = 6,000 M⁻¹cm⁻¹. Concentration? **A:** 5.0×10⁻⁵ M.

## Connections
[[Electromagnetic Radiation]] · [[Magnetism]] · [[Atomic Structure and Quantum Numbers]] · [[Geometric Optics - Mirrors and Lenses]] · [[Amino acid structure and classification]] · [[Enzyme catalysis and active sites]]
