# Web Platform Charter — The Muslim Generation

**Status:** Proposed digital-platform foundation. This is planning documentation, not a claim that a website or LMS has been implemented.

## Vision
Create a premium, accessible, Urdu-first Islamic education platform that can progressively host the project's five schools, learner pathways, courses, books, lessons, resources and assessments. It should serve public visitors, learners, families, educators, editors, scholarly reviewers and administrators.

## Alignment with the existing repository
The repository is currently a content-first curriculum and publishing workspace. Its existing project charter, curriculum catalogue, source-verification policy, scholarly framework, safeguarding policy and production workflow remain authoritative. The platform is a future delivery channel for reviewed content; it must not silently change curriculum decisions, invent courses or present drafts as scholar-approved.

The catalogue is proposed and may evolve. Schools, courses, pathways, books and lessons must be editable data, not hardcoded into page components.

## Audiences and roles
- Public visitor: explore mission, schools, pathways and published catalogue.
- Learner: access permitted courses, read lessons, save bookmarks and complete assessments.
- Parent/guardian: use appropriate oversight features where consent and account relationships are configured.
- Educator: manage assigned activities and view authorised learner progress.
- Content editor: draft and organise content.
- Scholarly reviewer: review religious source material and record decisions within their expertise.
- Administrator/super administrator: manage catalogue, users, publishing and system settings.

Apply least-privilege permissions. Child accounts require privacy-by-design, appropriate guardian involvement and minimal data collection. Do not build unrestricted child-to-child messaging or behavioural advertising.

## Core product areas
1. Public institutional website: Home, About, Mission, Philosophy, Schools, Pathways, Catalogue, Library, FAQ and Contact.
2. Discovery: searchable schools, pathways, courses, books and published resources.
3. Digital library: books, volumes, units, chapters, lessons and downloads.
4. Reader: Urdu/Arabic/English rendering, RTL/LTR, navigation, progress, bookmarks and print-friendly views.
5. Learning: controlled enrolment/access, lesson completion, quizzes, assignments and progress.
6. User areas: learner dashboard and appropriate guardian/educator views.
7. CMS: structured authoring, preview, draft management, review routing, approval, publication and version history.
8. Scholarly evidence: Quran, Hadith and scholarly-source metadata with explicit verification status.
9. Administration: users, roles, catalogue, media, reports, settings and audit records.

Deliver features in phases. Do not create empty or fake dashboards just to claim feature coverage.

## Content model
Support a flexible hierarchy: Programme → School → Course → Learner Pathway → Book → Volume → Unit → Chapter → Lesson → Content Blocks. Some courses omit levels. Content blocks may include headings, paragraphs, lists, tables, Arabic quotations, Urdu/English translations, Quran/Hadith references, vocabulary, examples, stories, activities, reflection, images, audio, video and assessment items.

Store structured content and source metadata separately. Preserve source wording and translation attribution. Draft, review and published versions must remain distinguishable.

## Language and accessibility
Urdu is primary; Arabic is used for original source texts and selected learning materials; English is supporting. Implement true RTL/LTR, mixed-direction content, Arabic shaping and diacritics, reliable Urdu typography and responsive reading. Do not assume every resource exists in every language. Target WCAG 2.2 AA where feasible, including keyboard support, visible focus, semantic structure, contrast, text scaling and reduced motion.

## Design direction
Premium, calm, intellectual, welcoming and contemporary, with restrained Islamic visual references. Use editorial typography, generous spacing, purposeful illustration, consistent tokens and considered motion. Avoid generic LMS templates, excessive ornamentation, clutter, decorative gradients and repetitive card grids. Readability and function outrank spectacle.

## Technical decision policy
The stack is not frozen. Inspect the repository and deployment constraints before choosing. Candidate options may include Next.js/React, TypeScript, Tailwind CSS, accessible component primitives, PostgreSQL, a maintained ORM/authentication solution and S3-compatible media storage. Record major choices and trade-offs in ADRs before adding dependencies.

Keep UI, domain logic, data access and integrations modular. Use server-side authorisation, validation, safe migrations, automated tests, observability and documented deployment configuration. Never commit secrets.

## Content governance
Reflect the existing lifecycle: planned → draft → source check → scholarly review → educational review → language review → safeguarding review → production check → approved → published → revised/withdrawn. CMS status alone is not proof of religious correctness. Approval requires named human reviewers and records tied to the exact content version.

## Scope and success
This phase establishes requirements and architecture only. Later phases may implement the UI, backend, CMS, learner features and deployment. Success means data-driven catalogue, correct multilingual reading, clear draft/published distinction, server-enforced permissions, CMS extensibility, tested critical flows and documented security/privacy/release procedures.