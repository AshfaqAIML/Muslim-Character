# Web Platform — Product Requirements

## Purpose
Translate the existing Muslim Character / The Muslim Generation educational programme into a future web platform. This is a requirements baseline, not evidence that features already exist.

## Functional requirements

### Public experience
- Present mission, philosophy, schools and learner pathways.
- Browse published courses and books; clearly label planned, forthcoming and available content.
- Provide responsive navigation, FAQ, contact and search-engine metadata for public approved pages.

### Catalogue and discovery
- Browse five schools and applicable learner pathways.
- Search and filter schools, courses, books and resources.
- Show course objectives, audience, prerequisites, language, structure and availability.
- Avoid fabricated records and misleading completion indicators.

### Digital library and reader
- Organise material using the flexible programme/school/course/book/chapter/lesson hierarchy.
- Render structured content blocks and references.
- Provide table of contents, chapter navigation, font-size and reading-width controls, bookmarks and reading progress.
- Support Urdu RTL, Arabic and English LTR, including mixed-direction passages.
- Provide accessible print views and permitted downloads.

### Learning
- Support controlled enrolment or access assignment.
- Track course, book, chapter and lesson progress.
- Support quizzes, true/false, short answer, matching and assignments.
- Record attempts, results and educator feedback.
- Issue certificates only when explicit completion criteria are configured.

### Accounts and roles
- Secure registration, login, recovery and session management.
- Enforce server-side role-based access.
- Support learners, guardians, educators, editors, scholarly reviewers and administrators.
- For minors, minimise data and require appropriate guardian safeguards.
- No open social feeds, public child profiles or unrestricted messaging.

### CMS and editorial workflow
- Create and reorder schools, courses, pathways, books, volumes, units, chapters and lessons.
- Author structured blocks and source references.
- Save drafts, preview, submit for review, request changes, approve and publish.
- Maintain version history and audit trail.
- Import/export supported Markdown or JSON without losing RTL text, tables or citations.
- Require human review records for relevant publishing gates.

### Administration
- Manage roles, permissions, catalogue, users, media and configuration.
- Provide useful operational reports without scoring spiritual worth.
- Record consequential administrative actions and provide backup/recovery procedures.

## Non-functional requirements
- Responsive phone, tablet and desktop layouts.
- WCAG 2.2 AA target where feasible.
- Reliable RTL/LTR and multilingual typography.
- Secure authentication, server-side authorisation, validation and rate limiting.
- Safe file uploads and media delivery.
- Maintainable architecture, documented migrations and automated tests.
- Private dashboards and drafts must not be publicly indexed.
- Meaningful loading, empty, error and offline states.

## Initial acceptance criteria
1. A visitor can discover a school, pathway, course and published book.
2. A learner can open a permitted book, navigate chapters and resume reading.
3. An editor can create a book and add structured chapters without code edits.
4. A reviewer can record a decision against a specific content version.
5. Required review gates prevent accidental publication.
6. Arabic and Urdu samples render correctly on desktop and mobile.
7. Learner data and administrative functions are inaccessible to unauthorised roles.
8. Setup, deployment, backup and recovery are documented.

## First-release non-goals
Native mobile apps, unmoderated social features, AI fatwa or autonomous religious approval, payments unless separately approved, live streaming and custom video hosting unless justified.