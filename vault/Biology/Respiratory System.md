---
id: c-respiratory-system
concept: respiratory-system
title: Respiratory System
subject: bio
topic: 3B
aamc: [3B]
knowledge_type: concept
difficulty: 4
verification: drafted
reviewed: 2026-12-02
reviewer_notes: "CO affinity widened to ~200-250x (Wikipedia cites ~240x); medullary DRG/VRG + pons and carotid/aortic peripheral chemoreceptors confirmed; 60 mmHg peripheral threshold and partial-pressure table are standard but not source-checked."
provenance: tutor-generated
sources: ["Wikipedia, Carboxyhemoglobin, https://en.wikipedia.org/wiki/Carboxyhemoglobin", "Wikipedia, Control of ventilation, https://en.wikipedia.org/wiki/Control_of_ventilation", "Wikipedia, Respiratory center, https://en.wikipedia.org/wiki/Respiratory_center", "OpenStax Biology 2e, 39.1 Systems of Gas Exchange, https://openstax.org/books/biology-2e/pages/39-1-systems-of-gas-exchange", "OpenStax Biology 2e, 39.2 Gas Exchange across Respiratory Surfaces, https://openstax.org/books/biology-2e/pages/39-2-gas-exchange-across-respiratory-surfaces", "OpenStax Biology 2e, 39.3 Breathing, https://openstax.org/books/biology-2e/pages/39-3-breathing", "OpenStax Biology 2e, 39.4 Transport of Gases in Human Bodily Fluids, https://openstax.org/books/biology-2e/pages/39-4-transport-of-gases-in-human-bodily-fluids", "Wikipedia, Oxygen-hemoglobin dissociation curve, https://en.wikipedia.org/wiki/Oxygen%E2%80%93hemoglobin_dissociation_curve"]
related: ["[[Circulatory System]]", "[[Renal System]]", "[[Nervous System Organization]]", "[[Membrane Transport]]"]
last_reviewed: 2026-12-01
---
# Respiratory System

## ELI5
Your lungs are two stretchy sponges in an airtight box. When the floor of the box (diaphragm) drops, air is sucked in. In the tiny air sacs, oxygen slips into blood and carbon dioxide slips out, because each gas moves from where there is lots to where there is less.

## What is actually happening
**Path of air**: nose/mouth, pharynx, larynx (epiglottis protects), trachea (C-shaped cartilage rings), bronchi, bronchioles, alveoli. Conducting zone = anatomic dead space (about 150 mL), no gas exchange. Mucociliary escalator (goblet cells mucus, ciliated cells sweep) traps particles; alveolar macrophages clean alveoli; **type II pneumocytes** make **surfactant** (lowers surface tension, prevents alveolar collapse, Laplace: P = 2T/r; deficiency in premature infants gives respiratory distress syndrome).

**Mechanics.** Inspiration is active: diaphragm contracts and flattens, external intercostals lift ribs; thoracic volume rises, intrapleural pressure becomes more negative, alveolar pressure falls below atmospheric (Boyle: P x V constant), air flows in. Quiet expiration is passive (elastic recoil); forced expiration uses internal intercostals and abdominal muscles. **Negative-pressure breathing** (humans) vs positive-pressure (frogs). Pneumothorax: air in pleural space abolishes the negative pressure, lung collapses.

**Gas exchange.** Passive diffusion across the thin alveolar-capillary membrane following partial pressure gradients (Fick: rate rises with area and gradient, falls with thickness). Dalton: P_gas = fraction x total pressure.
| | PO2 (mmHg) | PCO2 (mmHg) |
|---|---|---|
| Inspired dry air at sea level | about 160 | about 0 |
| Alveolar | about 100 | about 40 |
| Deoxygenated venous blood | about 40 | about 46 |
| Systemic arterial | about 95-100 | about 40 |
| Tissue | below 40 | above 46 |

**O2 transport.** About 98% bound to **hemoglobin** (4 subunits, 4 hemes with Fe2+, cooperative binding), about 2% dissolved. **Oxygen-hemoglobin dissociation curve is sigmoidal** because of positive cooperativity (T state low affinity, R state high affinity). P50 about 26 mmHg.
- **Right shift** (lower affinity, more O2 unloading; higher P50): increased CO2, increased H+ (lower pH; **Bohr effect**), increased temperature, increased **2,3-BPG** (made in RBC glycolysis; rises at altitude, chronic hypoxia).
- **Left shift** (higher affinity; lower P50): decreased CO2/H+, lower temperature, decreased 2,3-BPG, **fetal hemoglobin** (HbF; gamma chains bind 2,3-BPG poorly, so higher O2 affinity for taking O2 from mother), carbon monoxide (binds Hb roughly 200-250x more avidly than O2 and also left-shifts remaining sites), myoglobin (hyperbolic curve, much higher affinity).

