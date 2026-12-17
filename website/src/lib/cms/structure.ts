/**
 * Book structure management (Phase 8): units, chapters and lessons,
 * including ordering. Chapters and lessons soft-delete; volumes and units
 * are structural rows and refuse deletion while children are attached,
 * so non-technical editors can never orphan content by accident.
 */
import type { Prisma } from "@prisma/client";
import { prisma } from "../db";
import { requirePermissionAs } from "../auth";
import { CmsError } from "./service-utils";
import { writeAudit } from "./audit";
import type { z } from "zod";
import type { unitInputSchema, chapterInputSchema, lessonInputSchema } from "./schemas";

type UnitInput = z.infer<typeof unitInputSchema>;
type ChapterInput = z.infer<typeof chapterInputSchema>;
type LessonInput = z.infer<typeof lessonInputSchema>;

const chapterLessonsInclude = {
  lessons: { where: { deletedAt: null }, orderBy: { order: "asc" as const } },
} satisfies Prisma.ChapterInclude;

/** Full structure of a book: volumes → units, plus direct units/chapters. */
export async function getBookStructure(bookId: string) {
  const book = await prisma.book.findFirst({
    where: { id: bookId, deletedAt: null },
    select: {
      id: true,
      code: true,
      slug: true,
      title: true,
      status: true,
      volumes: {
        orderBy: { order: "asc" },
        include: { units: { orderBy: { order: "asc" } } },
      },
      units: { orderBy: { order: "asc" } },
      chapters: {
        where: { deletedAt: null },
        orderBy: { order: "asc" },
        include: chapterLessonsInclude,
      },
    },
  });
  if (!book) throw new CmsError("That book no longer exists.");
  return book;
}

/** Books for the structure page picker. */
export async function listBooksForPicker() {
  return prisma.book.findMany({
    where: { deletedAt: null },
    orderBy: { order: "asc" },
    select: { id: true, code: true, title: true, status: true },
  });
}

// ---------------------------------------------------------------------------
// Units
// ---------------------------------------------------------------------------

export async function createUnit(
  actorId: string,
  bookId: string,
  input: UnitInput,
  options: { volumeId?: string },
): Promise<void> {
  await requirePermissionAs(actorId, "content.create");
  await prisma.unit.create({
    data: { bookId, ...input, ...(options.volumeId ? { volumeId: options.volumeId } : {}) },
  });
  await writeAudit({
    actorId,
    action: "unit.create",
    entityType: "book",
    entityId: bookId,
    metadata: { title: input.title },
  });
}

export async function updateUnit(actorId: string, unitId: string, input: UnitInput): Promise<void> {
  await requirePermissionAs(actorId, "content.edit.any");
  const existing = await prisma.unit.findUnique({ where: { id: unitId } });
  if (!existing) throw new CmsError("That unit no longer exists.");
  await prisma.unit.update({ where: { id: unitId }, data: input });
  await writeAudit({
    actorId,
    action: "unit.update",
    entityType: "unit",
    entityId: unitId,
    metadata: { title: input.title },
  });
}

export async function deleteUnit(actorId: string, unitId: string): Promise<void> {
  await requirePermissionAs(actorId, "content.edit.any");
  const chapters = await prisma.chapter.count({
    where: { unitId, deletedAt: null },
  });
  if (chapters > 0) {
    throw new CmsError(`This unit still contains ${chapters} chapter(s). Delete or move them first.`);
  }
  await prisma.unit.delete({ where: { id: unitId } });
  await writeAudit({ actorId, action: "unit.delete", entityType: "unit", entityId: unitId });
}

// ---------------------------------------------------------------------------
// Chapters
// ---------------------------------------------------------------------------

export async function createChapter(
  actorId: string,
  bookId: string,
  input: ChapterInput,
  options: { unitId?: string },
): Promise<void> {
  await requirePermissionAs(actorId, "content.create");
  // Slug uniqueness within the book with a friendly message.
  const clash = await prisma.chapter.findFirst({
    where: { bookId, slug: input.slug, deletedAt: null },
  });
  if (clash) {
    throw new CmsError(`The slug "${input.slug}" is already used by another chapter of this book.`, {
      slug: "Already used in this book",
    });
  }
  await prisma.chapter.create({
    data: {
      bookId,
      unitId: options.unitId ?? null,
      title: input.title,
      slug: input.slug,
      summary: input.summary,
      readingMinutes: input.readingMinutes,
      order: input.order,
      status: "PLANNED",
    },
  });
  await writeAudit({
    actorId,
    action: "chapter.create",
    entityType: "chapter",
    metadata: { bookId, title: input.title, slug: input.slug },
    entityId: bookId,
  });
}

export async function updateChapter(
  actorId: string,
  chapterId: string,
  input: ChapterInput,
): Promise<void> {
  await requirePermissionAs(actorId, "content.edit.any");
  const existing = await prisma.chapter.findFirst({
    where: { id: chapterId, deletedAt: null },
  });
  if (!existing) throw new CmsError("That chapter no longer exists.");
  const clash = await prisma.chapter.findFirst({
    where: { bookId: existing.bookId, slug: input.slug, deletedAt: null, id: { not: chapterId } },
  });
  if (clash) {
    throw new CmsError(`The slug "${input.slug}" is already used by another chapter of this book.`, {
      slug: "Already used in this book",
    });
  }
  await prisma.chapter.update({
    where: { id: chapterId },
    data: {
      title: input.title,
      slug: input.slug,
      summary: input.summary,
      readingMinutes: input.readingMinutes,
      order: input.order,
    },
  });
  await writeAudit({
    actorId,
    action: "chapter.update",
    entityType: "chapter",
    entityId: chapterId,
    metadata: { title: input.title },
  });
}

