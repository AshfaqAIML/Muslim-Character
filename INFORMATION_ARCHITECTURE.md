# INFORMATION_ARCHITECTURE — The Muslim Generation

**Status:** Phase 5 of 15 complete (public website)
**Last updated:** 2026-12-16

This document is the single source of truth for the platform's information architecture:
route tree, URL design, page content models, navigation relationships, route protection and
user journeys. Pages themselves are implemented in later phases per the phase column.

---

## 1. Audiences

The architecture must serve, in order of priority:

| Audience | Age / role | Primary needs |
| --- | --- | --- |
| Children (Young Explorers) | 7–10 | Simple navigation, large touch targets, visual cues, guardian involvement |
| Children (Growing Muslims) | 11–13 | Guided discovery, clear progression, safe environment |
| Teens (Muslim Teens) | 14–17 | Independence, progress tracking, assessments |
| Young adults | 18–24 | Full catalogue, library, certificates, achievement record |
| Adults and families | all | Family learning, self-paced study, clear structure |
| Parents / guardians | adults | Understand what children study, oversee progress, consent controls |
| Teachers | adults | Manage learning resources, view class progress |
| Authors, scholars, editors, admins | adults | CMS, review workflow, catalogue and user administration |

## 2. Route tree

```
/                                   Home                          (public)   live
/about                              About the Programme          (public)   live
├─ /about/mission                   Our Mission                  (public)   live
└─ /about/philosophy               Educational Philosophy       (public)   live
/schools                            Our Schools directory        (public)   live
└─ /schools/[school]                School landing page          (public)   live
/pathways                           Learning Pathways overview   (public)   live
└─ /pathways/[pathway]              Pathway detail               (public)   live
/courses                            Course Catalogue (listing + search/filter) (public) live
└─ /courses/[course]                Course page (all sections; planned courses render honest overview) (public) live
/library                            Digital Library index        (public)   Phase 7
├─ /library/[book]                  Book detail + TOC            (public)   Phase 7
└─ /read/[book]/[chapter]           Immersive reader             (public)   Phase 7
/resources                          Learning Resources           (public)   live
/contact                            Contact                      (public)   live
/faq                                Frequently Asked Questions   (public)   live
/privacy                            Privacy (child privacy)      (public)   live
/terms                              Terms of use                 (public)   live
/design-system                      Design system showcase       (public)   Phase 4
/login                              Sign in                      (auth)     Phase 10
/register                           Create account               (auth)     Phase 10
/forgot-password                    Password reset request       (auth)     Phase 10
/reset-password                     Password reset               (auth)     Phase 10
/dashboard                          Student dashboard            (app)      Phase 10
├─ /dashboard/courses               My Courses                   (app)      Phase 10
├─ /dashboard/books                 My Books                     (app)      Phase 10
├─ /dashboard/history               Reading History              (app)      Phase 10
├─ /dashboard/bookmarks             Bookmarks & saved materials  (app)      Phase 10
├─ /dashboard/assessments           My Assessments               (app)      Phase 11
├─ /dashboard/achievements          Achievements                 (app)      Phase 11
├─ /dashboard/certificates          Certificates (when enabled)  (app)      Phase 11
├─ /dashboard/teaching              Teacher workspace            (app)      Phase 10+
├─ /dashboard/guardian              Guardian view                (app)      Phase 10
└─ /dashboard/settings              Profile and Settings         (app)      Phase 10
/admin                              Administration overview      (admin)    Phase 8
├─ /admin/schools                   Schools management           (admin)    Phase 8
├─ /admin/pathways                  Learning Pathways            (admin)    Phase 8
├─ /admin/courses                   Courses management           (admin)    Phase 8
├─ /admin/books                     Books and Volumes            (admin)    Phase 8
├─ /admin/chapters                  Chapters and Lessons         (admin)    Phase 8
├─ /admin/content                   Content Editor (blocks)      (admin)    Phase 8
├─ /admin/verification              Religious Source Verification(admin)    Phase 9
├─ /admin/assessments               Assessments builder          (admin)    Phase 11
├─ /admin/users                     Users and Roles              (admin)    Phase 10
├─ /admin/media                     Media Library                (admin)    Phase 8
├─ /admin/workflow                  Publishing Workflow          (admin)    Phase 9
├─ /admin/reports                   Reports                      (admin)    Phase 13
└─ /admin/settings                  Settings                     (admin)    Phase 8
```

