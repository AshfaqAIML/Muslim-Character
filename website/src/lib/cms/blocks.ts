/**
 * Content block management (Phase 8) — the structured block editor's
 * service layer. Block payloads are validated by the shared Zod schemas
 * (src/lib/validation/blocks.ts) — the same schemas the public reader
 * uses to parse — so nothing invalid can enter the database through the
 * CMS.
 */
import { prisma } from "../db";
import { requirePermissionAs } from "../auth";
import { CmsError } from "./service-utils";
import { writeAudit } from "./audit";
import {
  isBlockType,
  serializeBlockData,
  parseBlockData,
  type BlockType,
  type ContentBlockPayload,
} from "../validation/blocks";

export interface ParsedBlockRow {
  id: string;
  type: BlockType;
  order: number;
  lessonId: string | null;
  data: ContentBlockPayload["data"];
}

/** All blocks of a chapter (optionally filtered to one lesson / chapter-level). */
export async function listBlocks(
  chapterId: string,
  scope: "chapter" | "lesson",
  lessonId?: string,
): Promise<ParsedBlockRow[]> {
  const where =
    scope === "lesson" && lessonId
      ? { chapterId, lessonId }
      : { chapterId, lessonId: null };
  const rows = await prisma.contentBlock.findMany({
    where,
    orderBy: { order: "asc" },
  });
  return rows.map((row) => ({
    id: row.id,
    type: row.type as BlockType,
    order: row.order,
    lessonId: row.lessonId,
    data: parseBlockData(row.type, row.data),
  }));
}

export async function createBlock(
  actorId: string,
  params: { chapterId: string; lessonId?: string; type: BlockType; data: unknown; order?: number },
): Promise<string> {
  await requirePermissionAs(actorId, "content.create");
  const chapter = await prisma.chapter.findFirst({
    where: { id: params.chapterId, deletedAt: null },
  });
  if (!chapter) throw new CmsError("That chapter no longer exists.");
  if (params.lessonId) {
    const lesson = await prisma.lesson.findFirst({
      where: { id: params.lessonId, chapterId: params.chapterId, deletedAt: null },
    });
    if (!lesson) throw new CmsError("That lesson does not belong to this chapter.");
  }
  if (!isBlockType(params.type)) throw new CmsError("Unknown block type.");

  const serialized = serializeBlockData(params.type, params.data);

  const maxOrder = await prisma.contentBlock.findFirst({
    where: { chapterId: params.chapterId, lessonId: params.lessonId ?? null },
    orderBy: { order: "desc" },
    select: { order: true },
  });

  const block = await prisma.contentBlock.create({
    data: {
      chapterId: params.chapterId,
      lessonId: params.lessonId ?? null,
      type: params.type,
      data: serialized,
      order: params.order ?? (maxOrder?.order ?? -1) + 1,
    },
    select: { id: true },
  });

  await writeAudit({
    actorId,
    action: "block.create",
    entityType: "chapter",
    entityId: params.chapterId,
    metadata: { blockId: block.id, type: params.type },
  });
  return block.id;
}

export async function updateBlock(
  actorId: string,
  blockId: string,
  data: unknown,
): Promise<void> {
  await requirePermissionAs(actorId, "content.edit.any");
  const existing = await prisma.contentBlock.findUnique({ where: { id: blockId } });
  if (!existing) throw new CmsError("That block no longer exists.");
  const serialized = serializeBlockData(existing.type as BlockType, data);
  await prisma.contentBlock.update({ where: { id: blockId }, data: { data: serialized } });
  await writeAudit({
    actorId,
    action: "block.update",
    entityType: "chapter",
    entityId: existing.chapterId,
    metadata: { blockId, type: existing.type },
  });
}

export async function deleteBlock(actorId: string, blockId: string): Promise<void> {
  await requirePermissionAs(actorId, "content.edit.any");
  const existing = await prisma.contentBlock.findUnique({ where: { id: blockId } });
  if (!existing) throw new CmsError("That block no longer exists.");
  await prisma.contentBlock.delete({ where: { id: blockId } });
  await writeAudit({
    actorId,
    action: "block.delete",
    entityType: "chapter",
    entityId: existing.chapterId,
    metadata: { blockId, type: existing.type },
  });
}

/** Swap a block with its neighbour to reorder. */
export async function moveBlock(
  actorId: string,
  blockId: string,
  direction: "up" | "down",
): Promise<void> {
  await requirePermissionAs(actorId, "content.edit.any");
  const block = await prisma.contentBlock.findUnique({ where: { id: blockId } });
  if (!block) throw new CmsError("That block no longer exists.");
  const siblings = await prisma.contentBlock.findMany({
    where: { chapterId: block.chapterId, lessonId: block.lessonId },
    orderBy: { order: "asc" },
    select: { id: true, order: true },
  });
  const index = siblings.findIndex((s) => s.id === blockId);
  const targetIndex = direction === "up" ? index - 1 : index + 1;
  if (targetIndex < 0 || targetIndex >= siblings.length) {
    throw new CmsError(direction === "up" ? "Already at the top." : "Already at the bottom.");
  }
  const target = siblings[targetIndex];
  await prisma.$transaction([
    prisma.contentBlock.update({ where: { id: blockId }, data: { order: target.order } }),
    prisma.contentBlock.update({ where: { id: target.id }, data: { order: block.order } }),
  ]);
  await writeAudit({
    actorId,
    action: "block.move",
    entityType: "chapter",
    entityId: block.chapterId,
    metadata: { blockId, direction },
  });
}

/** Chapters with block counts, for the editor's picker. */
export async function listChaptersForPicker(bookId?: string) {
  return prisma.chapter.findMany({
    where: { deletedAt: null, ...(bookId ? { bookId } : {}) },
    orderBy: { order: "asc" },
    select: {
      id: true,
      title: true,
      slug: true,
      status: true,
      order: true,
      book: { select: { id: true, code: true, title: true } },
      lessons: {
        where: { deletedAt: null },
        orderBy: { order: "asc" },
        select: { id: true, title: true },
      },
      _count: { select: { blocks: true } },
    },
  });
}
