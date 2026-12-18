/**
 * Media library service (Phase 8). Assets enter the library either by
 * upload through the configured storage adapter or by registering an
 * external URL. Alt text is mandatory for images (accessibility rule,
 * enforced by the schema).
 */
import { createHash } from "node:crypto";
import { prisma } from "../db";
import { requirePermissionAs } from "../auth";
import { CmsError } from "./service-utils";
import { writeAudit } from "./audit";
import { getStorageAdapter } from "../storage";
import type { z } from "zod";
import type { mediaRegisterSchema, mediaMetaSchema } from "./schemas";
import { MAX_UPLOAD_BYTES, UPLOAD_MIME_ALLOWLIST } from "./schemas";

type RegisterInput = z.infer<typeof mediaRegisterSchema>;
type MetaInput = z.infer<typeof mediaMetaSchema>;

/** Derive the library type bucket from a MIME type. */
export function mediaTypeOf(mimeType: string): "image" | "audio" | "video" | "document" {
  if (mimeType.startsWith("image/")) return "image";
  if (mimeType.startsWith("audio/")) return "audio";
  if (mimeType.startsWith("video/")) return "video";
  return "document";
}

export async function listMedia(options?: { type?: string }) {
  return prisma.mediaAsset.findMany({
    where: { deletedAt: null, ...(options?.type ? { type: options.type } : {}) },
    orderBy: { createdAt: "desc" },
    take: 200,
    include: {
      _count: { select: { bookCovers: true, learningResources: true } },
    },
  });
}

export async function uploadMedia(
  actorId: string,
  file: File,
  altText: string | undefined,
): Promise<string> {
  await requirePermissionAs(actorId, "media.upload");

  const adapter = await getStorageAdapter();
  if (!adapter) {
    throw new CmsError(
      "No object storage is configured for uploads. Register the file by URL instead, or configure storage (see Settings).",
    );
  }

  if (file.size === 0) throw new CmsError("The selected file is empty.");
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new CmsError(`Files can be at most ${Math.floor(MAX_UPLOAD_BYTES / (1024 * 1024))} MB.`);
  }
  const mimeType = file.type || "application/octet-stream";
  if (!(UPLOAD_MIME_ALLOWLIST as readonly string[]).includes(mimeType)) {
    throw new CmsError(`Files of type ${mimeType} are not accepted.`);
  }
  const type = mediaTypeOf(mimeType);
  if (type === "image" && !altText?.trim()) {
    throw new CmsError("Alt text is required for images (accessibility).", {
      altText: "Required for images",
    });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const safeName = file.name
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(-80);
  const now = new Date();
  const key = `uploads/${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}-${safeName}`;

  await adapter.put(key, buffer, mimeType);

  const asset = await prisma.mediaAsset.create({
    data: {
      storageKey: key,
      publicUrl: adapter.publicUrl(key),
      type,
      mimeType,
      sizeBytes: buffer.byteLength,
      altText: altText?.trim(),
      uploadedById: actorId,
    },
    select: { id: true },
  });

  await writeAudit({
    actorId,
    action: "media.upload",
    entityType: "media",
    entityId: asset.id,
    metadata: { key, mimeType, bytes: buffer.byteLength },
  });
  return asset.id;
}

export async function registerMedia(actorId: string, input: RegisterInput): Promise<string> {
  await requirePermissionAs(actorId, "media.upload");
  const url = new URL(input.url);
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new CmsError("Only http(s) URLs can be registered.");
  }
  const key = `external/${createHash("sha256").update(input.url).digest("hex").slice(0, 40)}`;
  const existing = await prisma.mediaAsset.findUnique({ where: { storageKey: key } });
  if (existing && existing.deletedAt === null) {
    throw new CmsError("This URL is already registered in the media library.");
  }

  const asset = await prisma.mediaAsset.create({
    data: {
      storageKey: key,
      publicUrl: input.url,
      type: input.type,
      mimeType: input.mimeType ?? guessMimeType(input.url, input.type),
      altText: input.altText?.trim(),
      altTextEn: input.altTextEn?.trim(),
      caption: input.caption?.trim(),
      uploadedById: actorId,
    },
    select: { id: true },
  });

  await writeAudit({
    actorId,
    action: "media.register",
    entityType: "media",
    entityId: asset.id,
    metadata: { url: input.url, type: input.type },
  });
  return asset.id;
}

export async function updateMediaMeta(
  actorId: string,
  mediaId: string,
  input: MetaInput,
): Promise<void> {
  await requirePermissionAs(actorId, "media.manage");
  const existing = await prisma.mediaAsset.findFirst({
    where: { id: mediaId, deletedAt: null },
  });
  if (!existing) throw new CmsError("That asset no longer exists.");
  if (existing.type === "image" && !input.altText?.trim()) {
    throw new CmsError("Alt text is required for images (accessibility).", {
      altText: "Required for images",
    });
  }
  await prisma.mediaAsset.update({
    where: { id: mediaId },
    data: {
      altText: input.altText?.trim(),
      altTextEn: input.altTextEn?.trim(),
      caption: input.caption?.trim(),
    },
  });
  await writeAudit({
    actorId,
    action: "media.update",
    entityType: "media",
    entityId: mediaId,
  });
}

export async function deleteMedia(actorId: string, mediaId: string): Promise<void> {
  await requirePermissionAs(actorId, "media.manage");
  const existing = await prisma.mediaAsset.findFirst({
    where: { id: mediaId, deletedAt: null },
    include: { _count: { select: { bookCovers: true, learningResources: true } } },
  });
  if (!existing) throw new CmsError("That asset no longer exists.");
  if (existing._count.bookCovers > 0 || existing._count.learningResources > 0) {
    throw new CmsError(
      "This asset is still in use (a book cover or resource references it). Remove those references first.",
    );
  }
  await prisma.mediaAsset.update({ where: { id: mediaId }, data: { deletedAt: new Date() } });
  await writeAudit({
    actorId,
    action: "media.delete",
    entityType: "media",
    entityId: mediaId,
  });
}

function guessMimeType(url: string, type: RegisterInput["type"]): string {
  const extension = url.split("?")[0]?.split(".").pop()?.toLowerCase() ?? "";
  const byExtension: Record<string, string> = {
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    webp: "image/webp",
    avif: "image/avif",
    gif: "image/gif",
    mp3: "audio/mpeg",
    m4a: "audio/mp4",
    ogg: "audio/ogg",
    wav: "audio/wav",
    mp4: "video/mp4",
    webm: "video/webm",
    pdf: "application/pdf",
  };
  if (byExtension[extension]) return byExtension[extension];
  return type === "image" ? "image/*" : type === "audio" ? "audio/*" : type === "video" ? "video/*" : "application/octet-stream";
}