Route groups in `src/app`: `(public)`, `(auth)`, `(app)`, plus the `admin` directory.
`sitemap.xml` is generated from published content in Phase 13+.
`/design-system` is the living style guide — a permanent development reference,
not an end-user destination.

## 3. URL design rules

1. Lowercase kebab-case slugs, no extensions, no trailing slashes.
2. Slugs come from the database (editable in the CMS), never generated ad hoc in pages.
3. **Schools** use short readable slugs seeded once: `foundations`, `character-spirituality`,
   `family-relationships`, `modern-world`, `civilisation-leadership`.
4. **Pathways**: `young-explorers`, `growing-muslims`, `muslim-teens`, `young-adults`,
   `adult-family`.
5. **Courses** embed the course code for stability and searchability:
   `a01-knowing-allah`. The code prefix keeps URLs stable even if the title changes.
6. **Books** embed the book code: `ye-01`. Chapters:
   `/read/ye-01/chapter-slug`. Volume and unit levels are navigational structures inside
   the book TOC, not URL segments (keeps reader URLs short and stable).
7. Public content routes must never require authentication (reading is open; progress
   tracking requires an account).
8. Route params are validated server-side before any database lookup.

## 4. Page content models

### 4.1 Home `/`
Purpose: communicate the vision within seconds; route each audience to its entry point.
Sections: hero (platform promise, primary CTAs), schools overview strip, pathways by age,
featured/initial course card (A01), library preview, guardian/teacher assurance block,
FAQ teaser, footer CTA. Data: schools and pathways from DB; featured course from CMS
(`planned` entries render as "coming soon" cards — never invented).

### 4.2 About `/about`
Programme story, what the platform offers, governance and review standards (scholarly
verification promise), link to mission and philosophy.
- `/about/mission` — vision, mission, long-term goals.
- `/about/philosophy` — educational philosophy, age-based pathway rationale,
  language policy (Urdu-first), source-verification commitment.

### 4.3 Schools directory `/schools`
Intro + one refined card per school (A–E): name, focus line, course count, age groups,
"Enter school" link. Planned courses count towards nothing — cards show only published
counts plus an honest "in development" note where true.

### 4.4 School landing `/schools/[school]`
| Section | Content |
| --- | --- |
| Header | School name, code badge (A–E), focus statement |
| Introduction | 2–3 paragraphs from CMS |
| Learning objectives | Ordered list from CMS |
| Available courses | Cards: published courses + planned entries marked "Coming soon" |
| Target age groups | Pathway badges served by this school |
| Available books | From the courses' books |
| Learning outcomes | Ordered list from CMS |
| Course progression | Recommended sequence diagram/list from CMS |

### 4.5 Pathways `/pathways`, `/pathways/[pathway]`
Overview: all five pathways with age ranges. Detail page: description, age range, courses
mapped to the pathway, books, and guidance for guardians (for youth pathways).

### 4.6 Course catalogue `/courses`
Search/filter (school, pathway, language, status). Course cards: code, title, school,
pathway, age range, difficulty, language, progress if signed in. Planned courses appear
with "Planned" state — visible but clearly not yet available.

### 4.7 Course page `/courses/[course]`
| Section | Content |
| --- | --- |
| Overview | Title, code, school, pathway, age group, difficulty, language |
| Objectives | Ordered list from CMS |
| Curriculum | Units → chapters → lessons outline |
| Books and volumes | Book cards linking to `/library/[book]` |
| Chapters and lessons | Same outline with lesson-level detail and states |
| Learning resources | Supplementary materials |
| Assessments | Quiz/assignment summary, when enabled |
| Completion requirements | CMS-defined (e.g. read all chapters, pass assessments) |
| Actions | Start / Continue course; enrolment in Phase 10 |

