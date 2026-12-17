import { NextResponse, type NextRequest } from "next/server";
import { getLocalMediaReader } from "@/lib/storage";

/**
 * Serve media objects stored by the local storage adapter (development
 * and self-hosted deployments). Only active when the local adapter is
 * the configured storage — S3 deployments serve objects from the
 * provider directly.
 */
export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ key: string[] }> },
) {
  const { key } = await context.params;
  const reader = await getLocalMediaReader();
  if (!reader) {
    return new NextResponse("Media storage is not local on this deployment", {
      status: 404,
    });
  }

  const data = await reader.read(key.join("/"));
  if (!data) {
    return new NextResponse("Not found", { status: 404 });
  }

  // Extension-based content type; the upload allowlist restricts what
  // can be stored, so these few types are exhaustive.
  const extension = key[key.length - 1]?.split(".").pop()?.toLowerCase() ?? "";
  const types: Record<string, string> = {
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

  return new NextResponse(new Uint8Array(data), {
    headers: {
      "Content-Type": types[extension] ?? "application/octet-stream",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
