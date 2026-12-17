/**
 * Object-storage abstraction for the media library (Phase 8, decision
 * progress-status/00-project-foundation/decisions/0006-media-storage-abstraction.md).
 *
 * Two adapters implement one interface:
 * - "local" — writes to a directory on the local filesystem. For local
 *   development and self-hosted deployments only; it refuses to run on
 *   Vercel, where the serverless filesystem is ephemeral.
 * - "s3" — any S3-compatible object storage (AWS S3, Cloudflare R2,
 *   MinIO, …) through the official AWS SDK v3, loaded only when the
 *   S3_* environment variables are present.
 *
 * When no adapter is configured the media library stays usable in
 * register-by-URL mode and the upload form is honestly disabled.
 */
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

export type StorageKind = "local" | "s3";

export interface StorageAdapter {
  readonly kind: StorageKind;
  /** Human description for the admin settings page. */
  readonly description: string;
  put(key: string, data: Buffer, mimeType: string): Promise<void>;
  delete(key: string): Promise<void>;
  /** Public URL the browser uses to fetch the object. */
  publicUrl(key: string): string;
}

/** Vercel serverless functions get a fresh, ephemeral filesystem — the
 *  local adapter must refuse to run there. */
export function isLocalStorageAvailable(): boolean {
  return process.env.VERCEL !== "1";
}

export class LocalStorageAdapter implements StorageAdapter {
  readonly kind = "local" as const;
  readonly description: string;

  constructor(rootDir: string) {
    // The description is shown in the admin UI — never expose absolute
    // server paths, only a short human label.
    this.rootDir = rootDir;
    this.description = "Local filesystem (development / self-hosted)";
  }
  private readonly rootDir: string;

  private resolve(key: string): string {
    // Normalise and jail the key inside the root directory.
    const clean = key
      .replace(/\\/g, "/")
      .split("/")
      .filter((segment) => segment && segment !== "." && segment !== "..");
    return path.join(this.rootDir, ...clean);
  }

  async put(key: string, data: Buffer): Promise<void> {
    const target = this.resolve(key);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, data);
  }

  async delete(key: string): Promise<void> {
    try {
      await unlink(this.resolve(key));
    } catch {
      // Deleting a missing object is a no-op (S3 behaves the same way).
    }
  }

  publicUrl(key: string): string {
    return `/api/media/${key}`;
  }

  /** Read a stored object (used by the /api/media route handler). */
  async read(key: string): Promise<Buffer | null> {
    try {
      return await readFile(this.resolve(key));
    } catch {
      return null;
    }
  }
}

export class S3StorageAdapter implements StorageAdapter {
  readonly kind = "s3" as const;
  readonly description: string;
  private client: import("@aws-sdk/client-s3").S3Client | null = null;

  constructor(
    private readonly bucket: string,
    private readonly publicBase: string,
    private readonly endpoint: string | undefined,
  ) {
    this.description = `S3-compatible bucket "${bucket}"`;
  }

  private async getClient(): Promise<import("@aws-sdk/client-s3").S3Client> {
    if (!this.client) {
      const { S3Client } = await import("@aws-sdk/client-s3");
      this.client = new S3Client({
        ...(this.endpoint
          ? { endpoint: this.endpoint, forcePathStyle: this.endpoint.includes("localhost") }
          : {}),
        region: process.env.S3_REGION ?? "auto",
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID as string,
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY as string,
        },
      });
    }
    return this.client;
  }

  async put(key: string, data: Buffer, mimeType: string): Promise<void> {
    const { PutObjectCommand } = await import("@aws-sdk/client-s3");
    const client = await this.getClient();
    await client.send(
      new PutObjectCommand({ Bucket: this.bucket, Key: key, Body: data, ContentType: mimeType }),
    );
  }

  async delete(key: string): Promise<void> {
    const { DeleteObjectCommand } = await import("@aws-sdk/client-s3");
    const client = await this.getClient();
    await client.send(new DeleteObjectCommand({ Bucket: this.bucket, Key: key }));
  }

  publicUrl(key: string): string {
    return `${this.publicBase.replace(/\/$/, "")}/${key}`;
  }
}

let cached: StorageAdapter | null | undefined;

/**
 * The configured adapter, or null when none is. Selection order:
 * 1. S3_* variables → S3 adapter (works everywhere, required on Vercel).
 * 2. Local filesystem (default directory) when not running on Vercel.
 */
export async function getStorageAdapter(): Promise<StorageAdapter | null> {
  if (cached !== undefined) return cached;

  const endpoint = process.env.S3_ENDPOINT;
  const bucket = process.env.S3_BUCKET;
  const accessKeyId = process.env.S3_ACCESS_KEY_ID;
  const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY;

  if (bucket && accessKeyId && secretAccessKey) {
    const publicBase =
      process.env.S3_PUBLIC_URL ??
      (endpoint
        ? `${endpoint.replace(/\/$/, "")}/${bucket}`
        : `https://${bucket}.s3.amazonaws.com`);
    cached = new S3StorageAdapter(bucket, publicBase, endpoint);
    return cached;
  }

  if (isLocalStorageAvailable()) {
    const rootDir = process.env.STORAGE_LOCAL_DIR ?? path.join(process.cwd(), ".data", "media");
    cached = new LocalStorageAdapter(rootDir);
    return cached;
  }

  cached = null;
  return cached;
}

/** Local adapter for the media route handler (or null when not local). */
export async function getLocalMediaReader(): Promise<LocalStorageAdapter | null> {
  const adapter = await getStorageAdapter();
  return adapter instanceof LocalStorageAdapter ? adapter : null;
}
