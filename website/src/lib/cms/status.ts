/**
 * Publishing lifecycle for CMS entities (Phase 8).
 *
 * Status changes follow the STATUS_TRANSITIONS matrix from
 * src/lib/validation/common.ts. Publishing (→ PUBLISHED) additionally
 * writes an immutable PublicationVersion snapshot so corrections stay
 * reversible and version history is available before the review board
 * UI arrives in Phase 9.
 */
import { prisma } from "../db";
import {
  canTransition,
  STATUS_TRANSITIONS,
  type PublishingStatus,
} from "../validation/common";
import { CmsError } from "./service-utils";
import { writeAudit } from "./audit";

export type SnapshotEntityType = "course" | "book" | "chapter" | "lesson";

export async function changeEntityStatus(params: {
  actorId: string;
  entityType: SnapshotEntityType;
  entityId: string;
  to: PublishingStatus;
}): Promise<void> {
  const { actorId, entityType, entityId, to } = params;

  const current = await loadStatus(entityType, entityId);
  if (!current) throw new CmsError("That entry no longer exists.");
  if (current === to) throw new CmsError(`The entry is already ${to}.`);
  if (!canTransition(current, to)) {
    throw new CmsError(`Cannot move from ${current} to ${to}. Allowed: ${
      STATUS_TRANSITIONS[current].join(", ")
    }`);
  }

  const now = new Date();
  switch (entityType) {
    case "course":
      await prisma.course.update({
        where: { id: entityId },
        data: { status: to, ...(to === "PUBLISHED" ? { publishedAt: now } : {}) },
      });
      break;
    case "book":
      await prisma.book.update({
        where: { id: entityId },
        data: { status: to, ...(to === "PUBLISHED" ? { publishedAt: now } : {}) },
      });
      break;
    case "chapter":
      await prisma.chapter.update({
        where: { id: entityId },
        data: { status: to, ...(to === "PUBLISHED" ? { publishedAt: now } : {}) },
      });
      break;
    case "lesson":
      await prisma.lesson.update({
        where: { id: entityId },
        data: { status: to },
      });
      break;
  }

  if (to === "PUBLISHED") {
    await snapshotEntity(entityType, entityId, actorId);
  }

  await writeAudit({
    actorId,
    action: `${entityType}.status`,
    entityType,
    entityId,
    metadata: { from: current, to },
  });
}

async function loadStatus(
  entityType: SnapshotEntityType,
  entityId: string,
): Promise<PublishingStatus | null> {
  switch (entityType) {
    case "course":
      return (await prisma.course.findUnique({ where: { id: entityId }, select: { status: true } }))?.status as PublishingStatus ?? null;
    case "book":
      return (await prisma.book.findUnique({ where: { id: entityId }, select: { status: true } }))?.status as PublishingStatus ?? null;
    case "chapter":
      return (await prisma.chapter.findUnique({ where: { id: entityId }, select: { status: true } }))?.status as PublishingStatus ?? null;
    case "lesson":
      return (await prisma.lesson.findUnique({ where: { id: entityId }, select: { status: true } }))?.status as PublishingStatus ?? null;
  }
}

/**
 * Write an immutable PublicationVersion snapshot of the entity together
 * with the content that belongs to it (mappings, volumes, blocks).
 */
export async function snapshotEntity(
  entityType: SnapshotEntityType,
  entityId: string,
  actorId: string,
): Promise<void> {
  let snapshot: Record<string, unknown>;
  switch (entityType) {
    case "course": {
      const course = await prisma.course.findUnique({
        where: { id: entityId },
        include: { pathways: { include: { pathway: true } }, school: true },
      });
      if (!course) throw new CmsError("Course not found");
      snapshot = { course } as Record<string, unknown>;
      break;
    }
    case "book": {
      const book = await prisma.book.findUnique({
        where: { id: entityId },
        include: { volumes: true, course: true, pathway: true },
      });
      if (!book) throw new CmsError("Book not found");
      snapshot = { book } as Record<string, unknown>;
      break;
    }
    case "chapter": {
      const chapter = await prisma.chapter.findUnique({
        where: { id: entityId },
        include: { blocks: true, lessons: true },
      });
      if (!chapter) throw new CmsError("Chapter not found");
      snapshot = { chapter } as Record<string, unknown>;
      break;
    }
    case "lesson": {
      const lesson = await prisma.lesson.findUnique({
        where: { id: entityId },
        include: { blocks: true },
      });
      if (!lesson) throw new CmsError("Lesson not found");
      snapshot = { lesson } as Record<string, unknown>;
      break;
    }
  }

  const last = await prisma.publicationVersion.findFirst({
    where: { entityType, entityId },
    orderBy: { versionNumber: "desc" },
    select: { versionNumber: true },
  });

  await prisma.publicationVersion.create({
    data: {
      entityType,
      entityId,
      versionNumber: (last?.versionNumber ?? 0) + 1,
      snapshotData: JSON.stringify(snapshot),
      publishedById: actorId,
    },
  });
}

/** Version history for an entity (newest first). */
export async function listVersions(entityType: SnapshotEntityType, entityId: string) {
  return prisma.publicationVersion.findMany({
    where: { entityType, entityId },
    orderBy: { versionNumber: "desc" },
    take: 10,
  });
}
