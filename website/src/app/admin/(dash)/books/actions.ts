"use server";

/**
 * Books and volumes actions (Phase 8).
 */
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requirePermission } from "@/lib/auth";
import {
  createBook,
  updateBook,
  deleteBook,
  createVolume,
  updateVolume,
  deleteVolume,
} from "@/lib/cms/books";
import { changeEntityStatus } from "@/lib/cms/status";
import { bookInputSchema, volumeInputSchema, formInt, formString } from "@/lib/cms/schemas";
import { runCms, type ActionResult } from "@/lib/cms/service-utils";
import type { PublishingStatus } from "@/lib/validation/common";

function readBookInput(formData: FormData) {
  return bookInputSchema.parse({
    code: formString(formData, "code"),
    slug: formString(formData, "slug"),
    title: formString(formData, "title"),
    summary: formString(formData, "summary"),
    description: formString(formData, "description"),
    order: formInt(formData, "order") ?? 0,
  });
}

function readVolumeInput(formData: FormData) {
  return volumeInputSchema.parse({
    title: formString(formData, "title"),
    description: formString(formData, "description"),
    order: formInt(formData, "order") ?? 0,
  });
}

export async function createBookAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  let createdId: string | undefined;
  const result = await runCms(async () => {
    const session = await requirePermission("content.create");
    createdId = await createBook(session.userId, readBookInput(formData), {
      courseId: formString(formData, "courseId"),
      pathwayId: formString(formData, "pathwayId"),
    });
    return undefined;
  });
  if (result.ok) {
    revalidatePath("/admin/books");
    revalidatePath("/library");
    redirect(`/admin/books/${createdId}`);
  }
  return result;
}

export async function updateBookAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.edit.any");
    await updateBook(session.userId, String(formData.get("bookId") ?? ""), readBookInput(formData), {
      courseId: formString(formData, "courseId"),
      pathwayId: formString(formData, "pathwayId"),
      coverMediaId: formString(formData, "coverMediaId"),
    });
    return undefined;
  });
  if (result.ok) {
    revalidatePath("/admin/books");
    revalidatePath("/library");
  }
  return result;
}

export async function deleteBookAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.edit.any");
    await deleteBook(session.userId, String(formData.get("bookId") ?? ""));
    return undefined;
  });
  if (result.ok) {
    revalidatePath("/admin/books");
    revalidatePath("/library");
    redirect("/admin/books");
  }
  return result;
}

export async function changeBookStatusAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.publish");
    await changeEntityStatus({
      actorId: session.userId,
      entityType: "book",
      entityId: String(formData.get("bookId") ?? ""),
      to: String(formData.get("status") ?? "") as PublishingStatus,
    });
    return undefined;
  });
  if (result.ok) {
    revalidatePath("/admin/books");
    revalidatePath("/library");
  }
  return result;
}

// ---------------------------------------------------------------------------
// Volumes
// ---------------------------------------------------------------------------

export async function createVolumeAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.create");
    await createVolume(
      session.userId,
      String(formData.get("bookId") ?? ""),
      readVolumeInput(formData),
    );
    return undefined;
  });
  if (result.ok) {
    revalidatePath("/admin/books");
    revalidatePath("/library");
  }
  return result;
}

export async function updateVolumeAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.edit.any");
    await updateVolume(
      session.userId,
      String(formData.get("volumeId") ?? ""),
      readVolumeInput(formData),
    );
    return undefined;
  });
  if (result.ok) {
    revalidatePath("/admin/books");
    revalidatePath("/library");
  }
  return result;
}

export async function deleteVolumeAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const result = await runCms(async () => {
    const session = await requirePermission("content.edit.any");
    await deleteVolume(session.userId, String(formData.get("volumeId") ?? ""));
    return undefined;
  });
  if (result.ok) {
    revalidatePath("/admin/books");
    revalidatePath("/library");
  }
  return result;
}
