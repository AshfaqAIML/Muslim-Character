"use server";

/**
 * Courses page actions (Phase 8).
 */
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requirePermission } from "@/lib/auth";
import {
  createCourse,
  updateCourse,
  deleteCourse,
} from "@/lib/cms/courses";
import { changeEntityStatus } from "@/lib/cms/status";
import { courseInputSchema, formInt, formLines, formString } from "@/lib/cms/schemas";
import { runCms, type ActionResult } from "@/lib/cms/service-utils";
import type { PublishingStatus } from "@/lib/validation/common";

function readCourseInput(formData: FormData) {
  return courseInputSchema.parse({
    code: formString(formData, "code"),
    slug: formString(formData, "slug"),
    title: formString(formData, "title"),
    summary: formString(formData, "summary"),
    description: formString(formData, "description"),
    objectives: formLines(formData, "objectives"),
    completionRequirements: formLines(formData, "completionRequirements"),
    difficulty: formString(formData, "difficulty"),
    targetAgeNote: formString(formData, "targetAgeNote"),
    order: formInt(formData, "order") ?? 0,
  });
}

function readPathwayIds(formData: FormData): string[] {
  return formData.getAll("pathways").map(String).filter(Boolean);
}

export async function createCourseAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  let createdId: string | undefined;
  const result = await runCms(async () => {
    const session = await requirePermission("content.create");
    createdId = await createCourse(
      session.userId,
      String(formData.get("schoolId") ?? ""),
      readCourseInput(formData),
      readPathwayIds(formData),
    );
    return undefined;
  });
  if (result.ok) {
    revalidatePath("/admin/courses");
    revalidatePath("/courses");
    redirect(`/admin/courses/${createdId}`);
  }
  return result;
}

export async function updateCourseAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.edit.any");
    await updateCourse(
      session.userId,
      String(formData.get("courseId") ?? ""),
      readCourseInput(formData),
      readPathwayIds(formData),
    );
    return undefined;
  });
  if (result.ok) {
    revalidatePath("/admin/courses");
    revalidatePath("/courses");
  }
  return result;
}

export async function changeCourseStatusAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.publish");
    await changeEntityStatus({
      actorId: session.userId,
      entityType: "course",
      entityId: String(formData.get("courseId") ?? ""),
      to: String(formData.get("status") ?? "") as PublishingStatus,
    });
    return undefined;
  });
  if (result.ok) {
    revalidatePath("/admin/courses");
    revalidatePath("/courses");
  }
  return result;
}

export async function deleteCourseAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.edit.any");
    await deleteCourse(session.userId, String(formData.get("courseId") ?? ""));
    return undefined;
  });
  if (result.ok) {
    revalidatePath("/admin/courses");
    revalidatePath("/courses");
    redirect("/admin/courses");
  }
  return result;
}
