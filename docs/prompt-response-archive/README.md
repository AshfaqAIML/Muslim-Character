# Web Platform Prompt and Response Archive

**Repository:** [AshfaqAIML/Muslim-Character](https://github.com/AshfaqAIML/Muslim-Character)  
**Archive location:** `docs/prompt-response-archive/`  
**Scope:** The website-planning prompt series (Prompts 1–3), not the separate curriculum-generation prompt files under `prompts/`.

## Why this archive exists

This directory preserves a durable record of what each website-planning prompt covered, the resulting documents, the project decisions made, and what remains unfinished. The full substantive deliverables are maintained in their canonical project-document locations and linked from each prompt record. They are not duplicated here, so there is one authoritative copy of each design document.

## How to interpret completeness

- **Deliverables complete** means the full resulting project documents for that prompt are present in the repository and linked in its record.
- **Verbatim chat transcript unavailable** means the original user prompt wording and/or the assistant's conversational response could not be recovered in full from the currently available project record. A reconstructed description is labelled as such; it must not be mistaken for a verbatim transcript.
- **Not started** means no completed deliverables should be inferred.

The archive does not fabricate missing chat text. Where the exact original prompt wording or raw conversational response is unavailable, the record says so explicitly. The canonical documents linked from the record are the complete saved project outputs.

## Prompt register

| Prompt | Subject | Deliverable status | Record |
|---|---|---|---|
| 1 | Project foundation and requirements | Complete; canonical output documents saved | [Prompt 1 record](./PROMPT-01-FOUNDATION.md) |
| 2 | Information architecture, sitemap and user journeys | Complete; canonical output documents saved | [Prompt 2 record](./PROMPT-02-INFORMATION-ARCHITECTURE.md) |
| 3 | Database design and application architecture | Not started; no completed response or deliverables | [Prompt 3 record](./PROMPT-03-DATA-ARCHITECTURE-PENDING.md) |

## Project-wide decisions and open items

See [DECISIONS-AND-OPEN-ITEMS.md](./DECISIONS-AND-OPEN-ITEMS.md) for the decisions that must carry forward, unresolved curriculum mapping, technical choices that remain provisional, and implementation constraints.

## Preservation rules for future prompts

1. Before starting a new prompt, read this archive, the current web-platform status file and all relevant canonical documents.
2. After completing a prompt, save its full resulting deliverable documents in their canonical locations, create or update a prompt record, and update the prompt register.
3. Record the exact prompt text when it is available. Do not label a paraphrase or reconstructed brief as the original prompt.
4. Record the response/deliverable status accurately. A plan or specification is not an implemented feature.
5. Record the commit SHA and date for each completed prompt.
6. Never silently change stable curriculum IDs, source policies, approved content, or decisions recorded by earlier prompts. Add an explicit decision record when a change is approved.
7. Keep unresolved items visible until the project owner resolves them.
