# Web Platform Sitemap and Navigation Specification

**Status:** Proposed route and navigation specification for Prompt 2.  
**Primary brand:** The Muslim Generation.  
**Default instructional language:** Urdu. English interface/content may be offered where available. Arabic is primarily a source/content language unless a complete Arabic interface is later approved.

## 1. Route conventions

- Use stable, readable, lowercase slugs for public URLs.
- Prefer stable course IDs in data and canonical metadata; URLs may include both ID and slug.
- Keep database IDs out of user-facing navigation.
- Use locale prefixes only for interface/content translations that actually exist, for example /ur and /en. The root route should resolve to the configured default locale without relying on uncertain geolocation.
- Preserve the user's chosen interface locale.
- A book's content language is independent of the interface locale.
- Redirect changed slugs to canonical URLs.
- Do not create routes for unpublished chapters or private resources in the public sitemap.

## 2. Public sitemap

- / — Home
- /about — About the programme
  - /about/mission — Mission
  - /about/learning-philosophy — Educational philosophy
  - /about/programme — Programme overview
- /schools — Schools directory
  - /schools/[school-slug] — Individual school landing page
- /pathways — Learning pathway directory
  - /pathways/[pathway-slug] — Individual pathway page
- /courses — Course catalogue
  - /courses/[course-id]-[course-slug] — Course detail
- /library — Digital library
  - /library/[book-slug] — Book details
  - /library/[book-slug]/chapters/[chapter-slug] — Approved public chapter preview only, if enabled
- /resources — Supplementary resources
  - /resources/[resource-slug] — Resource detail
- /search — Public search results
- /faq — Frequently asked questions
- /contact — Contact
- /privacy — Privacy policy
- /terms — Terms of use
- /safeguarding — Safeguarding information

### Public page purpose

| Route | Page purpose | Key content |
|---|---|---|
| / | Institutional home | Mission, pathways, schools, featured published learning and clear entry points |
| /about/mission | Mission | Why the programme exists and whom it serves |
| /about/learning-philosophy | Teaching approach | Age-aware, source-conscious and reflective learning principles |
| /about/programme | Programme overview | Five schools, pathways and how courses fit together |
| /schools | Schools directory | Five school summaries and links |
| /schools/[school-slug] | School landing page | Purpose, subject areas, relevant pathways and courses |
| /pathways | Pathway directory | Suggested learner stages and learning approaches |
| /pathways/[pathway-slug] | Pathway page | Aims, methods, adaptations and suitable reviewed courses |
| /courses | Course catalogue | Searchable, filterable course records |
| /courses/[course-id]-[course-slug] | Course detail | Overview, outcomes, audience, prerequisites, language, books and availability |
| /library | Digital library | Published books and resources |
| /library/[book-slug] | Book detail | Description, course links, language, contents and permitted access |
| /resources | Resource index | Published supplementary materials |
| /search | Search results | Published public records only |

## 3. Authentication routes

- /auth/sign-in
- /auth/sign-up
- /auth/verify-email
- /auth/forgot-password
- /auth/reset-password

Registration and account creation must follow the approved access policy. Child registration must use appropriate guardian safeguards. Do not expose child account details in public pages.

## 4. Learner workspace

- /learn/dashboard
- /learn/my-learning
- /learn/courses/[course-id]
- /learn/books/[book-id]
- /learn/books/[book-id]/chapters/[chapter-id]
- /learn/bookmarks
- /learn/history
- /learn/assessments
- /learn/assessments/[assessment-id]
- /learn/results
- /learn/profile
- /learn/settings

The learner area supports permitted learning, resuming reading, progress, bookmarks and assessments. Every record must be scoped to the authenticated learner and permitted access grants. Private routes must not be indexed.

## 5. Guardian and educator workspaces

These are optional modules and must be implemented only after relationship, consent and permission rules are defined.

- /family/dashboard
- /family/learners/[learner-id]
- /teach/dashboard
- /teach/assigned-courses
- /teach/groups/[group-id]
- /teach/learners/[learner-id]

Guardians may see only linked learner information permitted by policy. Educators may see only assigned groups and learning records. Avoid public child profiles, open messaging and unnecessary personal data.

