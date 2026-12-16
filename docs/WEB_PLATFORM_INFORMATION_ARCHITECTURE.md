# Web Platform Information Architecture

**Status:** Proposed information architecture for Prompt 2.  
**Purpose:** Define how visitors, learners, families, educators, editors, scholarly reviewers and administrators find and use the platform. This document describes the information model and product boundaries; it does not claim routes or features have been implemented.

## 1. Authority and alignment

The existing repository remains the source of truth for programme scope, curriculum IDs, learner pathways, scholarly standards, safeguarding and publication governance. The platform is a delivery channel for approved material, not a parallel curriculum authority.

Use the current five-school catalogue and its stable IDs. Treat proposed titles and planned resources as editable catalogue records, not published course content.

**Curriculum mapping issue to resolve:** The current repository catalogue defines **A01 — Why Am I Here? Understanding the Purpose of Human Life** and **A02 — Knowing Allah: The Creator, His Attributes and His Mercy**. Earlier project discussion used A01 for Knowing Allah and referred to the book YE-01 — میرا پہلا سفر: اللہ تعالیٰ کی معرفت. Do not silently change or reassign IDs. Keep course-to-book relationships configurable and obtain curriculum-owner confirmation before loading the earlier mapping as canonical data.

## 2. Information architecture principles

1. **Audience-first:** Visitors should understand the programme before being asked to register.
2. **Curriculum-led:** Navigation follows the existing programme, schools, pathways and course catalogue.
3. **Content-first:** Books and chapters are discoverable without requiring visitors to understand database terminology.
4. **Publication-aware:** Planned, draft, reviewed, approved and published material must never appear interchangeable.
5. **Language-aware:** Interface language and content language are separate choices.
6. **Access-aware:** Public, learner, guardian, educator, editor, reviewer and administrator areas have distinct permissions.
7. **Flexible:** A course may have several books; a book may serve more than one pathway; optional volumes, units and lessons must not be forced into every course.
8. **Safeguarding-first:** Do not expose learner identities, submissions, family information, private drafts or reviewer notes publicly.

## 3. Primary content entities

- **Programme:** The Muslim Generation.
- **School:** One of the five educational domains in the approved catalogue.
- **Learner pathway:** A suggested developmental learning context, not a rigid age-only assignment.
- **Course:** A stable-ID learning programme belonging to a school.
- **Course pathway:** A many-to-many relationship between courses and suitable pathways.
- **Book:** A structured learning publication associated with one or more courses.
- **Volume:** Optional subdivision of a book.
- **Unit:** Optional grouping of chapters.
- **Chapter:** A major learning section.
- **Lesson:** Optional smaller instructional unit within a chapter.
- **Content block:** A typed, ordered element such as paragraph, Arabic quotation, translation, table, activity, vocabulary item, media or assessment prompt.
- **Learning resource:** A supplementary file, audio, video, worksheet or reference.
- **Source reference:** Structured Quran, Hadith or scholarly-source metadata linked to specific content.
- **Content version:** An immutable reviewable snapshot.
- **Review record:** A named human review decision tied to a content version.
- **Publication record:** The public release decision and date.
- **Learning record:** Enrolment/access, progress, bookmark, attempt or submission, visible only to authorised users.

Do not require every content item to have all hierarchy levels. Preserve stable IDs independently of human-readable titles and slugs.

## 4. Audience and access model

| Audience | Main needs | Default access |
|---|---|---|
| Public visitor | Understand programme and discover published material | Public approved pages and published catalogue |
| Learner | Study permitted courses and resume learning | Content granted by publication/enrolment rules |
| Parent/guardian | Support a linked learner where enabled | Only linked learner information allowed by consent and policy |
| Educator | Manage assigned learning and view relevant progress | Assigned groups/resources only |
| Content editor | Create and organise drafts | Assigned content scope |
| Scholarly reviewer | Examine evidence and record decisions | Assigned review versions and sources |
| Administrator | Manage catalogue, users, media and workflows | Explicit role permissions and audited operations |
| Super administrator | Configure critical system settings | Restricted, audited elevated access |

Public pages must never expose private student data, draft manuscripts, review comments or unpublished source notes. Enforce permissions server-side.

## 5. Main product areas

### Public institutional website
Home, About, Mission, Learning Philosophy, Schools, Pathways, Course Catalogue, Library, Resources, FAQ, Contact and policy pages.

### Educational discovery
School landing pages, pathway landing pages, course details, search, filters and publication/availability labels.

### Digital library and reader
Book details, table of contents, optional volumes and units, chapter reading, references, reading controls, permitted downloads, bookmarks and progress.

### Learner workspace
Dashboard, current learning, course/book access, continue reading, history, bookmarks, assessments, results and profile/settings.

### Family and educator workspace
Optional, carefully permissioned views for linked guardians and assigned educators. Do not include these as empty or fake dashboards before the relevant relationships, consent and permissions are implemented.

### Editorial studio / administration
Catalogue management, structured authoring, import/export, preview, media, source register, review assignments, version history, publication gates, role management, audit trail and operational settings.

## 6. Catalogue and publication states

Keep catalogue availability separate from editorial workflow state.

**Public availability:** Planned, Coming Soon, Available, Temporarily Unavailable, Retired.

**Editorial workflow:** Planned, Draft, Source Check, Scholarly Review, Educational Review, Language Review, Safeguarding Review, Production Check, Approved, Published, Revised/Withdrawn.

Only approved public releases are visible as learning content. Planned or forthcoming catalogue entries may be shown with an explicit label and only when the project owner elects to make them public. Never infer that a course is complete because its catalogue record exists.

## 7. Language model

Keep these concepts separate:
- Interface locale: the language of navigation and controls.
- Content language: the language of an individual book, chapter or block.
- Source language: the original language of a quotation, such as Arabic.
- Translation metadata: translation text, language and attribution.

Urdu is the primary instructional language; Arabic is used for original religious texts and selected learning content; English is supporting. The presence of Arabic source text does not imply that the complete interface or book is available in Arabic. Use locale-aware routes where translations exist, and support mixed RTL/LTR content within the reader.

## 8. Search and discovery

Search public, approved catalogue and published content only. Filter by school, pathway, course, subject, language and availability where those fields are present. Keep private drafts, student records, submissions and reviewer discussions out of public search and indexing. Search results should link to canonical school, course, book or chapter pages.

## 9. Curriculum integrity and unresolved items

- Reuse the current five-school names, IDs and learner pathway definitions from the repository.
- Do not hardcode a new set of course titles into page components.
- The course-code mismatch identified in Section 1 requires a curriculum-owner decision.
- The final public brand, canonical domain, full interface-language set and exact access/enrolment policy remain configurable decisions.
- Course prerequisites and pathway recommendations must come from reviewed catalogue data, not assumptions based only on age.

## 10. Information architecture acceptance criteria

The information architecture is ready for implementation when:
1. Every public page type has a clear purpose and parent location.
2. A visitor can move from programme overview to school, pathway, course, book and published chapter.
3. Each dynamic page can be generated from structured catalogue records.
4. Learner, guardian, educator, editorial and administration areas have explicit access boundaries.
5. Publication state and public availability are not conflated.
6. Interface locale, content language and source language are distinct.
7. Search excludes private and unpublished information.
8. The unresolved A01/A02 mapping is visible and not silently changed.
