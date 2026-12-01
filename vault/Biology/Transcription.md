---
id: c-transcription
concept: transcription
title: Transcription
subject: bio
topic: 1B
aamc: [1B]
knowledge_type: concept
difficulty: 4
verification: verified
provenance: tutor-generated
sources: ["OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/15-2-prokaryotic-transcription", "OpenStax, Biology 2e, https://openstax.org/books/biology-2e/pages/15-3-eukaryotic-transcription"]
related: ["[[DNA Replication]]", "[[RNA Processing in Eukaryotes]]", "[[Prokaryotic Operons]]", "[[Eukaryotic Gene Regulation]]", "[[Translation]]", "[[Nucleic Acid Structure]]"]
last_reviewed: 2026-12-01
reviewed: 2026-12-02
reviewer_notes: "Full pass; template->RNA examples recomputed; no errors"
---
# Transcription

## ELI5
Transcription is photocopying one recipe (a gene) from the giant cookbook (DNA) into a small, disposable note (mRNA) that can leave the library and go to the kitchen.

## What is actually happening
RNA polymerase reads the template (antisense) strand 3' to 5' and builds RNA 5' to 3'. The RNA is therefore identical in sequence to the coding (sense) strand, with U in place of T. Unlike DNA polymerase, RNA polymerase needs no primer. Only one strand of a gene is transcribed, and different genes can use different strands.

Three stages: initiation (polymerase binds the promoter and opens a transcription bubble), elongation (adds ribonucleotides, ~40-50 nt/s in bacteria), and termination.

## MCAT-level detail
**Prokaryotes**: one RNA polymerase (core enzyme alpha2 beta beta' omega). The sigma factor lets the holoenzyme recognize promoter elements at -10 (Pribnow box, TATAAT) and -35 (TTGACA), then dissociates after initiation. Different sigma factors turn on different gene sets (heat shock, sporulation). Termination: rho-dependent (rho helicase protein chases the polymerase) or rho-independent (GC-rich hairpin followed by a run of U's destabilizes the complex). Transcription and translation are coupled in the cytoplasm; mRNA is polycistronic (several genes per message).

**Eukaryotes**: three polymerases.
| Polymerase | Product |
|---|---|
| RNA Pol I | most rRNA (28S, 18S, 5.8S) in nucleolus |
| RNA Pol II | mRNA, most snRNA, miRNA (inhibited by alpha-amanitin from Amanita phalloides) |
| RNA Pol III | tRNA, 5S rRNA |
- Pol II needs general transcription factors (TFIID binds the TATA box via TBP at about -25), forming the preinitiation complex. Enhancers and silencers can be far away and act through activators, repressors, and the Mediator complex. Transcription occurs in the nucleus; mRNA is monocistronic and is processed before export.
- RNA polymerase has no proofreading as robust as DNA polymerase; error rate ~1 in 10^4-10^5. Acceptable because mRNAs are disposable.
- Direction convention: upstream is toward the 5' end of the coding strand (negative numbers); +1 is the first transcribed base.
- Rifampin inhibits bacterial RNA polymerase (basis of TB therapy); alpha-amanitin inhibits eukaryotic Pol II (and III at higher doses); actinomycin D intercalates DNA and blocks elongation.
- Given a template strand 3'-TACGGT-5', RNA is 5'-AUGCCA-3' (complement and antiparallel), the same as the coding strand 5'-ATGCCA-3' with U for T.

## How passages test it
A question gives a DNA template strand and asks for the mRNA sequence and its direction. A promoter-mutation figure shows reporter expression falling when the TATA box is altered. Drug scenarios (rifampin vs alpha-amanitin) test prokaryote/eukaryote differences. A passage may describe a mutated sigma factor, a deleted terminator hairpin, or a rho knockout and ask about downstream read-through.

## Traps and misconceptions
- "RNA is a copy of the template strand." It is complementary to the template and identical to the coding strand.
- "RNA polymerase needs a primer." No.
- "Eukaryotic RNA Pol II recognizes the promoter alone." It needs general transcription factors.
- "mRNA is translated in the nucleus in eukaryotes." Separation of transcription and translation is a key eukaryote feature.
- Sigma factor stays on the polymerase all the time. It leaves after initiation.

## Memory hook
Pol I, II, III: the "1-2-3" of RNA is r (ribosome factory), m (messages), t (transfer) in order: rRNA, mRNA, tRNA. Sigma is the "security guard" that shows polymerase to the promoter door, then goes home.

## Retrieval check
> [!question]- Retrieval check
> 1. Template strand is 3'-ATGC-5'. What is the RNA? **A:** 5'-UACG-3'.
> 2. Which polymerase makes eukaryotic mRNA and is blocked by alpha-amanitin? **A:** RNA polymerase II.
> 3. What does sigma factor do? **A:** Directs bacterial RNA polymerase to the promoter (-10, -35) for initiation, then dissociates.

## Connections
[[DNA Replication]] · [[RNA Processing in Eukaryotes]] · [[Prokaryotic Operons]] · [[Eukaryotic Gene Regulation]] · [[Translation]] · [[Nucleic Acid Structure]]
