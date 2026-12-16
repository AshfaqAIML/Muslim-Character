# Web Platform — Decisions and Open Items

This file consolidates the project constraints and unresolved decisions that must be carried forward between website-planning prompts. It is a continuity record, not a replacement for the canonical policy, curriculum or architecture documents.

## Decisions and constraints already recorded

### Curriculum remains authoritative
The existing curriculum catalogue, stable identifiers, learner pathways, scholarly framework, source-verification policy, safeguarding policy and production workflow remain the source of truth. The website must not invent or silently redefine curriculum content.

### A01/A02 mapping discrepancy — unresolved
- Current repository catalogue: A01 — “Why Am I Here? Understanding the Purpose of Human Life”.
- Current repository catalogue: A02 — “Knowing Allah: The Creator, His Attributes and His Mercy”.
- Earlier conversation used A01 for Knowing Allah and referred to YE-01 — میرا پہلا سفر: اللہ تعالیٰ کی معرفت.
- **Rule:** Do not silently reassign IDs or load the earlier mapping as canonical. Obtain an explicit curriculum-owner decision and record it.

### Content-first, publication-aware system
- The web platform delivers approved content; it is not an independent curriculum authority.
- Planned catalogue entries are not completed books or courses.
- Public availability and editorial workflow state are separate dimensions.
- A status in the CMS is not proof of religious correctness.
- Relevant approvals require named human reviewers and records tied to the exact content version.

### Language and reader
- Urdu is the primary instructional language.
- Arabic is used for original religious texts and selected learning material.
- English is supporting.
- Interface language, content language, source language and translation attribution must be modelled separately.
- Arabic and Urdu must be rendered as selectable, accessible text with correct RTL and mixed-direction handling.

### Access and safeguarding
- Public visitors, learners, guardians, educators, editors, scholarly reviewers and administrators have distinct permissions.
- Access control must be enforced on the server, not only by hiding UI.
- Guardian and educator features remain optional until relationship, consent, privacy and permissions are designed and approved.
- Never expose learner identities, private submissions, family information, drafts or reviewer discussions through public routes, metadata or search.

### Technical choices remain provisional
The initial architecture lists possible technologies for evaluation. It does not approve or freeze a stack. Repository constraints, deployment needs, cost, supportability, security and compatibility must be evaluated and significant decisions recorded as ADRs before implementation.

### Visual asset rules
- The scholar-library artwork is the homepage hero reference.
- The project overview infographic is an internal mood-board only; small embedded text is not authoritative.
- Course and book imagery should come from the relevant approved course artwork or book cover.
- Arabic/Urdu reader, learner dashboard and CMS must be implemented as real accessible interfaces, not static screenshots.
- Do not claim every visual preview from the planning conversation has been exported or committed.

## Open items

| Item | Status | Required action |
|---|---|---|
| A01/A02 course-to-book mapping | Open | Curriculum owner to confirm canonical relationship; retain stable IDs until then. |
| Web application placement | Open | Decide dedicated web directory versus separate repository after inspecting project/deployment constraints. |
| Framework/database/authentication/storage | Open | Evaluate and record decisions through ADRs in Prompt 3. |
| Canonical domain and final public brand details | Open | Confirm before production configuration. |
| Exact enrolment and access policy | Open | Define public, assigned and self-enrolment rules. |
| Guardian/educator functionality | Deferred | Design consent, verified relationships, permissions and safeguarding first. |
| Implementation and deployment | Not started in this planning phase | Begin only after architecture and scope are reviewed. |

## Carry-forward rule

Before any future prompt or implementation phase, review this file together with:
- [Project Charter](../WEB_PLATFORM_CHARTER.md)
- [Product Requirements](../WEB_PLATFORM_REQUIREMENTS.md)
- [Initial Architecture](../WEB_PLATFORM_ARCHITECTURE.md)
- [Information Architecture](../WEB_PLATFORM_INFORMATION_ARCHITECTURE.md)
- [Sitemap](../WEB_PLATFORM_SITEMAP.md)
- [User Journeys](../WEB_PLATFORM_USER_JOURNEYS.md)
- [Visual Asset Guide](../WEB_PLATFORM_VISUAL_ASSET_GUIDE.md)
- [Web Platform Status](../../project-management/web-platform-status.md)
