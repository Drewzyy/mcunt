---
id: c-viral-structure-and-life-cycles
concept: viral-structure-and-life-cycles
title: Viral Structure and Life Cycles
subject: bio
topic: 2B
aamc: [2B]
knowledge_type: concept
difficulty: 4
verification: drafted
provenance: tutor-generated
sources: ["OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/21-1-viral-evolution-morphology-and-classification", "OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/21-2-virus-infections-and-hosts", "OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/21-4-other-acellular-entities-prions-and-viroids", "https://en.wikipedia.org/wiki/Lysogenic_cycle"]
related: ["[[Prokaryotic Cell Structure]]", "[[Bacterial Growth and Genetics]]", "[[Lymphatic and Immune Systems]]", "[[Recombinant DNA and Biotechnology]]", "[[Transcription]]", "[[DNA Replication]]", "[[Translation]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Corrected lysogenic toxin list (botulinum only types C/D are phage-encoded; cholera via CTXphi); HBV wording corrected to capsid in cytoplasm (textbook, not source-checked)"
---
# Viral Structure and Life Cycles

## ELI5
A virus is a tiny package of genes inside a protein shell. It cannot make copies of itself, so it breaks into a cell and tricks it into building new viruses.

## What is actually happening
Viruses are obligate intracellular parasites: acellular particles (virions) with a nucleic acid genome (DNA or RNA, single- or double-stranded, linear or circular) enclosed in a protein capsid, and sometimes an envelope derived from host membrane with viral glycoproteins. They lack ribosomes and metabolism, so they use host machinery to replicate. Host range and tissue tropism depend on receptor matching between viral surface proteins and host cell receptors.

## MCAT-level detail
**Structure**: capsid (capsomere subunits; helical, icosahedral, or complex), genome, and sometimes envelope and enzymes carried in the virion (reverse transcriptase, integrase, RNA-dependent RNA polymerase). Naked (non-enveloped) viruses are generally more resistant to detergents/drying; enveloped viruses are inactivated by soap and alcohol and usually exit by budding.

**General steps**: attachment (adsorption), entry (injection for phage; endocytosis or membrane fusion for animal viruses), uncoating, genome replication and gene expression, assembly, release (lysis or budding).

**Bacteriophage cycles**
- Lytic (virulent): phage takes over, makes ~100s of progeny, host lyses. Fast.
- Lysogenic (temperate, e.g., lambda): phage DNA integrates into the host chromosome as a prophage and replicates passively with the host; a repressor (cI) keeps lytic genes off. Triggers (UV, DNA damage, stress) cause induction (excision) and a switch to the lytic cycle. Phage genomes can carry toxin genes (diphtheria toxin from phage beta, cholera toxin from phage CTXphi, botulinum toxin types C and D), which is called lysogenic conversion.

**Animal virus genome classes (Baltimore concept)**
| Genome | Replication point | Examples |
|---|---|---|
| dsDNA | host or viral DNA polymerase in nucleus (most) | herpes, adenovirus, HPV (poxviruses replicate in cytoplasm) |
| ssDNA | converted to dsDNA first | parvovirus |
| +ssRNA | genome serves directly as mRNA; the virus makes RdRp (RNA-dependent RNA polymerase) | poliovirus, SARS-CoV-2, hepatitis C, rhinovirus |
| -ssRNA | virion carries RdRp to make +strand mRNA first | influenza, measles, rabies, Ebola |
| dsRNA | virion RdRp | rotavirus |
| Retrovirus (+ssRNA with RT) | reverse transcriptase makes DNA, integrase inserts provirus into host genome | HIV, HTLV-1 |
| Pararetrovirus (partial dsDNA) | RNA intermediate (pregenomic RNA) reverse-transcribed inside the newly assembled capsid in the host cytoplasm | hepatitis B |

**HIV**: enveloped retrovirus; gp120 binds CD4 and a coreceptor (CCR5 or CXCR4) on helper T cells, macrophages; fusion (gp41); reverse transcription makes dsDNA that integrates (provirus); latent or productive; protease cleaves polyproteins for maturation; budding. Reverse transcriptase lacks proofreading, so mutations are frequent, aiding immune evasion and drug resistance; therapy uses combinations (RT inhibitors, protease inhibitors, integrase inhibitors, entry inhibitors). Depletion of CD4+ T cells causes AIDS.

**Evolution and immunity**: influenza undergoes antigenic drift (point mutations in hemagglutinin/neuraminidase) and antigenic shift (reassortment of the segmented genome between strains; pandemics). Vaccines produce adaptive immunity; antibiotics do not work on viruses. Oncogenic viruses: HPV (E6 inactivates p53, E7 inactivates Rb), HBV, EBV. Retroviruses can carry oncogenes (v-src).

**Non-viral agents**: viroids (naked circular RNA in plants), prions (misfolded protein, PrPSc, that converts normal PrPC; resists sterilization; causes spongiform encephalopathies such as Creutzfeldt-Jakob disease and BSE).

**Counting**: the plaque assay measures infectious particles (plaque-forming units); one-step growth curve shows eclipse (no infectious particles inside), latent, and burst phases.

## How passages test it
A one-step growth curve or a flow diagram of a lifecycle asks which stage a drug blocks. A passage shows an experiment in which labelled phage DNA (32P) enters cells but protein (35S) stays outside (Hershey-Chase), establishing DNA as genetic material. Genome type and enzymes: a -ssRNA virus requires a packaged polymerase; a +ssRNA virus's purified RNA is infectious. Questions on why HIV evolves resistance (error-prone RT), on why a lysogenic phage can confer toxin production, or on how an enveloped virus exits. Vaccines vs drug targets.

## Traps and misconceptions
- "Viruses are living cells." Acellular; no independent metabolism.
- "All RNA viruses use reverse transcriptase." Only retroviruses.
- "Retrovirus RNA is copied directly into RNA progeny." It goes RNA to DNA (RT) to integration; progeny RNA is transcribed by host RNA polymerase II.
- "Antibiotics treat viral infections." They do not.
- "Lysogenic phage does nothing." The prophage replicates with the host and can switch to lytic.
- "Budding always kills the host cell immediately." Often a chronic production.

## Memory hook
"Plus-strand = ready to read (mRNA already); minus-strand = needs a translator (carries its own RdRp)". Lytic = "Let it burst"; Lysogenic = "Lay low, stay inside".

## Retrieval check
> [!question]- Retrieval check
> 1. Why can purified +ssRNA virus genome infect a cell but purified -ssRNA genome cannot? **A:** +RNA acts as mRNA; -RNA needs the packaged RdRp to make mRNA.
> 2. What enzyme integrates HIV cDNA into the host chromosome? **A:** Integrase.
> 3. What triggers a prophage to enter the lytic cycle? **A:** Induction by stress such as UV or DNA damage, inactivating the repressor and excising the prophage.

## Connections
[[Prokaryotic Cell Structure]] · [[Bacterial Growth and Genetics]] · [[Lymphatic and Immune Systems]] · [[Recombinant DNA and Biotechnology]] · [[Transcription]] · [[DNA Replication]] · [[Translation]]
