# Web Platform — Phased Development Roadmap

This roadmap sequences the website prompts and implementation work. A planning artifact or proposed design must never be reported as a shipped feature.

## Phase 1 — Project foundation and discovery
Inspect the repository, current curriculum, governance, tools and any application code. Establish the web charter, requirements, initial logical architecture, quality gates and status tracking. Confirm whether a dedicated web directory or separate repository is appropriate before scaffolding.

**Exit:** Repository and product constraints are documented; no conflict with current content, scholarly or safeguarding policies.

## Phase 2 — Information architecture and user journeys
Define the information model, sitemap, routes, navigation, page templates, user roles, access boundaries and major visitor/learner/editor/reviewer/admin journeys. Align all catalogue references with the current curriculum repository and record unresolved mapping decisions.

**Exit:** Public and private page types, route patterns, navigation and access boundaries are documented and accepted.

## Phase 3 — Data model and technical decisions
Define the database/domain model, content-block schema, role/permission matrix, content versioning, source-reference relations, publication workflow and required architecture decision records. Evaluate the application stack and hosting constraints before implementation.

**Exit:** Data model and major technical decisions are documented; migrations and access-control strategy are planned.

## Phase 4 — Brand system and public experience
Define design tokens, typography, RTL/LTR components and responsive interaction patterns. Implement the public shell, navigation, footer, homepage, about, mission, philosophy, school and pathway pages.

**Exit:** Coherent, responsive public pages pass initial accessibility, visual and route tests.

## Phase 5 — Catalogue, digital library and reader
Implement database-driven schools, pathways, courses, books, search/filtering, detail pages, library hierarchy and reading experience. Test long Urdu passages, Arabic diacritics and mixed-direction content.

**Exit:** Approved sample content can be discovered and read from structured records.

## Phase 6 — Identity and learner experience
Implement authentication, roles, permissions, learner dashboard, access grants, bookmarks and progress. Add guardian/educator views only after privacy, consent and permission rules are approved.

**Exit:** Critical role and learning flows pass end-to-end tests.

## Phase 7 — CMS and editorial governance
Build structured authoring, preview, content ordering, supported import/export, versions, reviewer assignment, decisions and publishing gates matching the repository's production workflow.

**Exit:** Editors can create content and reviewers can approve the exact version before publication.

## Phase 8 — Assessments and resources
Add quizzes, assignments, attempts, feedback, media management and certificates only where explicit completion criteria exist.

**Exit:** Assessment behaviour, permissions and data handling are tested.

## Phase 9 — Security, accessibility and production readiness
Run privacy/threat modelling (especially for minors), accessibility, performance and security testing. Verify backup/restore, monitoring, migrations, deployment and public/private indexing.

**Exit:** Release checklist passes and known limitations are documented.

## Delivery discipline
For each phase: inspect first, implement the smallest coherent increment, run tests, fix regressions, update documentation and report actual completion. Avoid placeholder pages masquerading as features.
