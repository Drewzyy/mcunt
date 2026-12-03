// Seed reading list. Each URL was fetched (HTTP GET, status 200) and the article title was confirmed against the MediaWiki API on
// 2026-12-03 before it was added. Nothing here is a video: these are Wikipedia articles, offered as plain reference reading.
// Khan Academy MCAT pages were NOT seeded: from the build sandbox www.khanacademy.org answers every path, real or invented, with the
// same HTTP 200 "Client Challenge" page, so no individual page could be confirmed. Add the ones you trust yourself (Video Library → Add).
// Add a row only after fetching it. [concept_id, title, url]
export const SEED_VERIFIED_AT = '2026-12-03';
export const SEED_VERIFIED_HOW = 'HTTP GET returned 200 and the article exists in the MediaWiki API (en.wikipedia.org)';
export const SEED_READING = [
  ["amino-acid-structure-and-classification", "Amino acid (Wikipedia)", "https://en.wikipedia.org/wiki/Amino_acid"],
  ["amino-acid-acid-base-behavior-and-isoelectric-point", "Isoelectric point (Wikipedia)", "https://en.wikipedia.org/wiki/Isoelectric_point"],
  ["peptide-bond-formation-and-hydrolysis", "Peptide bond (Wikipedia)", "https://en.wikipedia.org/wiki/Peptide_bond"],
  ["protein-structure-primary-to-quaternary", "Protein structure (Wikipedia)", "https://en.wikipedia.org/wiki/Protein_structure"],
  ["protein-folding-and-denaturation", "Protein folding (Wikipedia)", "https://en.wikipedia.org/wiki/Protein_folding"],
  ["enzyme-catalysis-and-active-sites", "Active site (Wikipedia)", "https://en.wikipedia.org/wiki/Active_site"],
  ["michaelis-menten-kinetics", "Michaelis–Menten kinetics (Wikipedia)", "https://en.wikipedia.org/wiki/Michaelis%E2%80%93Menten_kinetics"],
  ["enzyme-inhibition", "Enzyme inhibitor (Wikipedia)", "https://en.wikipedia.org/wiki/Enzyme_inhibitor"],
  ["allosteric-and-cooperative-regulation", "Allosteric regulation (Wikipedia)", "https://en.wikipedia.org/wiki/Allosteric_regulation"],
  ["dna-replication", "DNA replication (Wikipedia)", "https://en.wikipedia.org/wiki/DNA_replication"],
  ["transcription", "Transcription (biology) (Wikipedia)", "https://en.wikipedia.org/wiki/Transcription_(biology)"],
  ["translation", "Translation (biology) (Wikipedia)", "https://en.wikipedia.org/wiki/Translation_(biology)"],
  ["prokaryotic-operons", "Lac operon (Wikipedia)", "https://en.wikipedia.org/wiki/Lac_operon"],
  ["hardy-weinberg-equilibrium", "Hardy–Weinberg principle (Wikipedia)", "https://en.wikipedia.org/wiki/Hardy%E2%80%93Weinberg_principle"],
  ["glycolysis", "Glycolysis (Wikipedia)", "https://en.wikipedia.org/wiki/Glycolysis"],
  ["citric-acid-cycle", "Citric acid cycle (Wikipedia)", "https://en.wikipedia.org/wiki/Citric_acid_cycle"],
  ["oxidative-phosphorylation", "Oxidative phosphorylation (Wikipedia)", "https://en.wikipedia.org/wiki/Oxidative_phosphorylation"],
  ["membrane-potential", "Membrane potential (Wikipedia)", "https://en.wikipedia.org/wiki/Membrane_potential"],
  ["neuron-structure-and-action-potential", "Action potential (Wikipedia)", "https://en.wikipedia.org/wiki/Action_potential"],
  ["dc-circuits-and-ohms-law", "Ohm's law (Wikipedia)", "https://en.wikipedia.org/wiki/Ohm%27s_law"],
  ["capacitors", "Capacitor (Wikipedia)", "https://en.wikipedia.org/wiki/Capacitor"],
  ["sound-and-the-doppler-effect", "Doppler effect (Wikipedia)", "https://en.wikipedia.org/wiki/Doppler_effect"],
  ["buffers-and-henderson-hasselbalch", "Henderson–Hasselbalch equation (Wikipedia)", "https://en.wikipedia.org/wiki/Henderson%E2%80%93Hasselbalch_equation"],
  ["titration", "Titration (Wikipedia)", "https://en.wikipedia.org/wiki/Titration"],
  ["chemical-equilibrium-and-le-chatelier", "Le Chatelier's principle (Wikipedia)", "https://en.wikipedia.org/wiki/Le_Chatelier%27s_principle"],
  ["classical-conditioning", "Classical conditioning (Wikipedia)", "https://en.wikipedia.org/wiki/Classical_conditioning"],
  ["operant-conditioning", "Operant conditioning (Wikipedia)", "https://en.wikipedia.org/wiki/Operant_conditioning"],
  ["memory", "Memory (Wikipedia)", "https://en.wikipedia.org/wiki/Memory"],
];