export async function deleteChapter(actorId: string, chapterId: string): Promise<void> {
  await requirePermissionAs(actorId, "content.edit.any");
  await prisma.chapter.update({ where: { id: chapterId }, data: { deletedAt: new Date() } });
  await writeAudit({
    actorId,
    action: "chapter.delete",
    entityType: "chapter",
    entityId: chapterId,
  });
}

// ---------------------------------------------------------------------------
// Lessons
// ---------------------------------------------------------------------------

export async function createLesson(
  actorId: string,
  chapterId: string,
  input: LessonInput,
): Promise<void> {
  await requirePermissionAs(actorId, "content.create");
  await prisma.lesson.create({ data: { chapterId, ...input, status: "PLANNED" } });
  await writeAudit({
    actorId,
    action: "lesson.create",
    entityType: "chapter",
    entityId: chapterId,
    metadata: { title: input.title },
  });
}

export async function updateLesson(
  actorId: string,
  lessonId: string,
  input: LessonInput,
): Promise<void> {
  await requirePermissionAs(actorId, "content.edit.any");
  const existing = await prisma.lesson.findFirst({
    where: { id: lessonId, deletedAt: null },
  });
  if (!existing) throw new CmsError("That lesson no longer exists.");
  await prisma.lesson.update({ where: { id: lessonId }, data: input });
  await writeAudit({
    actorId,
    action: "lesson.update",
    entityType: "lesson",
    entityId: lessonId,
    metadata: { title: input.title },
  });
}

export async function deleteLesson(actorId: string, lessonId: string): Promise<void> {
  await requirePermissionAs(actorId, "content.edit.any");
  await prisma.lesson.update({ where: { id: lessonId }, data: { deletedAt: new Date() } });
  await writeAudit({
    actorId,
    action: "lesson.delete",
    entityType: "lesson",
    entityId: lessonId,
  });
}

// ---------------------------------------------------------------------------
// Ordering (swap with the adjacent sibling)
// ---------------------------------------------------------------------------

async function swapOrder(
  kind: "unit" | "chapter" | "lesson",
  firstId: string,
  firstOrder: number,
  secondId: string,
  secondOrder: number,
): Promise<void> {
  const updates: Prisma.PrismaPromise<unknown>[] = [];
  if (kind === "unit") {
    updates.push(
      prisma.unit.update({ where: { id: firstId }, data: { order: secondOrder } }),
      prisma.unit.update({ where: { id: secondId }, data: { order: firstOrder } }),
    );
  } else if (kind === "chapter") {
    updates.push(
      prisma.chapter.update({ where: { id: firstId }, data: { order: secondOrder } }),
      prisma.chapter.update({ where: { id: secondId }, data: { order: firstOrder } }),
    );
  } else {
    updates.push(
      prisma.lesson.update({ where: { id: firstId }, data: { order: secondOrder } }),
      prisma.lesson.update({ where: { id: secondId }, data: { order: firstOrder } }),
    );
  }
  await prisma.$transaction(updates);
}

/** Move a unit/chapter/lesson one position up or down among its siblings. */
export async function moveEntry(
  actorId: string,
  kind: "unit" | "chapter" | "lesson",
  id: string,
  direction: "up" | "down",
): Promise<void> {
  await requirePermissionAs(actorId, "content.edit.any");

  const siblings = await loadSiblings(kind, id);
  const index = siblings.findIndex((s) => s.id === id);
  if (index === -1) throw new CmsError("That entry no longer exists.");
  const targetIndex = direction === "up" ? index - 1 : index + 1;
  if (targetIndex < 0 || targetIndex >= siblings.length) {
    throw new CmsError(direction === "up" ? "Already at the top." : "Already at the bottom.");
  }
  const target = siblings[targetIndex];
  await swapOrder(kind, id, siblings[index].order, target.id, target.order);
  await writeAudit({
    actorId,
    action: `${kind}.move`,
    entityType: kind,
    entityId: id,
    metadata: { direction },
  });
}

async function loadSiblings(kind: "unit" | "chapter" | "lesson", id: string) {
  if (kind === "unit") {
    const unit = await prisma.unit.findUnique({ where: { id } });
    if (!unit) return [];
    return prisma.unit.findMany({
      where: { bookId: unit.bookId, volumeId: unit.volumeId },
      orderBy: { order: "asc" },
      select: { id: true, order: true },
    });
  }
  if (kind === "chapter") {
    const chapter = await prisma.chapter.findUnique({ where: { id } });
    if (!chapter) return [];
    return prisma.chapter.findMany({
      where: { bookId: chapter.bookId, unitId: chapter.unitId, deletedAt: null },
      orderBy: { order: "asc" },
      select: { id: true, order: true },
    });
  }
  const lesson = await prisma.lesson.findUnique({ where: { id } });
  if (!lesson) return [];
  return prisma.lesson.findMany({
    where: { chapterId: lesson.chapterId, deletedAt: null },
    orderBy: { order: "asc" },
    select: { id: true, order: true },
  });
}
