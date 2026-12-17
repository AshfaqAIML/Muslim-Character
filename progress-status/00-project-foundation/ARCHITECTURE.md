# Project Architecture

## Architecture intent

This document defines the conceptual architecture for the curriculum and publishing work. The repository also contains an active web application in `website/`; its implementation architecture is documented separately under `progress-status/00-project-foundation/platform/`. The content model below separates curriculum metadata, authored manuscripts, primary-source evidence, pedagogy, review records, visual assets and publication outputs so digital delivery can reuse content without mixing draft and approved material.

## Conceptual layers

```mermaid
flowchart TB
    A[Project governance and charter] --> B[Curriculum catalogue]
    B --> C[Courses and learner pathways]
    C --> D[Book manuscripts and lessons]
    E[Reference register] --> D
    F[Templates and editorial standards] --> D
    D --> G[Scholarly review]
    G --> H[Education, language and safeguarding review]
    H --> I[Approved content release]
    I --> J[DOCX / PDF / future web and mobile]
    K[Assessments and workbooks] --> C
    K --> I
```

## Repository domains

| Domain | Location | Responsibility |
|---|---|---|
| Governance | `progress-status/00-project-foundation/`, `progress-status/07-governance-and-safeguarding/` | Mission, decisions, roles, standards and release criteria |
| Curriculum | `progress-status/01-curriculum-architecture/` | School taxonomy, book catalogue, outcomes and learner pathways |
| Manuscripts | `progress-status/02-books-and-learning-content/` | Draft and approved educational content |
| Evidence | `progress-status/03-scholarly-research-and-references/` | Source register, citation metadata and verification records |
| Authoring | `progress-status/04-teaching-and-generation-toolkit/` | Repeatable book, chapter, audit and AI-assistance workflows |
| Assessment | `progress-status/05-assessment-and-quality-assurance/` | Quizzes, cases, projects and exam blueprints |
| Assets | `progress-status/06-publishing-and-production/assets/` | Artwork, diagrams, attribution and usage notes |
| Publication | `progress-status/06-publishing-and-production/` | DOCX/PDF build outputs and release checklists |
| Management | `progress-status/08-project-management/`, `progress-status/09-progress-tracking/` | Roadmap, milestone status, risk and decision logs |

## Content object model

### Programme

A programme has an identifier, title, mission, audience, language policy, scholarly orientation, owner, version and release state.

### School

A school groups related subjects (A–E). It has a rationale, scope, prerequisites and expected outcomes.

### Course / book

Every book receives a stable course ID (e.g. `A01`) and metadata: title, school, learner level, target age, prerequisites, estimated study time, outcomes, chapter map, primary sources, review state and version.

### Chapter

Each chapter includes learning objectives, key terms, structured explanation, primary evidence, context, examples, modern application, misconceptions, summary, reflection and assessment.

### Reference

A reference is an independently tracked source record. Manuscripts cite a stable reference ID in addition to human-readable citation text. A reference can have multiple editions, translations, gradings or scholarly notes; these must not be collapsed into one ambiguous record.

### Review

A review record includes reviewer identity/qualification, scope, date, decision, findings, corrections and the exact manuscript version reviewed. Different review types (scholarly, educational, language, safeguarding, production) remain distinct.

### Release

A release identifies the exact book version, source register snapshot, review records, output files, errata and publication date. Only approved release artifacts may be placed in the public publication area.

## Content lifecycle

`planned → outline-approved → draft → source-check → scholarly-review → educational-review → language-review → safeguarding-review → production-check → approved → published → revised/withdrawn`

A manuscript may return to an earlier state after a substantive correction. `approved` requires documented human sign-off; automated checks are supporting evidence only.

## Naming and identifiers

- School IDs: `A` through `E`.
- Book IDs: `A01`, `B03`, `C10`, etc.; do not recycle IDs.
- Chapter IDs: `<BOOK-ID>-CH-<NN>`.
- Reference IDs: `QUR-`, `HAD-`, `TAF-`, `FIQ-`, `SEA-`, `HIS-`, `SCH-`, `RES-` plus a unique suffix.
- Review IDs: `<BOOK-ID>-REV-<TYPE>-<VERSION>`.
- Release tags: `book/<BOOK-ID>/vMAJOR.MINOR.PATCH` when publication begins.

## Source and manuscript separation

Do not copy an unverified citation from one book into another without checking it. Keep source metadata in the reference register and add reference IDs in chapter drafts. A citation checker may find missing IDs or malformed metadata, but cannot determine the correctness of a religious interpretation by itself.

## Future digital platform boundary

A future website or app may provide search, reading progress, quizzes, learner profiles, teacher tools and downloadable resources. It must consume reviewed content only, display review status and source details, support Urdu/Arabic RTL, avoid public user data exposure, and include age-appropriate privacy controls. No specific technology stack is mandated at this stage.

## Architecture decisions

1. Content-first repository before building a full platform.
2. One canonical Markdown source per manuscript; generated DOCX/PDF are release artifacts.
3. Stable IDs for books, chapters, references and reviews.
4. Separate human review gates for religious, educational, linguistic and safeguarding quality.
5. Do not publish drafts as approved resources.
6. Preserve historical versions and issue transparent errata.
