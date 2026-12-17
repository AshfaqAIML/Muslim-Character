"use server";

/**
 * Content block actions (Phase 8) — the structured block editor's
 * server side. Every payload passes the shared Zod schemas before
 * storage; the reader parses with the same schemas.
 */
import { revalidatePath } from "next/cache";
import { requirePermission } from "@/lib/auth";
import { createBlock, updateBlock, deleteBlock, moveBlock } from "@/lib/cms/blocks";
import { isBlockType } from "@/lib/validation/blocks";
import { runCms, type ActionResult } from "@/lib/cms/service-utils";

export async function createBlockAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.create");
    const type = String(formData.get("type") ?? "");
    if (!isBlockType(type)) throw new Error("Unknown block type");
    const data = JSON.parse(String(formData.get("data") ?? "{}"));
    await createBlock(session.userId, {
      chapterId: String(formData.get("chapterId") ?? ""),
      lessonId: formData.get("lessonId") ? String(formData.get("lessonId")) : undefined,
      type,
      data,
    });
    return undefined;
  });
  if (result.ok) revalidatePath("/admin/content");
  return result;
}

export async function updateBlockAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.edit.any");
    const data = JSON.parse(String(formData.get("data") ?? "{}"));
    await updateBlock(session.userId, String(formData.get("blockId") ?? ""), data);
    return undefined;
  });
  if (result.ok) revalidatePath("/admin/content");
  return result;
}

export async function deleteBlockAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.edit.any");
    await deleteBlock(session.userId, String(formData.get("blockId") ?? ""));
    return undefined;
  });
  if (result.ok) revalidatePath("/admin/content");
  return result;
}

export async function moveBlockAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.edit.any");
    await moveBlock(
      session.userId,
      String(formData.get("blockId") ?? ""),
      String(formData.get("direction") ?? "") === "down" ? "down" : "up",
    );
    return undefined;
  });
  if (result.ok) revalidatePath("/admin/content");
  return result;
}