Phase 6 note: PLANNED courses also resolve here — the page presents the approved course
plan (from the preserved curriculum catalogue) under an honest "In preparation" banner,
never finished teaching material. The actions area stays disabled until publication.

### 4.8 Digital library `/library`
Books grid with search and filters (pathway, school, language, status). Sort by newest,
title, pathway. Saved-materials and reading-progress surfaces live in the student area.

### 4.9 Book detail `/library/[book]`
Cover art, title (Urdu + translations), description, pathway/school context, table of
contents (volumes → units → chapters with published/planned states), downloadable
resources list, "Start reading" CTA, reading progress if signed in.

### 4.10 Reader `/read/[book]/[chapter]`
Distraction-free single column: chapter title, ordered content blocks (see
CONTENT_ARCHITECTURE.md §5), prev/next chapter navigation, progress indicator,
bookmark control, font-size control. RTL/LTR per block. Reading position persisted
(locally for guests, to the account when signed in — Phase 10+).

### 4.11 Learning resources `/resources`
Supplementary materials index: downloadable resources, audio/video collections,
reference sheets — organised by school/pathway, filtered by type.

### 4.12 Student area `/dashboard/**` (auth required)
| Route | Content |
| --- | --- |
| `/dashboard` | Continue learning (active course + last-read chapter), upcoming assessments, recent achievements, guardian summary for minors |
| `/dashboard/courses` | Enrolled courses with progress bars; continue buttons |
| `/dashboard/books` | Books in progress / completed |
| `/dashboard/history` | Reading history timeline |
| `/dashboard/bookmarks` | Saved lessons, chapters, materials |
| `/dashboard/assessments` | Pending/completed quizzes and assignments, scores |
| `/dashboard/achievements` | Badges/milestones earned |
| `/dashboard/certificates` | Certificates when enabled (planned entries shown as locked) |
| `/dashboard/teaching` | Teacher workspace: assigned classes, resource management (role-gated) |
| `/dashboard/guardian` | Guardian view of linked children's progress, consent controls (role-gated) |
| `/dashboard/settings` | Profile, password, language preferences, notification settings |

### 4.13 Administration `/admin/**` (role-gated)
| Route | Purpose | Phase |
| --- | --- | --- |
| `/admin` | Overview: content status counts, pending reviews, recent activity | 8 |
| `/admin/schools` | CRUD schools, edit landing-page CMS fields | 8 |
| `/admin/pathways` | CRUD pathways | 8 |
| `/admin/courses` | CRUD courses, planned entries, difficulty/language, completion rules | 8 |
| `/admin/books` | CRUD books and volumes, map to course/pathway | 8 |
| `/admin/chapters` | CRUD units, chapters, lessons, ordering | 8 |
| `/admin/content` | Structured block editor for chapter/lesson content | 8 |
| `/admin/verification` | Religious source verification queue, citation checking | 9 |
| `/admin/assessments` | Build quizzes and assignments | 11 |
| `/admin/users` | Users, roles, guardian links, consent records | 10 |
| `/admin/media` | Media library, alt-text enforcement | 8 |
| `/admin/workflow` | Draft → review → approve → publish board, audit trail | 9 |
| `/admin/reports` | Usage, progress, content reports | 13 |
| `/admin/settings` | Platform settings | 8 |

## 5. Navigation model

### 5.1 Header (public)
`Logo/Home` · **Schools** · **Pathways** · **Courses** · **Library** · **About** ·
`Contact` · (search — Phase 13) · (language switcher — Phase 12) · `Sign in` /
`Dashboard`

- Seven primary items maximum at desktop; Resources, FAQ, legal live in the footer and
  About pages.
- Mobile: hamburger sheet listing primary items, then secondary items (Resources, FAQ,
  Contact), then account actions. Touch targets ≥ 44px.
- "Sign in" becomes "Dashboard" when authenticated.

### 5.2 Footer
Four columns: (1) Programme — About, Mission, Philosophy, Contact, FAQ;
(2) Learn — Schools, Pathways, Courses, Library, Resources; (3) Account — Sign in,
Dashboard, Guardian information; (4) Legal — Privacy, Terms. Bottom bar: copyright and
language notice.

