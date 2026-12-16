/**
 * Learning resources service — supplementary materials index.
 *
 * Powers /resources and the per-course resource lists (Phase 6). Resources
 * are real published materials (worksheets, reference sheets, audio, video);
 * there are deliberately no seeded demo entries — the index renders an
 * honest empty state until the CMS publishes real materials.
 */
import { prisma } from "./db";
import type { Prisma } from "@prisma/client";
import { RESOURCE_TYPES } from "./validation/common";
import type { PublishingStatus } from "./validation/common";

const notDeleted = { deletedAt: null } as const;

export const resourceInclude = {
  school: true,
  course: true,
  mediaAsset: true,
} as const;

export type LearningResourceRow = Prisma.LearningResourceGetPayload<{
  include: typeof resourceInclude;
}>;

export type ResourceType = (typeof RESOURCE_TYPES)[number];

export function isResourceType(value: string): value is ResourceType {
  return (RESOURCE_TYPES as readonly string[]).includes(value);
}

export interface ResourceFilter {
  /** Resource type (one of RESOURCE_TYPES); undefined = all types. */
  type?: ResourceType;
  /** Restrict to a school by slug; undefined = all schools + general. */
  schoolSlug?: string;
}

export async function listResources(
  filter: ResourceFilter = {},
): Promise<LearningResourceRow[]> {
  return prisma.learningResource.findMany({
    where: {
      ...notDeleted,
      status: "PUBLISHED",
      ...(filter.type ? { type: filter.type } : {}),
      ...(filter.schoolSlug ? { school: { slug: filter.schoolSlug } } : {}),
    },
    orderBy: [{ school: { order: "asc" } }, { order: "asc" }],
    include: resourceInclude,
  });
}

/** Count published resources per type — used for honest filter labels. */
export async function countResourcesByType(): Promise<Record<string, number>> {
  const grouped = await prisma.learningResource.groupBy({
    by: ["type"],
    where: { ...notDeleted, status: "PUBLISHED" as PublishingStatus },
    _count: { _all: true },
  });
  const counts: Record<string, number> = {};
  for (const row of grouped) {
    counts[row.type] = row._count._all;
  }
  return counts;
}

/** Human labels for resource types (filter UI and empty-state copy). */
export const RESOURCE_TYPE_LABELS: Record<ResourceType, string> = {
  pdf: "PDF documents",
  worksheet: "Worksheets",
  audio: "Audio",
  video: "Video",
  link: "External links",
  template: "Templates",
  other: "Other materials",
};