## 6. Editorial studio and administration

- /admin/dashboard
- /admin/schools
- /admin/pathways
- /admin/courses
- /admin/books
- /admin/books/[book-id]
- /admin/volumes
- /admin/units
- /admin/chapters
- /admin/lessons
- /admin/content-editor
- /admin/imports-exports
- /admin/media
- /admin/assessments
- /admin/source-register
- /admin/reviews
- /admin/reviews/[content-version-id]
- /admin/publication
- /admin/users
- /admin/roles-permissions
- /admin/reports
- /admin/audit-log
- /admin/settings

Use role-specific access to administration functions. Editors must not automatically receive reviewer or super-administrator privileges. Review decisions must be attached to an exact content version and attributed to a named human reviewer.

## 7. Primary navigation

### Public desktop header
1. Brand / Home.
2. Schools.
3. Learning Pathways.
4. Courses.
5. Digital Library.
6. About.
7. Search.
8. Sign In or learner dashboard, depending on authentication state.
9. Language selector.

Keep the header compact. Avoid placing every secondary page in the main navigation.

### Mobile navigation
Use a clear menu drawer with the same primary destinations, a visible search action and an accessible language selector. Keep sign-in discoverable without allowing the menu to overwhelm the screen.

### Footer navigation
- Programme: About, Mission, Learning Philosophy.
- Explore: Schools, Pathways, Courses, Library.
- Support: FAQ, Contact.
- Policies: Privacy, Terms, Safeguarding.
- Brand and copyright.

## 8. Page-template requirements

### School template
Purpose, short introduction, intended learning contribution, subject areas, courses, pathway relevance and related published resources.

### Pathway template
Suggested ages, learning aims, teaching methods, adaptations, relevant courses and guidance that age bands are flexible rather than rigid placement rules.

### Course template
Stable course code, title, school, overview, outcomes, target pathways, prerequisites where approved, content languages, books, estimated scope if approved, status and enrolment/access action.

### Book template
Cover, title, stable book ID, linked course(s), description, audience, language availability, table of contents, publication/version metadata and access/download rules.

### Reader template
Distraction-free reading, RTL/LTR correctness, source quotations and translations, chapter navigation, reader controls, references, bookmarks and progress where authenticated.

### Admin template
Role-aware sidebar, breadcrumbs, clear draft/review/published states, keyboard-accessible forms, audit context and safe destructive-action confirmation.

## 9. Visual treatment and image placement

Follow `progress-status/00-project-foundation/platform/WEB_PLATFORM_VISUAL_ASSET_GUIDE.md` for the full asset inventory and page-by-page image mapping.

- Homepage: use the existing `progress-status/06-publishing-and-production/assets/images/hero-scholar-library-web.jpg` as the primary hero candidate, after confirming its public serving path.
- Project overview infographic: internal mood-board only; do not display its small embedded text as authoritative live content.
- Schools and pathways: plan distinct approved imagery for each school and learner stage.
- Course catalogue and book details: use actual course artwork or the corresponding book cover.
- Reader: render Arabic and Urdu as real accessible text, never as screenshots.
- Student dashboard and CMS: build functional responsive interfaces, never static screenshots.
- Do not use random, unlicensed or unrelated imagery to fill missing asset slots.

The visual previews shown in the planning conversation are references, not image files committed to this repository. Do not claim that those exact files have been added until their original image files are supplied and committed.

## 10. Indexing and visibility

- Index only approved public institutional pages and published resources intended for public access.
- Use noindex for learner, guardian, educator, admin, authentication and private review pages.
- Never expose unpublished manuscripts, student records, guardian relationships or internal review discussions through sitemap, search, metadata or cached pages.
- A planned course may appear publicly only when its catalogue record is explicitly marked for public discovery.

## 11. Route acceptance criteria

- Public routes have clear page purpose and parent navigation.
- Dynamic course, book and chapter routes resolve from database records.
- Unpublished/private content returns an appropriate not-found or access-denied response without leaking metadata.
- Breadcrumbs reflect the canonical hierarchy.
- Locale routes do not imply nonexistent translations.
- Public and private indexing policies are tested.
- Desktop and mobile navigation are keyboard- and screen-reader-accessible.
