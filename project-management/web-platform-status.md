# Web Platform Status

**Overall status:** Discovery, foundation, information architecture and visual asset mapping documented  
**Website implementation status:** No website or LMS implementation verified  
**Current phase:** Prompt 2 — Information architecture, user journeys and visual asset mapping  
**Next phase:** Prompt 3 — Database design and application architecture

## Completed — Prompt 1
- [x] Inspected target repository and default branch.
- [x] Reviewed README, curriculum and governance documentation.
- [x] Prepared web platform charter and requirements.
- [x] Added initial logical architecture and phased roadmap.
- [x] Added ADR index and project status record.

## Completed — Prompt 2
- [x] Defined information architecture and principal content entities.
- [x] Defined audience, role and access boundaries.
- [x] Defined public, learner, optional guardian/educator and administration areas.
- [x] Specified public sitemap, route conventions and navigation.
- [x] Defined reusable page-template requirements.
- [x] Documented visitor, learner, guardian, educator, editor, reviewer and administrator journeys.
- [x] Recorded curriculum-code mismatch for explicit resolution.
- [x] Mapped existing visual assets and planned image placement by page.
- [x] Documented which chat visual references are not yet available as repository image files.
- [x] Added Prompt 2 artifacts to the roadmap and changelog.

## Existing visual assets
- [x] `assets/images/hero-scholar-library-web.jpg` — project hero artwork, available in repository.
- [x] `assets/images/project-overview-infographic-web.jpg` — internal mood-board only; embedded small text must not be treated as authoritative.
- [ ] Exact image previews shown in the planning conversation — source files not available in repository; require original image uploads before exact reuse.

## Not completed
- [ ] Confirm web application placement (dedicated web directory or separate repository).
- [ ] Resolve course/book mapping discrepancy with curriculum owner.
- [ ] Approve detailed technical architecture decisions.
- [ ] Implement UI or application code.
- [ ] Implement database, backend, authentication or CMS.
- [ ] Complete testing, security review and deployment.

## Source-of-truth alignment
- The repository's current five-school catalogue and learner pathway documentation remain authoritative.
- Current catalogue mapping lists A01 as "Why Am I Here?" and A02 as "Knowing Allah". Earlier conversation used A01 for Knowing Allah and referenced YE-01 — میرا پہلا سفر: اللہ تعالیٰ کی معرفت. This must be reconciled explicitly; IDs must not be silently reassigned.
- The project is content-first. The platform must deliver approved content and must not invent curriculum material.
- Scholarly framework, source verification, safeguarding and production workflow remain authoritative.
- A CMS status is not a religious approval; named human reviews remain required.

## Next action
Complete Prompt 3: data model, structured content schema, roles/permissions, source-reference relations, versioning and technical decision records. Do not scaffold or claim application features before this design is reviewed.
