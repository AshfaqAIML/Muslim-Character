/**
 * Common validation schemas and constants.
 *
 * Status and type values are stored as plain strings in the database
 * (SQLite/PostgreSQL portability — no native Prisma enums) and validated
 * here at the service boundary.
 */
import { z } from "zod";

// ---------------------------------------------------------------------------
// Publishing statuses (progress-status/00-project-foundation/platform/CONTENT_ARCHITECTURE.md §7)
// ---------------------------------------------------------------------------

export const PUBLISHING_STATUSES = [
  "PLANNED",
  "DRAFT",
  "IN_PROGRESS",
  "PENDING_REVIEW",
  "APPROVED",
  "PUBLISHED",
  "ARCHIVED",
] as const;

export type PublishingStatus = (typeof PUBLISHING_STATUSES)[number];

export const publishingStatusSchema = z.enum(PUBLISHING_STATUSES);

/** Allowed transitions of the publishing lifecycle. */
export const STATUS_TRANSITIONS: Readonly<
  Record<PublishingStatus, readonly PublishingStatus[]>
> = {
  PLANNED: ["DRAFT", "ARCHIVED"],
  DRAFT: ["PLANNED", "IN_PROGRESS", "PENDING_REVIEW", "ARCHIVED"],
  IN_PROGRESS: ["DRAFT", "PENDING_REVIEW", "ARCHIVED"],
  PENDING_REVIEW: ["APPROVED", "IN_PROGRESS", "DRAFT", "ARCHIVED"],
  APPROVED: ["PUBLISHED", "DRAFT", "ARCHIVED"],
  PUBLISHED: ["ARCHIVED"],
  ARCHIVED: ["DRAFT"],
};

export function canTransition(
  from: PublishingStatus,
  to: PublishingStatus,
): boolean {
  return STATUS_TRANSITIONS[from].includes(to);
}

/** Statuses visible to the public website (no authentication). */
export const PUBLICLY_VISIBLE_STATUSES = ["PUBLISHED"] as const;

/** Statuses that render as honest "planned/coming soon" entries. */
export const PLANNED_STATUSES = ["PLANNED"] as const;

// ---------------------------------------------------------------------------
// Slugs and identifiers
// ---------------------------------------------------------------------------

export const slugSchema = z
  .string()
  .min(1)
  .max(120)
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Slug must be lowercase kebab-case (letters, digits, single hyphens)",
  );

export const cuidSchema = z.string().min(1);

export const courseCodeSchema = z
  .string()
  .regex(/^[A-Z]\d{2}$/, "Course code format: letter + two digits, e.g. A01");

/**
 * Book codes follow the documented catalogue conventions (progress-status/02-books-and-learning-content/books/README.md):
 * a pathway edition (YE-01), a course volume (A02-01), or a course-level
 * core-textbook placeholder for a planned multi-volume textbook (A05).
 */
export const bookCodeSchema = z
  .string()
  .regex(
    /^[A-Z]\d{2}(?:-\d{2})?$|^[A-Z]{2}-\d{2}$/,
    "Book code format: pathway ID (YE-01), course volume (A02-01) or course-level core textbook (A05)",
  );

// ---------------------------------------------------------------------------
// Catalogue value sets
// ---------------------------------------------------------------------------

export const DIFFICULTY_LEVELS = ["beginner", "intermediate", "advanced"] as const;
export const difficultySchema = z.enum(DIFFICULTY_LEVELS);

export const ENROLLMENT_STATUSES = ["active", "paused", "completed"] as const;
export const LESSON_PROGRESS_STATUSES = ["not_started", "in_progress", "completed"] as const;

export const BOOKMARK_ENTITY_TYPES = ["book", "chapter", "lesson", "resource"] as const;
export const REVIEW_ENTITY_TYPES = ["course", "book", "chapter", "lesson"] as const;
export const TRANSLATION_ENTITY_TYPES = [
  "programme",
  "school",
  "pathway",
  "course",
  "book",
  "volume",
  "unit",
  "chapter",
  "lesson",
  "resource",
] as const;
export const TRANSLATION_FIELDS = ["title", "summary", "description", "objectives", "outcomes"] as const;

export const REVIEW_DECISIONS = ["approved", "changes_requested", "informational"] as const;

export const GUARDIAN_RELATIONS = ["parent", "guardian", "other"] as const;

export const MEDIA_TYPES = ["image", "audio", "video", "document"] as const;
export const RESOURCE_TYPES = ["pdf", "worksheet", "audio", "video", "link", "template", "other"] as const;
export const QUESTION_TYPES = ["mcq", "true_false", "short_answer", "long_answer", "matching"] as const;
export const SUBMISSION_STATUSES = ["submitted", "graded", "returned"] as const;

// ---------------------------------------------------------------------------
// JSON list helpers (stored as serialized JSON strings in the database)
// ---------------------------------------------------------------------------

export const stringListSchema = z.array(z.string().min(1)).max(200);

/** Parse a stored JSON string list; returns [] for null/invalid input. */
export function parseStringList(value: string | null | undefined): string[] {
  if (!value) return [];
  try {
    const result = stringListSchema.safeParse(JSON.parse(value));
    return result.success ? result.data : [];
  } catch {
    return [];
  }
}

/** Serialize a string list for storage. Throws when invalid. */
export function serializeStringList(list: string[]): string {
  return JSON.stringify(stringListSchema.parse(list));
}

// ---------------------------------------------------------------------------
// Pagination
// ---------------------------------------------------------------------------

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  perPage: z.coerce.number().int().min(1).max(100).default(24),
});

export type Pagination = z.infer<typeof paginationSchema>;
