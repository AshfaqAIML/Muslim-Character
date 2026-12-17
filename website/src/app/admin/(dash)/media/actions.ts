"use server";

/**
 * Media library actions (Phase 8).
 */
import { revalidatePath } from "next/cache";
import { requirePermission } from "@/lib/auth";
import { uploadMedia, registerMedia, updateMediaMeta, deleteMedia } from "@/lib/cms/media";
import { mediaRegisterSchema, mediaMetaSchema, formString } from "@/lib/cms/schemas";
import { runCms, CmsError, type ActionResult } from "@/lib/cms/service-utils";

export async function uploadMediaAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("media.upload");
    const file = formData.get("file");
    if (!(file instanceof File)) {
      throw new CmsError("Choose a file to upload.");
    }
    await uploadMedia(session.userId, file, formString(formData, "altText"));
    return undefined;
  });
  if (result.ok) revalidatePath("/admin/media");
  return result;
}

export async function registerMediaAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("media.upload");
    const input = mediaRegisterSchema.parse({
      url: formString(formData, "url"),
      type: formString(formData, "type"),
      mimeType: formString(formData, "mimeType"),
      altText: formString(formData, "altText"),
      altTextEn: formString(formData, "altTextEn"),
      caption: formString(formData, "caption"),
    });
    await registerMedia(session.userId, input);
    return undefined;
  });
  if (result.ok) revalidatePath("/admin/media");
  return result;
}

export async function updateMediaAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("media.manage");
    const input = mediaMetaSchema.parse({
      altText: formString(formData, "altText"),
      altTextEn: formString(formData, "altTextEn"),
      caption: formString(formData, "caption"),
    });
    await updateMediaMeta(session.userId, String(formData.get("mediaId") ?? ""), input);
    return undefined;
  });
  if (result.ok) revalidatePath("/admin/media");
  return result;
}

export async function deleteMediaAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("media.manage");
    await deleteMedia(session.userId, String(formData.get("mediaId") ?? ""));
    return undefined;
  });
  if (result.ok) revalidatePath("/admin/media");
  return result;
}
