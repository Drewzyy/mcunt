---
id: research-agent-brief
title: Research agent brief
knowledge_type: agent_research_report
verification: n/a
---
# Research agent brief (shared by all MCAT Ascend research agents)

You are writing permanent study notes for one student preparing for the MCAT (exam Feb 12, 2027, target 528). These notes are read by the student in Obsidian and retrieved by the app's AI tutor. **Scientific accuracy beats everything.** A wrong note is worse than no note.

## Where to write
- Repo vault: `/home/user/mcunt/vault/<Folder>/<Concept Name>.md` (Folder given in your assignment).
- File name = the concept name in Title Case (keep the colon-free form; replace `:` with ` -`).
- **Never overwrite an existing file.** If it exists, leave it and move on (list it in your report as "already existed").
- Do not touch anything outside `vault/`. Do not commit.

## Required frontmatter (exactly these keys)
```
---
id: c-<concept slug>
concept: <concept slug exactly as given>
title: <Concept Name>
subject: <subject id given>
topic: <AAMC category id, e.g. 1A>
aamc: [<category id>]
knowledge_type: concept
difficulty: <1-5 for MCAT>
verification: drafted
provenance: tutor-generated
sources: ["<Author/Org, Title, URL or edition>", ...]
related: ["[[Other Concept Name]]", ...]
last_reviewed: 2026-12-01
---
```
`verification` must be `drafted`. Only an independent reviewer may mark `verified`.

## Required sections, in this order
1. `## ELI5`: 2–4 sentences a 12-year-old gets.
2. `## What is actually happening`: the real mechanism in plain language.
3. `## MCAT-level detail`: equations (with units and when they apply), mechanisms, exceptions, numbers worth knowing. Tables welcome.
4. `## How passages test it`: concrete experimental setups, figure types, and the reasoning step the MCAT targets. Write ORIGINAL descriptions; never copy or paraphrase any AAMC, UWorld, Kaplan, Blueprint, Jack Westin or other proprietary question.
5. `## Traps and misconceptions`: specific wrong beliefs and why each is wrong.
6. `## Memory hook`: a memorable, slightly funny, **scientifically accurate** mnemonic or image.
7. `## Retrieval check`: 3 short questions with answers in a collapsed callout:
   ```
   > [!question]- Retrieval check
   > 1. Q … **A:** …
   ```
8. `## Connections`: `[[Wiki Links]]` to related concept notes (use concept names from the curriculum list in `server/engine/curriculum.js` so links resolve), including cross-subject links.

Length: substantive. Typically 500–1200 words. Depth over padding.

## Research rules
- Use web search and fetch real pages. Prefer: OpenStax (Biology 2e, Chemistry 2e, Organic Chemistry, Psychology 2e, Introduction to Sociology 3e, University Physics), LibreTexts, NCBI Bookshelf / StatPearls, Khan Academy MCAT, AAMC's published content outline and official guidance, university course pages, primary literature for psych/soc studies.
- Cite only sources you actually opened. Put real URLs in `sources`.
- Where textbooks disagree or the MCAT uses a simplification (e.g. ATP yield per glucose, 30–32 vs 36–38), say so explicitly and state which convention the MCAT expects and why.
- Use correct units, signs, and conventions. Double-check every equation.
- Do not copy prose. Write in your own words.

## When done, write a report
`/home/user/mcunt/vault/Research/Agent Report - <your group>.md` with: concepts written, files that already existed, sources consulted, any claims you were unsure of (be specific), and gaps you'd research next. Then reply with a 5-line summary.
