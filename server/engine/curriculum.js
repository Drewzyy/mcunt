// AAMC MCAT content outline: foundational concepts and content categories
// (aamc.org "What's on the MCAT Exam?"). Category names follow the official outline.
// Concept lists are a starting taxonomy, NOT a claim of complete coverage.
// Coverage is tracked per concept via `verification` and the vault.

export const SUBJECTS = [
  ['bio', 'Biology', 'BB'], ['biochem', 'Biochemistry', 'BB'],
  ['genchem', 'General Chemistry', 'CP'], ['orgo', 'Organic Chemistry', 'CP'],
  ['physics', 'Physics', 'CP'], ['psych', 'Psychology', 'PS'],
  ['soc', 'Sociology', 'PS'], ['cars', 'CARS', 'CARS'], ['reasoning', 'Scientific Reasoning & Statistics', 'ALL'],
];

// [id, section, FC, subject, name, [concept names]]
export const TOPICS = [
  ['1A', 'BB', 1, 'biochem', 'Structure and function of proteins and their constituent amino acids', [
    'Amino acid structure and classification', 'Amino acid acid-base behavior and isoelectric point',
    'Peptide bond formation and hydrolysis', 'Protein structure: primary to quaternary', 'Protein folding and denaturation',
    'Enzyme catalysis and active sites', 'Michaelis-Menten kinetics', 'Enzyme inhibition', 'Allosteric and cooperative regulation',
    'Non-enzymatic protein function (binding, motors, immune)']],
  ['1B', 'BB', 1, 'bio', 'Transmission of genetic information from the gene to the protein', [
    'Nucleic acid structure', 'DNA replication', 'DNA repair', 'Transcription', 'RNA processing in eukaryotes',
    'Genetic code', 'Translation', 'Eukaryotic gene regulation', 'Prokaryotic operons', 'Recombinant DNA and biotechnology']],
  ['1C', 'BB', 1, 'bio', 'Transmission of heritable information from generation to generation and the processes that increase genetic diversity', [
    'Mendelian inheritance', 'Meiosis and genetic variability', 'Mutation types', 'Linkage and recombination frequency',
    'Hardy-Weinberg equilibrium', 'Evolution and natural selection']],
  ['1D', 'BB', 1, 'biochem', 'Principles of bioenergetics and fuel molecule metabolism', [
    'Bioenergetics and ATP', 'Glycolysis', 'Gluconeogenesis', 'Pentose phosphate pathway', 'Citric acid cycle',
    'Oxidative phosphorylation', 'Fatty acid oxidation and synthesis', 'Glycogen metabolism', 'Hormonal regulation of metabolism']],
  ['2A', 'BB', 2, 'bio', 'Assemblies of molecules, cells, and groups of cells within single cellular and multicellular organisms', [
    'Plasma membrane structure', 'Membrane transport', 'Membrane potential', 'Organelles', 'Cytoskeleton', 'Tissue types']],
  ['2B', 'BB', 2, 'bio', 'The structure, growth, physiology, and genetics of prokaryotes and viruses', [
    'Prokaryotic cell structure', 'Bacterial growth and genetics', 'Viral structure and life cycles']],
  ['2C', 'BB', 2, 'bio', 'Processes of cell division, differentiation, and specialization', [
    'Cell cycle and mitosis', 'Cancer and cell cycle control', 'Embryogenesis', 'Stem cells and differentiation', 'Apoptosis']],
  ['3A', 'BB', 3, 'bio', 'Structure and functions of the nervous and endocrine systems and ways these systems coordinate the organ systems', [
    'Neuron structure and action potential', 'Synaptic transmission', 'Nervous system organization', 'Endocrine hormones and mechanisms']],
  ['3B', 'BB', 3, 'bio', 'Structure and integrative functions of the main organ systems', [
    'Respiratory system', 'Circulatory system', 'Lymphatic and immune systems', 'Digestive system', 'Renal system',
    'Reproductive system', 'Muscle system', 'Skeletal system', 'Skin']],
  ['4A', 'CP', 4, 'physics', 'Translational motion, forces, work, energy, and equilibrium in living systems', [
    'Kinematics', 'Newton\'s laws and forces', 'Equilibrium and torque', 'Work, energy, and power']],
  ['4B', 'CP', 4, 'physics', 'Importance of fluids for the circulation of blood, gas movement, and gas exchange', [
    'Fluid statics and buoyancy', 'Fluid dynamics and continuity', 'Gas laws and partial pressure']],
  ['4C', 'CP', 4, 'physics', 'Electrochemistry and electrical circuits and their elements', [
    'Electrostatics', 'DC circuits and Ohm\'s law', 'Capacitors', 'Magnetism', 'Electrochemical cells']],
  ['4D', 'CP', 4, 'physics', 'How light and sound interact with matter', [
    'Sound and the Doppler effect', 'Electromagnetic radiation', 'Geometric optics: mirrors and lenses', 'Spectroscopy (IR, UV-Vis, NMR)']],
  ['4E', 'CP', 4, 'genchem', 'Atoms, nuclear decay, electronic structure, and atomic chemical behavior', [
    'Atomic structure and quantum numbers', 'Nuclear decay and half-life', 'Periodic trends']],
  ['5A', 'CP', 5, 'genchem', 'Unique nature of water and its solutions', [
    'Acid-base equilibria and pH', 'Buffers and Henderson-Hasselbalch', 'Titration', 'Solubility and Ksp', 'Colligative properties']],
  ['5B', 'CP', 5, 'genchem', 'Nature of molecules and intermolecular interactions', [
    'Covalent bonding and hybridization', 'Intermolecular forces', 'Stereochemistry and isomerism']],
  ['5C', 'CP', 5, 'orgo', 'Separation and purification methods', [
    'Extraction', 'Distillation', 'Chromatography', 'Electrophoresis']],
  ['5D', 'CP', 5, 'orgo', 'Structure, function, and reactivity of biologically-relevant molecules', [
    'Nucleophiles, electrophiles, and leaving groups', 'Alcohols', 'Aldehydes and ketones', 'Carboxylic acids and derivatives',
    'Carbohydrate structure', 'Lipid structure', 'Phenols and aromatic compounds']],
  ['5E', 'CP', 5, 'genchem', 'Principles of chemical thermodynamics and kinetics', [
    'Thermodynamics: enthalpy, entropy, Gibbs free energy', 'Chemical equilibrium and Le Chatelier', 'Reaction kinetics and rate laws']],
  ['6A', 'PS', 6, 'psych', 'Sensing the environment', ['Sensory processing and thresholds', 'Vision', 'Hearing and other senses']],
  ['6B', 'PS', 6, 'psych', 'Making sense of the environment', ['Attention', 'Cognition and problem solving', 'Consciousness and sleep', 'Memory', 'Language']],
  ['6C', 'PS', 6, 'psych', 'Responding to the world', ['Emotion', 'Stress']],
  ['7A', 'PS', 7, 'psych', 'Individual influences on behavior', ['Biological bases of behavior', 'Personality theories', 'Psychological disorders', 'Motivation']],
  ['7B', 'PS', 7, 'soc', 'Social processes that influence human behavior', ['Social facilitation and group behavior', 'Socialization and norms']],
  ['7C', 'PS', 7, 'psych', 'Attitude and behavior change', ['Classical conditioning', 'Operant conditioning', 'Observational learning', 'Attitudes and persuasion']],
  ['8A', 'PS', 8, 'psych', 'Self-identity', ['Self-concept and identity', 'Identity development theories']],
  ['8B', 'PS', 8, 'soc', 'Social thinking', ['Attribution theory', 'Prejudice, bias, and stereotypes']],
  ['8C', 'PS', 8, 'soc', 'Social interactions', ['Status, roles, and groups', 'Self-presentation and interaction']],
  ['9A', 'PS', 9, 'soc', 'Understanding social structure', ['Sociological theories', 'Social institutions', 'Culture']],
  ['9B', 'PS', 9, 'soc', 'Demographic characteristics and processes', ['Demographic structure', 'Demographic shifts and social change']],
  ['10A', 'PS', 10, 'soc', 'Social inequality', ['Social class and stratification', 'Health disparities']],
  ['CARS-FC', 'CARS', null, 'cars', 'Foundations of Comprehension', ['Main idea and author purpose', 'Meaning of terms in context']],
  ['CARS-RW', 'CARS', null, 'cars', 'Reasoning Within the Text', ['Argument structure and support', 'Author tone and assumptions']],
  ['CARS-RB', 'CARS', null, 'cars', 'Reasoning Beyond the Text', ['Applying passage ideas to new contexts', 'Effect of new information on arguments']],
  ['SIRS', 'ALL', null, 'reasoning', 'Scientific Inquiry and Reasoning Skills', [
    'Experimental design and variables', 'Statistics and data interpretation', 'Research ethics', 'Hypothesis testing and significance']],
];

export const slug = s => s.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function seedCurriculum(db) {
  const has = db.prepare('SELECT count(*) n FROM concept').get().n;
  if (has) return false;
  const insS = db.prepare('INSERT OR IGNORE INTO subject(id,name,section) VALUES (?,?,?)');
  const insT = db.prepare('INSERT OR IGNORE INTO topic(id,subject_id,section,foundational_concept,name) VALUES (?,?,?,?,?)');
  const insC = db.prepare('INSERT OR IGNORE INTO concept(id,topic_id,subject_id,name) VALUES (?,?,?,?)');
  db.exec('BEGIN');
  try {
    for (const s of SUBJECTS) insS.run(...s);
    for (const [id, section, fc, subj, name, concepts] of TOPICS) {
      insT.run(id, subj, section, fc, name);
      for (const c of concepts) insC.run(slug(c), id, subj, c);
    }
    db.exec('COMMIT');
  } catch (e) { db.exec('ROLLBACK'); throw e; }
  return true;
}
