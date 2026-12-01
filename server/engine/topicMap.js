// Maps free-text topic labels from qbanks/trackers (e.g. UWorld/Blueprint chapter names, with typos) to the AAMC taxonomy.
// Conservative: a concept only when the label clearly means exactly that concept; otherwise just the AAMC category,
// or nothing. Broad labels must not create fake mastery data for one narrow concept.

export function normalizeLabel(s) {
  return String(s || '').toLowerCase()
    .replace(/\bconcious/g, 'conscious').replace(/interactoins/g, 'interactions').replace(/seperation/g, 'separation')
    .replace(/subsitiution/g, 'substitution').replace(/pregancy/g, 'pregnancy').replace(/emzymatic/g, 'enzymatic')
    .replace(/\bthei\b/g, 'their').replace(/\bbionrg\b/g, 'bioenergetics').replace(/\brxn\b/g, 'reactions').replace(/\bpwr\b/g, 'power')
    .replace(/\bthermodynam\b/g, 'thermodynamics').replace(/\bcarb acid\b/g, 'carboxylic acid').replace(/\bem waves\b/g, 'electromagnetic waves').replace(/organizatoin/g, 'organization').replace(/grousp/g, 'groups').replace(/implamantation/g, 'implantation').replace(/chromatrography/g, 'chromatography').replace(/magnitude/g, 'magnetism')
    .replace(/\s+n\s+/g, ' and ').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim();
}

