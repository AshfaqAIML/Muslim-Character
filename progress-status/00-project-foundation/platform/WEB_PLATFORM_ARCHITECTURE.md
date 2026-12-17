# Web Platform — Initial Architecture Proposal

## Status
Proposal for technical discovery. Do not treat the candidate stack as approved until the repository and deployment constraints have been inspected and an Architecture Decision Record (ADR) is created.

## Principles
1. Reuse established curriculum identifiers and content governance.
2. Keep school/course/book data editable and database-driven.
3. Separate public approved content from private drafts and reviewer notes.
4. Store structured content blocks, not arbitrary HTML as canonical content.
5. Keep source records distinct from manuscript content but linked.
6. Enforce authorisation server-side for every protected operation.
7. Treat Urdu/Arabic RTL as a first-class requirement.
8. Prefer a modular monolith initially; split services only when justified.

## Logical modules
Public web/discovery; curriculum catalogue; digital library/reader; identity/authentication/permissions; learning progress/enrolment; assessments; CMS/editorial workflow; source/reference management; media; notifications; administration/audit; search.

## Conceptual domain model
**Learning:** Programme, School, LearnerPathway, Course, CoursePathway, Book, optional Volume and Unit, Chapter, optional Lesson, ContentBlock, LearningResource, Assessment.

**Identity and progress:** User, Profile, Role, Permission, GuardianRelationship, Enrollment/AccessGrant, ProgressRecord, Bookmark, AssessmentAttempt, Submission.

**Governance:** SourceReference, ContentVersion, ReviewRecord, PublicationRecord, AuditEvent.

These are conceptual entities, not a mandate for one table per label. Normalise after use cases and access patterns are defined.

## Content representation
Use a versioned, validated JSON schema for structured content blocks. Each block has a stable type, ID, order and structured payload. Store language/direction metadata where needed. Preserve Arabic original text, translations, translator attribution and source references separately. Sanitise rendered rich content.

## Candidate stack
Potential options: Next.js App Router/React; TypeScript; Tailwind CSS and accessible component primitives; PostgreSQL; Prisma or another maintained ORM; maintained authentication library; S3-compatible object storage; Playwright for end-to-end tests. Choose hosting based on cost, region, storage and operations. Evaluate stable versions and compatibility before installation; do not add dependencies solely because they appear here.

## Security boundaries
- Public users read published public content only.
- Learners access content allowed by publication and access rules.
- Guardians/educators view only linked or assigned learner data.
- Editors modify drafts within assigned scopes.
- Reviewers see assigned review material and record decisions.
- Admin actions are audited; approvals remain attributable to named reviewers.
- Secrets belong in environment variables or a secret manager.
- Enforce upload size/type limits and do not trust client MIME types.

## Search and indexing
Search approved catalogue and content. Never place private drafts, reviewer discussions or student records in public indexes. Evaluate multilingual Urdu/Arabic search before selecting a provider.

## Operations
Document development/staging/production environments, migrations, storage, email, backups, restore drills, monitoring and incident response. Do not run destructive production migrations without backups and release planning.

## Architecture decisions
Record context, options, trade-offs, decision, consequences, date and owner in `progress-status/00-project-foundation/decisions/`. Initial ADRs cover framework, database/ORM, authentication, content schema, storage, deployment and multilingual search.