**CO2 transport**: about 70% as bicarbonate (CO2 + H2O <-> H2CO3 <-> H+ + HCO3-, carbonic anhydrase in RBC; HCO3- exits via Cl-/HCO3- exchanger, the **chloride shift**), about 20-25% as carbamino compounds bound to Hb, about 5-10% dissolved. **Haldane effect**: deoxygenated Hb binds CO2 and H+ better (helps loading CO2 in tissues, unloading in lungs).

**Control of ventilation.** Medullary respiratory centers (dorsal = inspiration; ventral = forced) set rhythm; pons modulates. **Central chemoreceptors** (medulla) sense CSF pH, driven by arterial **PCO2** (CO2 crosses BBB, forms H+); this is the main drive. **Peripheral chemoreceptors** (carotid and aortic bodies) respond to low PO2 (below about 60 mmHg), high PCO2, low pH. Stretch receptors (Hering-Breuer reflex) limit overinflation.

## MCAT-level detail
- Lung volumes: tidal volume about 500 mL; inspiratory/expiratory reserve; **residual volume** cannot be exhaled; vital capacity = TV + IRV + ERV; total lung capacity = VC + RV. Spirometry cannot measure RV or TLC directly.
- Minute ventilation = tidal volume x rate. Alveolar ventilation = (TV - dead space) x rate; shallow rapid breathing is inefficient.
- **Acid-base**: hypoventilation retains CO2, respiratory acidosis (pH down); hyperventilation blows off CO2, respiratory alkalosis. Henderson-Hasselbalch: pH = 6.1 + log([HCO3-]/(0.03 x PCO2)). Kidneys compensate over days ([[Renal System]]); lungs compensate for metabolic disturbances within minutes (Kussmaul breathing in diabetic ketoacidosis).
- Altitude: low PO2 drives hyperventilation (alkalosis), then 2,3-BPG, EPO, polycythemia.
- Ventilation-perfusion matching: pulmonary vessels **constrict** in hypoxic alveoli (opposite to systemic vessels) to divert blood to better ventilated regions.
- Pulmonary circuit is low pressure (about 25/8 mmHg).
- Thermoregulation/water loss, pH buffering, and filtering are secondary functions.

## How passages test it
- A dissociation curve with several curves labeled; asked which condition shifts curve and what happens to unloading.
- Blood-gas values (PaCO2, pH, HCO3-) to classify acid-base status and compensation.
- Experiments altering inspired CO2 or O2 and measuring respiratory rate; CO2 is the potent driver, not O2, in normal subjects.
- Pressure-volume graphs, surfactant experiments, pneumothorax cases.

## Traps and misconceptions
- "Right shift means hemoglobin binds O2 more tightly." It binds **less** tightly (good for tissues).
- "Low O2 is the main trigger of breathing." Normally arterial PCO2/pH; hypoxic drive matters in chronic CO2 retainers and at altitude.
- "CO2 is mostly carried dissolved or on Hb." Mostly bicarbonate.
- "Expiration requires muscle." Quiet expiration is passive.
- "Fetal Hb has higher affinity because it is a different gene cluster only." The functional reason is poor 2,3-BPG binding.
- Pulmonary hypoxic vasoconstriction vs systemic vasodilation in hypoxia.

## Memory hook
Right shift = "Release": **CADET, face Right** (CO2, Acid, 2,3-BPG, Exercise, Temperature all shift right). Left = Love: fetal Hb and CO hold O2 hugged tightly.

## Retrieval check
> [!question]- Retrieval check
> 1. Exercising muscle is warm, acidic, high CO2. How does that affect Hb-O2 curve? **A:** Right shift (Bohr), more O2 delivered to tissue.
> 2. What is the main stimulus for the central chemoreceptors? **A:** Rising CSF H+ from arterial PCO2.
> 3. Why does surfactant matter? **A:** It reduces alveolar surface tension, preventing collapse of small alveoli (Laplace).

## Connections
[[Circulatory System]] · [[Renal System]] · [[Nervous System Organization]] · [[Membrane Transport]] · [[Muscle System]]
