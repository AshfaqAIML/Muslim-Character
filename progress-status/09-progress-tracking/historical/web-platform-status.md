# Archived Web Platform Status Snapshot

> **Archived:** This snapshot reports Phase 6 and is retained for history. The
> maintained [platform development roadmap](../../00-project-foundation/platform/DEVELOPMENT_ROADMAP.md)
> and the [central dashboard](../../README.md) supersede it.

# Web Platform Status

**Overall status:** Phases 1–6 of the 15-phase development roadmap complete and verified
**Website implementation status:** Public website, catalogue, course pages and learning resources live in the development environment (see `../../00-project-foundation/platform/DEVELOPMENT_ROADMAP.md`).
**Current phase complete:** Phase 6 — Schools, pathways and course catalogue
**Next phase:** Phase 7 — Digital library and reading experience

## Completed

- [x] Prompt 1 — project foundation and requirements.
- [x] Prompt 2 — information architecture, sitemap and user journeys.
- [x] Phase 1 — repository inspection, stack (Next.js 16, React 19, TypeScript 5, Tailwind 4, Prisma 6), foundation documents.
- [x] Phase 2 — route tree, navigation model, route-group skeletons, eight user journeys.
- [x] Phase 3 — 40-model Prisma schema, migrations, Zod validation layer (20 block types), service layer, labelled seed.
- [x] Phase 4 — premium design system: emerald/ivory/gold tokens, Urdu (Nastaliq)/Arabic (Amiri)/Latin webfonts, 20 UI primitives, /design-system gallery.
- [x] Phase 5 — complete public website: nine-section homepage, about, schools directory + five landing pages, pathways overview + five detail pages, catalogue listing, contact, FAQ, privacy, terms; 404/junk handling.
- [x] Phase 6 — 36-course catalogue seeded from the preserved curriculum documents as honest PLANNED entries; course detail pages `/courses/[course]`; catalogue search and filtering (school, pathway, language, status); learning resources page `/resources`; `scripts/verify-phase6.ts` verification.

## Confirmed visual assets

- `progress-status/06-publishing-and-production/assets/images/reference-previews/homepage-hero.jpg` — reuses the existing Sunlit Islamic Scholars' Library image blob.
- `progress-status/06-publishing-and-production/assets/images/reference-previews/project-overview.jpg` — reuses the existing Muslim-Character project overview image blob.
- The original PNGs remain in the user's Library; the repository uses existing optimized JPG versions to avoid unnecessary binary duplication.
- The overview infographic is a mood-board only. Its small text is not authoritative.

## Not completed

- [ ] Resolve the A01/A02 course mapping discrepancy with the curriculum owner.
- [ ] Phase 7 — digital library and immersive reading experience.
- [ ] Phases 8–15 — CMS, scholarly review workflow, authentication, progress/assessments, multilingual/a11y, search, refinement, hardening and deployment.

## Source-of-truth rules

- The repository's current curriculum catalogue and governance remain authoritative.
- Do not silently reassign course IDs.
- Do not mark planned content as published or complete.
- Named human scholarly review remains required for religious content.
- Guardian and educator features require approved privacy, consent and permissions.

## Next action

Begin Phase 7: library index, book detail pages with table of contents, and the immersive reading interface with RTL Urdu and Arabic rendering.
