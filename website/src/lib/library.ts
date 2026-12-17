/**
 * Library service — books, table of contents, chapters and blocks.
 *
 * Powers the digital library and reading experience (Phase 7). Blocks are
 * returned with their parsed payloads (Zod-validated) via `chapterView`.
 *
 * Public-draft reading (decision progress-status/00-project-foundation/decisions/0003-public-draft-reading.md):
 * a book whose status is IN_PROGRESS shares its drafted chapters publicly,
 * clearly labelled as editorial drafts pending scholarly review. Every
 * other book serves only PUBLISHED chapters.
 */
import { prisma } from "./db";
import type { Prisma } from "@prisma/client";
import { parseBlockData } from "./validation/blocks";
import type { ContentBlockPayload } from "./validation/blocks";
import type { PublishingStatus } from "./validation/common";

const notDeleted = { deletedAt: null } as const;

const LIBRARY_STATUSES: PublishingStatus[] = [
  "PLANNED",
  "IN_PROGRESS",
  "PUBLISHED",
];

// ---------------------------------------------------------------------------
// Books
// ---------------------------------------------------------------------------

/**
 * Script-aware language hint for titles. Books are Urdu-first, but planned
 * catalogue entries carry the English outline titles from the planning
 * documents until an Urdu manuscript exists. Detection is by script: any
 * Arabic-script character marks the title as Urdu (RTL, Nastaliq).
 */
const ARABIC_SCRIPT_RE =
  /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

export function titleLangFor(text: string): "ur" | "en" {
  return ARABIC_SCRIPT_RE.test(text) ? "ur" : "en";
}

export const bookInclude = {
  course: { include: { school: true } },
  pathway: true,
  coverMedia: true,
  volumes: {
    orderBy: { order: "asc" as const },
    include: {
      units: { orderBy: { order: "asc" as const } },
    },
  },
  units: { orderBy: { order: "asc" as const } },
  chapters: {
    where: notDeleted,
    orderBy: { order: "asc" as const },
    include: { lessons: { where: notDeleted, orderBy: { order: "asc" as const } } },
  },
} as const;

export type BookDetail = Prisma.BookGetPayload<{ include: typeof bookInclude }>;

export async function listBooks(options?: {
  pathwaySlug?: string;
  courseSlug?: string;
  includeUnpublished?: boolean;
}): Promise<BookDetail[]> {
  return prisma.book.findMany({
    where: {
      ...notDeleted,
      status: options?.includeUnpublished ? undefined : { in: LIBRARY_STATUSES },
      ...(options?.pathwaySlug
        ? { pathway: { slug: options.pathwaySlug } }
        : {}),
      ...(options?.courseSlug
        ? { course: { slug: options.courseSlug } }
        : {}),
    },
    orderBy: { order: "asc" },
    include: bookInclude,
  });
}

export async function getBookBySlug(
  slug: string,
  options?: { includeUnpublished?: boolean },
): Promise<BookDetail | null> {
  return prisma.book.findFirst({
    where: {
      slug,
      ...notDeleted,
      ...(options?.includeUnpublished
        ? {}
        : { status: { in: LIBRARY_STATUSES } }),
    },
    include: bookInclude,
  });
}

// (Rendering helpers for books are added in Phase 7 when the reading
// interface is built; `BookDetail` already carries the full TOC.)

// ---------------------------------------------------------------------------
// Chapters and blocks
// ---------------------------------------------------------------------------

/** A book in IN_PROGRESS state shares its drafted chapters publicly. */
export function isPublicDraftBook(book: { status: string }): boolean {
  return book.status === "IN_PROGRESS";
}

/** Chapter statuses a visitor may open in the reader for this book. */
export function readableChapterStatuses(
  book: { status: string },
): PublishingStatus[] {
  return isPublicDraftBook(book)
    ? ["DRAFT", "PUBLISHED"]
    : ["PUBLISHED"];
}

export const chapterInclude = {
  book: { include: { course: { include: { school: true } }, pathway: true } },
  unit: true,
  lessons: { where: notDeleted, orderBy: { order: "asc" as const } },
  blocks: { orderBy: { order: "asc" as const } },
} as const;

export type ChapterDetail = Prisma.ChapterGetPayload<{
  include: typeof chapterInclude;
}>;

export async function getChapterBySlug(
  bookSlug: string,
  chapterSlug: string,
  options?: { includeUnpublished?: boolean },
): Promise<ChapterDetail | null> {
  // The book row is needed first: a public-draft book also serves DRAFT
  // chapters (with the honest banner); other books serve PUBLISHED only.
  const book = await prisma.book.findFirst({
    where: { slug: bookSlug, ...notDeleted },
    select: { status: true },
  });
  if (!book) return null;
  const statuses = options?.includeUnpublished
    ? undefined
    : { in: readableChapterStatuses(book) };

  return prisma.chapter.findFirst({
    where: {
      slug: chapterSlug,
      ...notDeleted,
      book: { slug: bookSlug, ...notDeleted },
      ...(statuses ? { status: statuses } : {}),
    },
    include: chapterInclude,
  });
}

export interface ParsedBlock {
  id: string;
  order: number;
  lessonId: string | null;
  type: ContentBlockPayload["type"];
  data: ContentBlockPayload["data"];
}

export interface ChapterView extends Omit<ChapterDetail, "blocks"> {
  blocks: ParsedBlock[];
}

/**
 * Parse a chapter's block payloads into validated, typed objects.
 * Invalid block payloads throw BlockValidationError — the reading interface
 * must never render unvalidated content data.
 */
export function chapterView(chapter: ChapterDetail): ChapterView {
  const { blocks, ...rest } = chapter;
  return {
    ...rest,
    blocks: blocks.map((b) => ({
      id: b.id,
      order: b.order,
      lessonId: b.lessonId,
      type: b.type as ContentBlockPayload["type"],
      data: parseBlockData(b.type, b.data),
    })),
  };
}
