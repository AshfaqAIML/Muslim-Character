# Web Platform User Journeys

**Status:** Proposed experience flows for Prompt 2.  
These journeys describe intended behaviour. They are not claims that authentication, enrolment, CMS or dashboards already exist.

## 1. Public visitor discovers the programme

**Goal:** Understand the platform and find a suitable learning area.

1. Visitor opens the home page.
2. Learns the programme's mission and teaching philosophy.
3. Opens the Schools directory or Learning Pathways.
4. Selects a school or pathway.
5. Reviews its purpose, intended learners and available courses.
6. Opens a course detail page.
7. Reviews outcomes, language, audience, books and availability.
8. Opens a published book or approved sample chapter.
9. May continue browsing without being forced to register.

**Success:** Visitor can understand the programme hierarchy and reach relevant published material without confusing planned resources with available content.

## 2. Learner starts and resumes learning

**Goal:** Access permitted learning and continue from the last position.

1. Learner or guardian completes the approved account/access process.
2. Learner opens the dashboard.
3. Sees permitted courses and current learning.
4. Opens a course and selects an available book.
5. Opens a chapter in the reader.
6. Uses the table of contents, reader controls and references.
7. Saves a bookmark or completes a lesson.
8. Progress is stored against the correct learner and content version.
9. On a later visit, the learner selects Continue Learning and resumes.

**Success:** The learner reaches authorised content and reliably resumes without exposing another learner's data.

## 3. Young learner with guardian involvement

**Goal:** Provide a safe, age-appropriate entry into learning.

1. Guardian reviews the platform's age, privacy and safeguarding information.
2. Guardian completes any required consent or linked-account setup.
3. Learner receives only the experience appropriate to the approved account model.
4. Learner sees age-appropriate courses selected through reviewed pathway data.
5. Guardian sees only the permitted progress summary for the linked learner.
6. The system minimises personal data and avoids public profiles or open messaging.

**Success:** Guardian and learner experiences are understandable, private and appropriately permissioned. Do not assume age alone determines learning level.

## 4. Guardian supports a linked learner

**Goal:** Review relevant progress without unrestricted access.

1. Guardian signs in.
2. Opens the family area, if enabled.
3. Selects a learner linked through a verified relationship.
4. Sees only permitted progress, course activity or educator notices.
5. Cannot view private submissions, conversations or records outside the approved scope.
6. Can update allowed preferences or follow the safeguarding/reporting route.

**Success:** Every view is restricted to the verified relationship and configured permissions. The feature remains out of scope until consent and privacy rules are approved.

## 5. Educator manages assigned learning

**Goal:** Support a course or learner group.

1. Educator signs in.
2. Opens assigned courses or groups.
3. Reviews relevant materials and tasks.
4. Assigns or highlights an approved activity.
5. Reviews permitted learner work and assessment records.
6. Provides feedback within the approved workflow.
7. Cannot access unrelated groups or administrative settings.

**Success:** Educator permissions are limited to assigned learners and activities; no sensitive child data is unnecessarily exposed.

## 6. Content editor creates a book and chapter

**Goal:** Add future generated material without editing application code.

1. Editor signs in to the editorial studio.
2. Selects an existing school/course or requests a new catalogue record.
3. Creates a book with stable ID, title, description, audience and language metadata.
4. Adds optional volumes and units, then chapters and lessons as needed.
5. Imports supported Markdown/JSON or creates structured content blocks.
6. Adds Arabic source text, translations and attributed references.
7. Previews the student reading layout.
8. Saves a draft and submits the exact version for required reviews.

**Success:** Structured content is saved without losing headings, lists, tables, RTL text or references. The draft is not publicly visible.

## 7. Scholarly reviewer evaluates a content version

**Goal:** Review religious evidence within the reviewer's competence.

1. Reviewer signs in and opens assigned review items.
2. Sees the exact content version and review scope.
3. Inspects Quran, Hadith and scholarly references.
4. Records verified, needs-correction or uncertain findings.
5. Requests changes with traceable comments or records approval.
6. The decision is tied to the reviewer, date and content version.
7. A changed version returns through the required review gates.

**Success:** A CMS status cannot substitute for human review; approval is attributable and version-specific.

## 8. Administrator manages catalogue and publishing

**Goal:** Maintain the educational catalogue and system safely.

1. Administrator opens the role-protected administration dashboard.
2. Creates or edits a school, pathway, course, book or resource record.
3. Maintains stable IDs and approved relationships.
4. Configures public availability separately from editorial workflow status.
5. Assigns editors and reviewers.
6. Checks audit history and publication readiness.
7. Publishes only when required review and release gates are satisfied.

**Success:** Catalogue changes are traceable, permissions are enforced server-side and planned content is not falsely labelled complete.

## 9. Visitor searches for a topic

**Goal:** Find relevant published learning material.

1. Visitor uses global search.
2. Enters a query in a supported language.
3. Refines by school, pathway, course, language or resource type where metadata exists.
4. Opens a canonical result.
5. Sees a clear message if no public result is available.

**Success:** Search covers approved public content only and does not expose drafts, reviewer discussions or learner information.

## 10. Journey-wide design and accessibility checks

Every journey must be tested for:
- Mobile and desktop layouts.
- Urdu RTL, Arabic shaping/diacritics, English LTR and mixed-direction passages.
- Keyboard navigation, focus states and screen-reader labels.
- Loading, empty, error and permission-denied states.
- Correct public/private boundaries.
- No invented catalogue data or misleading completion indicators.
- Clear language and age-appropriate presentation.

## 11. Journey acceptance checklist

- [ ] Visitor can reach school → pathway/course → book → published content.
- [ ] Catalogue states distinguish planned, forthcoming and available material.
- [ ] Learner can resume authorised content and keep private progress.
- [ ] Guardian/educator views are not enabled before permissions and consent rules exist.
- [ ] Editor can create a structured draft without code changes.
- [ ] Reviewer can approve or request changes on an exact content version.
- [ ] Admin publishing is gated and audited.
- [ ] Public search does not return private or unpublished records.
- [ ] RTL/LTR and accessible interaction checks pass.
