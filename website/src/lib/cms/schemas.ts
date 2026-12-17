/**
 * CMS form input schemas (Phase 8).
 *
 * These schemas validate what the admin forms submit (plain strings from
 * FormData) before the entity services write to the database. They reuse
 * the shared primitives from src/lib/validation/common.ts so the CMS and
 * the public site enforce identical slug/code/status rules.
 *
 * Empty optional strings arrive from forms as "" — normalised to
 * undefined by `emptyToUndef` so optional fields never store empty
 * strings.
 */
import { z } from "zod";
import {
  slugSchema,
  courseCodeSchema,
  bookCodeSchema,
  difficultySchema,
  MEDIA_TYPES,
  PUBLISHING_STATUSES,
} from "../validation/common";

export function emptyToUndef(value: string | null | undefined): string | undefined {
  if (value === null || value === undefined) return undefined;
  const trimmed = value.trim();
  return trimmed === "" ? undefined : trimmed;
}

/** Read a form value; empty becomes undefined. */
export function formString(formData: FormData, key: string): string | undefined {
  return emptyToUndef(formData.get(key) as string | null);
}

/** Read an optional integer form value; empty/invalid becomes undefined. */
export function formInt(formData: FormData, key: string): number | undefined {
  const raw = formString(formData, key);
  if (raw === undefined) return undefined;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) ? parsed : undefined;
}

/** Read a multi-line textarea into a string list (one item per line). */
export function formLines(formData: FormData, key: string): string[] {
  const raw = formData.get(key);
  if (typeof raw !== "string") return [];
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

// ---------------------------------------------------------------------------
// Schools and pathways
// ---------------------------------------------------------------------------

export const schoolInputSchema = z.object({
  code: z
    .string()
    .trim()
    .regex(/^[A-E]$/, "School code is a single letter A–E"),
  slug: slugSchema,
  title: z.string().trim().min(1).max(200),
  focus: z.string().max(300).optional(),
  introduction: z.string().max(5_000).optional(),
  progression: z.string().max(5_000).optional(),
  objectives: z.array(z.string().min(1).max(1_000)).max(200).default([]),
  outcomes: z.array(z.string().min(1).max(1_000)).max(200).default([]),
  order: z.number().int().min(0).default(0),
});

export const pathwayInputSchema = z.object({
  code: z
    .string()
    .trim()
    .regex(/^[A-Z]{2}$/, "Pathway code is two letters, e.g. YE"),
  slug: slugSchema,
  title: z.string().trim().min(1).max(200),
  description: z.string().max(5_000).optional(),
  guardianNote: z.string().max(5_000).optional(),
  ageMin: z.number().int().min(3).max(100).optional(),
  ageMax: z.number().int().min(3).max(100).optional(),
  order: z.number().int().min(0).default(0),
});

// ---------------------------------------------------------------------------
// Courses
// ---------------------------------------------------------------------------

export const courseInputSchema = z.object({
  code: courseCodeSchema,
  slug: slugSchema,
  title: z.string().trim().min(1).max(300),
  summary: z.string().max(1_000).optional(),
  description: z.string().max(20_000).optional(),
  objectives: z.array(z.string().min(1).max(1_000)).max(200).default([]),
  completionRequirements: z.array(z.string().min(1).max(1_000)).max(200).default([]),
  difficulty: difficultySchema.optional(),
  targetAgeNote: z.string().max(200).optional(),
  order: z.number().int().min(0).default(0),
});

// ---------------------------------------------------------------------------
// Books and volumes
// ---------------------------------------------------------------------------

export const bookInputSchema = z.object({
  code: bookCodeSchema,
  slug: slugSchema,
  title: z.string().trim().min(1).max(300),
  summary: z.string().max(1_000).optional(),
  description: z.string().max(20_000).optional(),
  order: z.number().int().min(0).default(0),
});

export const volumeInputSchema = z.object({
  title: z.string().trim().min(1).max(300),
  description: z.string().max(2_000).optional(),
  order: z.number().int().min(0).default(0),
});

// ---------------------------------------------------------------------------
// Units, chapters, lessons
// ---------------------------------------------------------------------------

export const unitInputSchema = z.object({
  title: z.string().trim().min(1).max(300),
  description: z.string().max(2_000).optional(),
  order: z.number().int().min(0).default(0),
});

export const chapterInputSchema = z.object({
  title: z.string().trim().min(1).max(300),
  slug: slugSchema,
  summary: z.string().max(1_000).optional(),
  readingMinutes: z.number().int().min(1).max(600).optional(),
  order: z.number().int().min(0).default(0),
});

export const lessonInputSchema = z.object({
  title: z.string().trim().min(1).max(300),
  summary: z.string().max(1_000).optional(),
  durationMinutes: z.number().int().min(1).max(600).optional(),
  order: z.number().int().min(0).default(0),
});

// ---------------------------------------------------------------------------
// Status and media
// ---------------------------------------------------------------------------

export const statusChangeSchema = z.object({
  status: z.enum(PUBLISHING_STATUSES),
});

export const mediaRegisterSchema = z
  .object({
    url: z.string().url().max(2_000),
    type: z.enum(MEDIA_TYPES),
    mimeType: z.string().max(200).optional(),
    altText: z.string().max(1_000).optional(),
    altTextEn: z.string().max(1_000).optional(),
    caption: z.string().max(1_000).optional(),
  })
  .refine((d) => d.type !== "image" || Boolean(d.altText?.trim()), {
    message: "Alt text is required for images (accessibility)",
    path: ["altText"],
  });

export const mediaMetaSchema = z.object({
  altText: z.string().max(1_000).optional(),
  altTextEn: z.string().max(1_000).optional(),
  caption: z.string().max(1_000).optional(),
});

/** MIME allowlist for uploads. SVG is excluded (inline-script risk). */
export const UPLOAD_MIME_ALLOWLIST = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
  "audio/mpeg",
  "audio/mp4",
  "audio/ogg",
  "audio/wav",
  "video/mp4",
  "video/webm",
  "application/pdf",
] as const;

export const MAX_UPLOAD_BYTES = 25 * 1024 * 1024;

/** Format Zod issues into a field→message map for form rendering. */
export function fieldErrorsOf(error: z.ZodError): Record<string, string> {
  const map: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_";
    if (!map[key]) map[key] = issue.message;
  }
  return map;
}
