"use server";

/**
 * Schools page actions (Phase 8). Schools are seeded structural data —
 * the CMS edits presentation fields and status; deletion is refused
 * while courses reference the school.
 */
import { revalidatePath } from "next/cache";
import { requirePermission } from "@/lib/auth";
import { updateSchool, setSchoolStatus, deleteSchool } from "@/lib/cms/schools";
import {
  schoolInputSchema,
  formInt,
  formLines,
  formString,
} from "@/lib/cms/schemas";
import { runCms, type ActionResult } from "@/lib/cms/service-utils";
import type { PublishingStatus } from "@/lib/validation/common";

function readSchoolInput(formData: FormData) {
  return schoolInputSchema.parse({
    code: formString(formData, "code"),
    slug: formString(formData, "slug"),
    title: formString(formData, "title"),
    focus: formString(formData, "focus"),
    introduction: formString(formData, "introduction"),
    progression: formString(formData, "progression"),
    objectives: formLines(formData, "objectives"),
    outcomes: formLines(formData, "outcomes"),
    order: formInt(formData, "order") ?? 0,
  });
}

export async function updateSchoolAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.edit.any");
    const schoolId = String(formData.get("schoolId") ?? "");
    await updateSchool(session.userId, schoolId, readSchoolInput(formData));
    return undefined;
  });
  if (result.ok) revalidatePath("/admin/schools");
  return result;
}

export async function setSchoolStatusAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.edit.any");
    const schoolId = String(formData.get("schoolId") ?? "");
    const status = String(formData.get("status") ?? "") as PublishingStatus;
    await setSchoolStatus(session.userId, schoolId, status);
    return undefined;
  });
  if (result.ok) revalidatePath("/admin/schools");
  return result;
}

export async function deleteSchoolAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.edit.any");
    await deleteSchool(session.userId, String(formData.get("schoolId") ?? ""));
    return undefined;
  });
  if (result.ok) revalidatePath("/admin/schools");
  return result;
}
