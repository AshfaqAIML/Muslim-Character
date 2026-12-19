"use server";

/**
 * Structure (units/chapters/lessons) actions (Phase 8).
 */
import { revalidatePath } from "next/cache";
import { requirePermission } from "@/lib/auth";
import {
  createUnit,
  updateUnit,
  deleteUnit,
  createChapter,
  updateChapter,
  deleteChapter,
  createLesson,
  updateLesson,
  deleteLesson,
  moveEntry,
} from "@/lib/cms/structure";
import { changeEntityStatus } from "@/lib/cms/status";
import {
  unitInputSchema,
  chapterInputSchema,
  lessonInputSchema,
  formInt,
  formString,
} from "@/lib/cms/schemas";
import { runCms, type ActionResult } from "@/lib/cms/service-utils";
import type { PublishingStatus } from "@/lib/validation/common";

function readUnitInput(formData: FormData) {
  return unitInputSchema.parse({
    title: formString(formData, "title"),
    description: formString(formData, "description"),
    order: formInt(formData, "order") ?? 0,
  });
}

function readChapterInput(formData: FormData) {
  return chapterInputSchema.parse({
    title: formString(formData, "title"),
    slug: formString(formData, "slug"),
    summary: formString(formData, "summary"),
    readingMinutes: formInt(formData, "readingMinutes"),
    order: formInt(formData, "order") ?? 0,
  });
}

function readLessonInput(formData: FormData) {
  return lessonInputSchema.parse({
    title: formString(formData, "title"),
    summary: formString(formData, "summary"),
    durationMinutes: formInt(formData, "durationMinutes"),
    order: formInt(formData, "order") ?? 0,
  });
}

function revalidateStructure() {
  revalidatePath("/admin/chapters");
  revalidatePath("/admin/content");
  revalidatePath("/library");
  revalidatePath("/read");
}

export async function createUnitAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.create");
    await createUnit(session.userId, String(formData.get("bookId") ?? ""), readUnitInput(formData), {
      volumeId: formString(formData, "volumeId"),
    });
    return undefined;
  });
  if (result.ok) revalidateStructure();
  return result;
}

export async function updateUnitAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.edit.any");
    await updateUnit(session.userId, String(formData.get("unitId") ?? ""), readUnitInput(formData));
    return undefined;
  });
  if (result.ok) revalidateStructure();
  return result;
}

export async function deleteUnitAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.edit.any");
    await deleteUnit(session.userId, String(formData.get("unitId") ?? ""));
    return undefined;
  });
  if (result.ok) revalidateStructure();
  return result;
}

export async function createChapterAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.create");
    await createChapter(
      session.userId,
      String(formData.get("bookId") ?? ""),
      readChapterInput(formData),
      { unitId: formString(formData, "unitId") },
    );
    return undefined;
  });
  if (result.ok) revalidateStructure();
  return result;
}

export async function updateChapterAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.edit.any");
    await updateChapter(
      session.userId,
      String(formData.get("chapterId") ?? ""),
      readChapterInput(formData),
    );
    return undefined;
  });
  if (result.ok) revalidateStructure();
  return result;
}

export async function deleteChapterAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.edit.any");
    await deleteChapter(session.userId, String(formData.get("chapterId") ?? ""));
    return undefined;
  });
  if (result.ok) revalidateStructure();
  return result;
}

export async function changeChapterStatusAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.publish");
    await changeEntityStatus({
      actorId: session.userId,
      entityType: "chapter",
      entityId: String(formData.get("chapterId") ?? ""),
      to: String(formData.get("status") ?? "") as PublishingStatus,
    });
    return undefined;
  });
  if (result.ok) revalidateStructure();
  return result;
}

export async function createLessonAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.create");
    await createLesson(
      session.userId,
      String(formData.get("chapterId") ?? ""),
      readLessonInput(formData),
    );
    return undefined;
  });
  if (result.ok) revalidateStructure();
  return result;
}

export async function updateLessonAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.edit.any");
    await updateLesson(
      session.userId,
      String(formData.get("lessonId") ?? ""),
      readLessonInput(formData),
    );
    return undefined;
  });
  if (result.ok) revalidateStructure();
  return result;
}

export async function deleteLessonAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.edit.any");
    await deleteLesson(session.userId, String(formData.get("lessonId") ?? ""));
    return undefined;
  });
  if (result.ok) revalidateStructure();
  return result;
}

export async function moveEntryAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.edit.any");
    const kind = String(formData.get("kind") ?? "") as "unit" | "chapter" | "lesson";
    if (!["unit", "chapter", "lesson"].includes(kind)) {
      throw new Error("Unknown entry kind");
    }
    await moveEntry(
      session.userId,
      kind,
      String(formData.get("entryId") ?? ""),
      String(formData.get("direction") ?? "") === "down" ? "down" : "up",
    );
    return undefined;
  });
  if (result.ok) revalidateStructure();
  return result;
}
