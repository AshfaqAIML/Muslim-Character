/**
 * Book and volume management (Phase 8). Books carry the library
 * presentation; their structure (volumes, units, chapters) is managed in
 * cms/structure.ts.
 */
import { prisma } from "../db";
import { requirePermissionAs } from "../auth";
import { CmsError } from "./service-utils";
import { writeAudit } from "./audit";
import type { z } from "zod";
import type { bookInputSchema, volumeInputSchema } from "./schemas";

type BookInput = z.infer<typeof bookInputSchema>;
type VolumeInput = z.infer<typeof volumeInputSchema>;

export async function listBooks() {
  return prisma.book.findMany({
    where: { deletedAt: null },
    orderBy: [{ course: { order: "asc" } }, { order: "asc" }],
    include: {
      course: { select: { code: true, title: true } },
      pathway: { select: { code: true, title: true } },
      _count: { select: { chapters: { where: { deletedAt: null } } } },
    },
  });
}

export async function getBookDetail(bookId: string) {
  return prisma.book.findFirst({
    where: { id: bookId, deletedAt: null },
    include: {
      course: { select: { id: true, code: true, title: true } },
      pathway: { select: { id: true, code: true, title: true } },
      coverMedia: true,
      volumes: { orderBy: { order: "asc" } },
      chapters: {
        where: { deletedAt: null },
        orderBy: { order: "asc" },
        select: { id: true, title: true, slug: true, status: true, order: true, unitId: true },
      },
    },
  });
}

export async function createBook(
  actorId: string,
  input: BookInput,
  options: { courseId?: string; pathwayId?: string },
): Promise<string> {
  await requirePermissionAs(actorId, "content.create");
  const book = await prisma.book.create({
    data: {
      code: input.code,
      slug: input.slug,
      title: input.title,
      summary: input.summary,
      description: input.description,
      order: input.order,
      status: "PLANNED",
      ...(options.courseId ? { courseId: options.courseId } : {}),
      ...(options.pathwayId ? { pathwayId: options.pathwayId } : {}),
    },
    select: { id: true },
  });
  await writeAudit({
    actorId,
    action: "book.create",
    entityType: "book",
    entityId: book.id,
    metadata: { code: input.code, title: input.title },
  });
  return book.id;
}

export async function updateBook(
  actorId: string,
  bookId: string,
  input: BookInput,
  options: { courseId?: string; pathwayId?: string; coverMediaId?: string },
): Promise<void> {
  await requirePermissionAs(actorId, "content.edit.any");
  const existing = await prisma.book.findFirst({ where: { id: bookId, deletedAt: null } });
  if (!existing) throw new CmsError("That book no longer exists.");

  await prisma.book.update({
    where: { id: bookId },
    data: {
      code: input.code,
      slug: input.slug,
      title: input.title,
      summary: input.summary,
      description: input.description,
      order: input.order,
      courseId: options.courseId ?? null,
      pathwayId: options.pathwayId ?? null,
      coverMediaId: options.coverMediaId ?? null,
    },
  });
  await writeAudit({
    actorId,
    action: "book.update",
    entityType: "book",
    entityId: bookId,
    metadata: { code: input.code },
  });
}

export async function deleteBook(actorId: string, bookId: string): Promise<void> {
  await requirePermissionAs(actorId, "content.edit.any");
  const chapters = await prisma.chapter.count({
    where: { bookId, deletedAt: null },
  });
  if (chapters > 0) {
    throw new CmsError(
      `This book still has ${chapters} chapter${chapters === 1 ? "" : "s"}. Archive or delete them first.`,
    );
  }
  await prisma.book.update({ where: { id: bookId }, data: { deletedAt: new Date() } });
  await writeAudit({
    actorId,
    action: "book.delete",
    entityType: "book",
    entityId: bookId,
  });
}

// ---------------------------------------------------------------------------
// Volumes (hard structure — refused while units are attached)
// ---------------------------------------------------------------------------

export async function createVolume(
  actorId: string,
  bookId: string,
  input: VolumeInput,
): Promise<void> {
  await requirePermissionAs(actorId, "content.create");
  await prisma.volume.create({ data: { bookId, ...input } });
  await writeAudit({
    actorId,
    action: "volume.create",
    entityType: "book",
    entityId: bookId,
    metadata: { title: input.title },
  });
}

export async function updateVolume(
  actorId: string,
  volumeId: string,
  input: VolumeInput,
): Promise<void> {
  await requirePermissionAs(actorId, "content.edit.any");
  const existing = await prisma.volume.findUnique({ where: { id: volumeId } });
  if (!existing) throw new CmsError("That volume no longer exists.");
  await prisma.volume.update({ where: { id: volumeId }, data: input });
  await writeAudit({
    actorId,
    action: "volume.update",
    entityType: "volume",
    entityId: volumeId,
    metadata: { title: input.title },
  });
}

export async function deleteVolume(actorId: string, volumeId: string): Promise<void> {
  await requirePermissionAs(actorId, "content.edit.any");
  const units = await prisma.unit.count({ where: { volumeId } });
  if (units > 0) {
    throw new CmsError(`This volume still contains ${units} unit(s). Delete or move them first.`);
  }
  await prisma.volume.delete({ where: { id: volumeId } });
  await writeAudit({
    actorId,
    action: "volume.delete",
    entityType: "volume",
    entityId: volumeId,
  });
}