// [pattern on normalized label, AAMC topic id or null, concept id or null]. First match wins; order matters.
const RULES = [
  [/^(n a|na|none)?$/, null, null],
  [/foundations of comprehension/, 'CARS-FC', null],
  [/reasoning within the text/, 'CARS-RW', null],
  [/reasoning beyond the text/, 'CARS-RB', null],
  [/experimental design/, 'SIRS', 'experimental-design-and-variables'],
  [/^(digestive system muscle and skin|digestive system membrane and transport|muscle skin nervous system brain)$/, '3B', null],
  [/^digestive system$/, '3B', 'digestive-system'],
  [/^endocrine system$/, '3A', 'endocrine-hormones-and-mechanisms'],
  [/^nervous system( brain)?$/, '3A', null],
  [/^immune system$/, '3B', 'lymphatic-and-immune-systems'],
  [/^(male|female) reproductive system$/, '3B', 'reproductive-system'],
  [/pregnancy development and aging/, '2C', null],
  [/^memory$/, '6B', 'memory'],
  [/^language$/, '6B', 'language'],
  [/^perception$/, '6A', null],
  [/consciousness and sleep/, '6B', 'consciousness-and-sleep'],
  [/^bio fundamental behavior$/, '7A', 'biological-bases-of-behavior'],
  [/^learning$/, '7C', null],
  [/^identity$/, '8A', null],
  [/^prejudice$/, '8B', 'prejudice-bias-and-stereotypes'],
  [/motivation and attitude/, null, null],
  [/electricity and magnetism/, '4C', null],
  [/redox reactions and electrochemistry/, '4C', null],
  [/structure and properties of atoms/, '4E', null],
  [/types of nuclear decays?|nuclear decay/, '4E', 'nuclear-decay-and-half-life'],
  [/^fluid dynamics$/, '4B', 'fluid-dynamics-and-continuity'],
  [/^fluid (hydrostatics|density and pressure)$/, '4B', 'fluid-statics-and-buoyancy'],
  [/^gases$/, '4B', 'gas-laws-and-partial-pressure'],
  [/^(work and power|energy)$/, '4A', 'work-energy-and-power'],
  [/^work power thermodynamics$/, '4A', null],
  [/electromagnetic waves/, '4D', 'electromagnetic-radiation'],
  [/light and sound/, '4D', null],
  [/^acid base chemistry$/, '5A', 'acid-base-equilibria-and-ph'],
  [/chemical bonding reactions and stoichiometry/, '5B', null],
  [/molecules and interactions/, '5B', null],
  [/^(isomers|chirality)$/, '5B', 'stereochemistry-and-isomerism'],
  [/separation and purification|biochem lab techniques|analytic techniques/, '5C', null],
  [/carboxylic acids?( and their derivatives?)?$/, '5D', 'carboxylic-acids-and-derivatives'],
  [/nucleophilic substitution/, '5D', 'nucleophiles-electrophiles-and-leaving-groups'],
  [/^(nomenclature|nitrogen and sulfur groups)$/, '5D', null],
  [/^lipids$/, '5D', 'lipid-structure'],
  [/^bioenergetics thermodynamics and gibbs$/, '1D', 'bioenergetics-and-atp'],
  [/^thermodynamics and gibbs$/, '5E', 'thermodynamics-enthalpy-entropy-gibbs-free-energy'],
  [/chem thermodynamics and kinetics/, '5E', null],
  [/^amino acid structure and properties$/, '1A', 'amino-acid-structure-and-classification'],
  [/^enzyme kinetics$/, '1A', 'michaelis-menten-kinetics'],
  [/^non enzymatic protein function$/, '1A', 'non-enzymatic-protein-function-binding-motors-immune'],
  [/^peptides and proteins$/, '1A', null],
  [/aerobic carb metabolism/, '1D', null],
  [/^(gene expression|transcription and translation)$/, '1B', null],
  [/^biotechnology$/, '1B', 'recombinant-dna-and-biotechnology'],
  [/^genetics$/, '1C', null],
  [/^membrane transport$/, '2A', 'membrane-transport'],
  [/^(eukaryotic cells|biosignalling|biosignaling)$/, '2A', null],
  [/^(prokaryotes and viruses|microbiology)$/, '2B', null],
  [/^cancer$/, '2C', 'cancer-and-cell-cycle-control'],
  [/^circulatory system$/, '3B', 'circulatory-system'],
  [/^vision$/, '6A', 'vision'],
  [/^(sensation|sensory perception)$/, '6A', null],
  [/^emotion and stress$/, '6C', null],
  [/^social (groups|effects|effects on behavior)$/, '7B', null],
  [/^social structures$/, '9A', null],
  [/^acids? and bases$/, '5A', 'acid-base-equilibria-and-ph'],
  [/^solutions$/, '5A', null],
  [/^optical instruments$/, '4D', 'geometric-optics-mirrors-and-lenses'],
  [/^reaction quotient$/, '5E', 'chemical-equilibrium-and-le-chatelier'],
  [/^(hydrocarbons|overview of organic reactions)$/, '5D', null],
  [/^thermodynamics$/, null, null],
  [/^translational motion$/, '4A', null],
  [/^structural lipids?$/, '5D', 'lipid-structure'],
  [/^pre implantation development$/, '2C', 'embryogenesis'],
  [/^conformational isomers$/, '5B', 'stereochemistry-and-isomerism'],
  [/^chromatography$/, '5C', 'chromatography'],
  [/^atomic theory and chemical composition$/, '4E', null],
  [/^protein structure$/, '1A', 'protein-structure-primary-to-quaternary'],
  [/^nonenzymatic protein activity$/, '1A', 'non-enzymatic-protein-function-binding-motors-immune'],
  [/^waves sounds and light$/, '4D', null],
  [/^genetic inheritance$/, '1C', null],
  [/^dna packaging$/, '1B', null],
  [/^eukaryotic cell dna packaging and organization$/, '2A', null],
];

/** → { topic_id, concept_id } (either may be null). Validates ids against the DB when given. */
export function mapTopic(label, db) {
  const n = normalizeLabel(label);
  for (const [re, topic, concept] of RULES) if (re.test(n)) {
    if (db) {
      if (topic && !db.prepare('SELECT 1 FROM topic WHERE id=?').get(topic)) throw new Error(`topic map: unknown topic ${topic}`);
      if (concept && !db.prepare('SELECT 1 FROM concept WHERE id=?').get(concept)) throw new Error(`topic map: unknown concept ${concept}`);
    }
    return { topic_id: topic, concept_id: concept, matched: true };
  }
  return { topic_id: null, concept_id: null, matched: false };
}
export const TOPIC_RULES = RULES;
