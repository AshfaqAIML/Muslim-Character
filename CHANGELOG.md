# Changelog

All notable project changes will be recorded here.

## Unreleased — Phase 6: catalogue, course pages and learning resources
- Seeded the full 36-course catalogue as PLANNED entries, extracted verbatim from the preserved curriculum documents (Part VI central course index titles; Prompt 4 Part XIII course-to-pathway mapping; 145 mappings). No chapters, lessons or religious content were seeded.
- Added database-driven course detail pages `/courses/[course]` with honest "In preparation" states, catalogue search and filtering (school, pathway, language, status) as a no-JS GET form, and the learning resources page `/resources` with a type filter and honest empty state.
- Rendered the Prophetic honorific (ﷺ) with the Arabic typeface wherever it appears in Latin prose.
- Seed hardened: publishing status is set on create only, so reseeding can never revert CMS publishing decisions.
- Verified with `scripts/verify-phase6.ts` (50 routes, 36 course pages, 61 internal links) plus a VLM visual audit; defects found during the audit were fixed and re-verified.
- The A01/A02 course-mapping discrepancy remains visible and unresolved, pending the curriculum owner.

## Unreleased — Confirmed visual reference assets
- Located the Sunlit Islamic Scholars' Library and Muslim-Character project overview artworks in the user's Library.
- Added stable `assets/images/reference-previews/` paths that reuse the existing optimized repository JPG blobs.
- Updated the visual asset guide with exact placements and rules for homepage, schools, pathways, course catalogue, library, reader, learner dashboard and CMS.
- Clarified that the project overview infographic is an internal mood-board, not authoritative live curriculum content.
- No duplicate binary image data was added; the canonical paths reuse existing Git blobs.

## Unreleased — Web platform information architecture
- Added information architecture, public/private sitemap, navigation, page templates and user journeys.
- Recorded the A01/A02 mapping discrepancy for curriculum-owner confirmation.
- No website UI, backend, CMS, authentication or LMS feature is claimed by these planning documents.

## Unreleased — Web platform foundation planning
- Added proposed platform charter, requirements, logical architecture, phased roadmap, ADR index and status record.
- No application code or production deployment is claimed.

## 0.1.0 — Foundation package
- Established project README, vision and programme scope.
- Added five-school proposed curriculum catalogue.
- Added architecture, learner pathways, scholarly and source verification policies.
- Added editorial, assessment, safeguarding and production standards.
- Added 10-prompt project library.
- Added family-series and role-model collection plans.
- Added project management roadmap, milestones, risks and status dashboard.
- Added two original illustrative visual assets.

This is a planning release. No textbook manuscripts are marked complete or scholar-approved.
