# Prompt 2 — Information Architecture, Sitemap and User Journeys

**Status:** <span style="color:green">Deliverables complete</span>  
**Primary completion commit:** [`56f2801`](https://github.com/AshfaqAIML/Muslim-Character/commit/56f2801a39e701fa5f0d1651608f092d55b0ba62)  
**Subsequent visual-reference addendum:** [`36e706c`](https://github.com/AshfaqAIML/Muslim-Character/commit/36e706c5594b8974ec807fa0725f9366646697e5)  
**Latest visual-asset mapping refinement:** [`70ea1ea`](https://github.com/AshfaqAIML/Muslim-Character/commit/70ea1ea7c3a3e85d2bdae7edbf1ddc4ed088f778)

## Prompt scope

The available project record identifies Prompt 2 as the information-architecture task: define the platform's information model, audiences and access boundaries; specify public and private areas, route conventions, sitemap, navigation and page templates; and document the journeys of visitors, learners, guardians, educators, editors, scholarly reviewers and administrators.

**Prompt-text fidelity:** The exact original user-supplied Prompt 2 wording is not present in the currently accessible conversation record. The description above is reconstructed from the resulting documents and commit history. It is not represented as a verbatim copy of the original prompt.

## Complete saved deliverables

The full Prompt 2 deliverables are preserved in these canonical repository files:

1. [Web Platform Information Architecture](../WEB_PLATFORM_INFORMATION_ARCHITECTURE.md) — principles, content entities, audience and access model, product areas, publication states, language model, search boundaries and acceptance criteria.
2. [Sitemap and Navigation Specification](../WEB_PLATFORM_SITEMAP.md) — route conventions, public pages, authentication routes, learner area, optional family/educator areas, administration routes, navigation and page-template requirements.
3. [User Journeys](../WEB_PLATFORM_USER_JOURNEYS.md) — end-to-end flows for visitors, learners, young learners with guardians, guardians, educators, content editors, scholarly reviewers, administrators and search users.
4. [Roadmap](../WEB_PLATFORM_ROADMAP.md) — updated phase sequence, including the data-model and technical-decision phase before implementation.
5. [Web Platform Status](../../project-management/web-platform-status.md) — completion record, unresolved items and next action.

The [CHANGELOG](../../CHANGELOG.md) records the Prompt 2 documentation addition and its scope.

## Subsequent visual-reference addendum

The following work was added after the initial Prompt 2 commit. It is included here as a clearly separated follow-up, not misrepresented as part of the original Prompt 2 commit:

- [Visual Asset Guide](../WEB_PLATFORM_VISUAL_ASSET_GUIDE.md) maps visual treatment and image placement for the homepage, five schools, learner pathways, catalogue, digital library, Arabic/Urdu reader, learner dashboard and CMS.
- The repository contains the mapped image paths [homepage hero](../../assets/images/reference-previews/homepage-hero.jpg) and [project overview](../../assets/images/reference-previews/project-overview.jpg). These paths reuse the corresponding existing optimized JPG blobs.
- The project overview graphic is an internal mood-board only. Its small embedded text is not authoritative curriculum or product content.
- The guide does not claim that every design screenshot or visual preview shown in the planning conversation was exported to the repository.

## Important decisions and constraints recorded

### Information and access model
- The platform is a delivery channel for approved educational material, not a separate curriculum authority.
- Public visitors, learners, guardians, educators, editors, scholarly reviewers and administrators have distinct access boundaries.
- Learner, family, review and draft information must not leak into public pages or public search.
- Guardian and educator areas are optional and must not be enabled before relationships, consent and permissions are defined.

### Curriculum integrity
- The current repository catalogue defines A01 as “Why Am I Here? Understanding the Purpose of Human Life” and A02 as “Knowing Allah: The Creator, His Attributes and His Mercy”.
- Earlier project discussion used A01 for Knowing Allah and referred to YE-01 — میرا پہلا سفر: اللہ تعالیٰ کی معرفت.
- This mismatch is explicitly documented. Stable IDs must not be silently reassigned; the curriculum owner must resolve the mapping.

### Publication and languages
- Public catalogue availability is distinct from editorial workflow state.
- Planned, draft, reviewed, approved and published material must not be presented as interchangeable.
- Urdu is the primary instructional language, Arabic is used for original religious texts and selected learning content, and English is supporting.
- Interface locale, content language, source language and translation attribution are separate data concepts.
- Arabic/Urdu reading must use real accessible text with correct RTL handling, not screenshots.

### Product implementation boundary
Prompt 2 produced specifications, not a functioning website. Routes, dashboards, authentication, search, CMS and LMS features described in the documents are requirements for later implementation, not verified shipped features.

## Response preservation

- **Complete substantive deliverables:** Saved in the canonical documents listed above.
- **Raw assistant chat response, word for word:** Not available in the currently accessible project record; it has not been reconstructed as a transcript.
- **Original prompt text, word for word:** Not available in the currently accessible project record.
- **Archive representation:** This record provides a durable, traceable index to the complete resulting documents and separates the later visual-reference addendum from the initial Prompt 2 work.