### 5.3 Breadcrumbs
On every page below depth 1: `Home / Schools / Foundations / A01 — Knowing Allah`.
On RTL pages the breadcrumb direction mirrors. Book pages include the volume/unit path
as text, not as separate URLs (see URL rules §3.6).

### 5.4 Contextual navigation
- Course page: sticky section nav (Overview, Objectives, Curriculum, Books, Assessments…).
- Reader: prev/next chapter, TOC drawer, progress bar.
- Admin: persistent sidebar with the 14 admin sections grouped (Content, Review, People,
  Platform).
- Student dashboard: sidebar (My Learning, Progress, Account).

### 5.5 Empty and planned states
Every list view defines an empty state ("No published books yet — planned entries are
being prepared by the editorial team") and planned states ("Coming soon") so the evolving
catalogue never looks broken.

## 6. Route protection map

| Area | Access | Enforcement |
| --- | --- | --- |
| `(public)` routes | Everyone | None |
| Reading `/read/**` | Everyone (open reading) | None; progress saved locally for guests |
| `(auth)` routes | Anonymous only (redirect signed-in users to `/dashboard`) | Phase 10 |
| `(app)` `/dashboard/**` | Any authenticated user; `teaching`, `guardian` sections role-gated | Middleware + server checks (Phase 10) |
| `admin/**` | `admin`, `editor`, `author`, `scholar` by section | Middleware + per-route role checks (Phase 8+) |
| `/api/**` | Per-endpoint | Server-side validation + role checks |

Authorisation is always enforced server-side (layout + action level); UI gating is a
convenience, never the control.

## 7. User journeys

### 7.1 New visitor exploring the platform
1. Lands on `/` → understands the vision from the hero.
2. Scans schools strip → taps a school card → `/schools/foundations`.
3. Reads objectives and course progression → taps the A01 course card.
4. Views course page → curriculum preview → "Start reading" → `/library/ye-01` → opens a
   chapter in the reader.
5. Reads a chapter (no account required) → CTA to save progress by creating an account
   (Phase 10).

### 7.2 Child discovering a pathway with guardian support
1. Guardian opens `/pathways` with the child → age guidance makes selection obvious.
2. Chooses Young Explorers → `/pathways/young-explorers` → guardian note explains the
   pathway.
3. Opens the A01 course → starts the first chapter; large type, simple navigation.
4. Reading position saves locally; guardian registers the child (guardian-linked account,
   Phase 10) to preserve progress.
5. Guardian reviews activity from `/dashboard/guardian`.

### 7.3 Registered student starting a course
1. Signs in at `/login` → lands on `/dashboard`.
2. Browses `/courses` → filters by pathway → opens a course page.
3. Confirms objectives and completion requirements → taps "Start course".
4. Enrolment recorded (Phase 10) → course appears in `/dashboard/courses` with progress 0%.
5. First chapter opens in the reader.

### 7.4 Student reading a chapter
1. From the course or dashboard → reader opens at the saved position.
2. Reads ordered blocks: Urdu body, Arabic verses with translations, activities.
3. Adjusts font size; toggles bookmark on an ayah.
4. Finishes → marks chapter complete → prev/next navigation or "Continue course" CTA.
5. Progress updates across dashboard, course page and TOC checkmarks.

### 7.5 Student completing an assessment
1. Sees "Assessment due" on `/dashboard` → opens `/dashboard/assessments`.
2. Starts the quiz → one question per screen, clear progress, accessible controls.
3. Submits → immediate score and feedback.
4. Result recorded; achievements updated; retake policy applied per course rules.
5. Course page completion tracker updates.

### 7.6 Teacher managing learning resources
1. Signs in with teacher role → `/dashboard/teaching`.
2. Views assigned classes and their course progress.
3. Opens supplementary resources for a course → organises/filters by type.
4. Adds a resource link to a lesson (from the approved media library) — no direct publish
   rights; changes enter the review workflow when they touch religious content.
5. Reviews student progress overview per class.

### 7.7 Administrator adding a new book
1. Signs in as admin → `/admin` → chooses Books.
2. Creates the book record: code, titles (Urdu/Arabic/English), course, pathway, status
   `planned`.
3. Creates volumes and units, then chapters with slugs and ordering.
4. Assigns authors; book appears in the library as "Coming soon" once `published` metadata
   allows, or stays internal while `planned`/`draft`.
5. Launches the content editor for chapter one → authors begin adding blocks.

### 7.8 Reviewer checking religious references before publication
1. Signs in as scholar/reviewer → `/admin/verification` queue shows items `in_review`.
2. Opens a chapter → the reader view highlights religious text blocks
   (`quran_verse`, `hadith`, `dua`) with their citation fields.
3. Verifies Arabic text, translation, and reference (surah:ayah / collection, book,
   number, grading); flags issues with notes.
4. Requests changes (back to author) or approves → audit entry written.
5. Editor publishes the approved chapter from `/admin/workflow`; it becomes live.

## 8. Visual sitemap

```
                             ┌───────────────┐
                             │  Home  /      │
                             └───────┬───────┘
        ┌───────────────┬────────────┼──────────────┬───────────────┐
        ▼               ▼            ▼              ▼               ▼
   ┌─────────┐    ┌──────────┐  ┌─────────┐   ┌─────────┐    ┌─────────┐
   │ About   │    │ Schools  │  │Pathways │   │ Courses │    │ Library │
   │ /about  │    │ /schools │  │/pathways│   │/courses │    │/library │
   └────┬────┘    └────┬─────┘  └────┬────┘   └────┬────┘    └────┬────┘
        │              │             │             │              │
   mission/        /[school]    /[pathway]    /[course]      /[book]
   philosophy/     (5 pages)    (5 pages)                   │
                                                      ┌──────┴──────┐
                                                      ▼             ▼
                                                 Book detail   Reader
                                                                /read/[book]/
   ┌────────────┐        ┌──────────────────┐          [chapter]
   │ Contact    │        │ /resources       │
   │ FAQ        │        │ (learning        │
   │ Privacy    │        │  resources)      │
   │ Terms      │        └──────────────────┘
   └────────────┘

   ┌────────────────────────────────────────────────────────────────┐
   │ Authenticated: (auth) login/register ──► /dashboard ──► courses│
   │   books · history · bookmarks · assessments · achievements ·   │
   │   certificates · teaching (role) · guardian (role) · settings  │
   ├────────────────────────────────────────────────────────────────┤
   │ Administration (role-gated): /admin ──► schools · pathways ·   │
   │   courses · books · chapters · content · verification ·        │
   │   assessments · users · media · workflow · reports · settings  │
   └────────────────────────────────────────────────────────────────┘
```

### Mermaid version

```mermaid
graph TD
  Home["/ Home"]
  About["/about"]
  Mission["/about/mission"]
  Phil["/about/philosophy"]
  Schools["/schools"]
  School["/schools/[school]"]
  Pathways["/pathways"]
  Pathway["/pathways/[pathway]"]
  Courses["/courses"]
  Course["/courses/[course]"]
  Library["/library"]
  Book["/library/[book]"]
  Reader["/read/[book]/[chapter]"]
  Resources["/resources"]
  Contact["/contact"]
  FAQ["/faq"]
  Login["/login · /register"]
  Dash["/dashboard"]
  DashSub["courses · books · history · bookmarks · assessments · achievements · certificates · teaching · guardian · settings"]
  Admin["/admin"]
  AdminSub["schools · pathways · courses · books · chapters · content · verification · assessments · users · media · workflow · reports · settings"]

  Home --> About & Schools & Pathways & Courses & Library
  About --> Mission & Phil
  Schools --> School
  Pathways --> Pathway
  Courses --> Course
  Library --> Book --> Reader
  Course -->|"books"| Book
  Home --> Resources & Contact & FAQ
  Login --> Dash --> DashSub
  Admin --> AdminSub
```

## 9. Implementation state (Phase 2)

Route-group skeletons exist in `src/app` (`(public)`, `(app)`, `admin`); every page
beyond the Phase 1 placeholder homepage is a documented stub. No feature pages are
implemented in this phase — by design.
