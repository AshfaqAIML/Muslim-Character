# Web Platform — Phased Development Roadmap

This is a proposed sequence. A planned phase must never be reported as complete before implementation and verification.

## Phase 1 — Discovery and foundation
Inspect the repository, current policies, tools and any application code. Confirm whether a dedicated `web/` folder or separate repository is appropriate. Approve the web charter, requirements, architecture, technical decisions, environment and quality gates.

**Exit:** agreed scope and architecture with no conflict against existing content governance.

## Phase 2 — Design system and public experience
Define brand tokens, typography and components. Implement responsive shell, navigation, footer, homepage, about, mission, philosophy, school and pathway pages. Add accessible states and SEO foundations.

**Exit:** coherent responsive public pages with tests.

## Phase 3 — Catalogue and digital library
Implement database-driven schools, pathways, courses and books; search/filtering; detail pages; library hierarchy and reader. Test long Urdu passages, Arabic diacritics and mixed-direction content.

**Exit:** reviewed sample content can be browsed and read from structured records.

## Phase 4 — Identity and learner experience
Implement secure accounts, roles and permissions; learner dashboard; course access; bookmarks and progress. Add guardian/educator features only after privacy and permissions are specified.

**Exit:** critical role and learning flows pass end-to-end tests.

## Phase 5 — CMS and governance
Build structured editor, preview, ordering and import/export. Add versions, reviewer assignment, decisions and publish gates matching the repository workflow.

**Exit:** editors can create content and reviewers can approve the exact version before publication.

## Phase 6 — Assessments and resources
Add quizzes, assignments, attempts, feedback, media management and appropriately configured certificates.

**Exit:** assessment alignment and access permissions are tested.

## Phase 7 — Security, accessibility and production readiness
Run privacy/threat modelling (especially for minors), accessibility, performance and security tests. Verify backup/restore, monitoring, migrations, deployment and public/private indexing.

**Exit:** release checklist passes and limitations are documented.

## Delivery discipline
For each phase: inspect first, implement the smallest coherent increment, run tests, fix regressions, update documentation and report actual completion. Avoid placeholder pages masquerading as features.