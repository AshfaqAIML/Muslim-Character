"use server";

/**
 * Pathways page actions (Phase 8).
 */
import { revalidatePath } from "next/cache";
import { requirePermission } from "@/lib/auth";
import { updatePathway, deletePathway } from "@/lib/cms/pathways";
import { pathwayInputSchema, formInt, formString } from "@/lib/cms/schemas";
import { runCms, type ActionResult } from "@/lib/cms/service-utils";

function readPathwayInput(formData: FormData) {
  return pathwayInputSchema.parse({
    code: formString(formData, "code"),
    slug: formString(formData, "slug"),
    title: formString(formData, "title"),
    description: formString(formData, "description"),
    guardianNote: formString(formData, "guardianNote"),
    ageMin: formInt(formData, "ageMin"),
    ageMax: formInt(formData, "ageMax"),
    order: formInt(formData, "order") ?? 0,
  });
}

export async function updatePathwayAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.edit.any");
    await updatePathway(
      session.userId,
      String(formData.get("pathwayId") ?? ""),
      readPathwayInput(formData),
    );
    return undefined;
  });
  if (result.ok) revalidatePath("/admin/pathways");
  return result;
}

export async function deletePathwayAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.edit.any");
    await deletePathway(session.userId, String(formData.get("pathwayId") ?? ""));
    return undefined;
  });
  if (result.ok) revalidatePath("/admin/pathways");
  return result;
}
