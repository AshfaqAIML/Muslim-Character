import type { Metadata } from "next";
import { listMedia } from "@/lib/cms/media";
import { getStorageAdapter } from "@/lib/storage";
import { ActionButton } from "@/components/admin/action-button";
import { UploadForm, RegisterForm, EditMediaDialog } from "./media-forms";
import { deleteMediaAction } from "./actions";
import { MEDIA_TYPES } from "@/lib/validation/common";

export const metadata: Metadata = { title: "Media library" };

/** Request-time rendering: session and database data. */
export const instant = false;

function formatBytes(bytes: number | null): string {
  if (!bytes) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Media library — upload through the configured storage adapter or
 * register external URLs; alt text is enforced for images.
 */
export default async function AdminMediaPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const params = await searchParams;
  const typeFilter = MEDIA_TYPES.includes(
    (params.type ?? "") as (typeof MEDIA_TYPES)[number],
  )
    ? params.type
    : undefined;

  const [assets, adapter] = await Promise.all([
    listMedia({ type: typeFilter }),
    getStorageAdapter(),
  ]);

  return (
    <div className="grid gap-6 [&>*]:min-w-0">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Media library
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Images, audio, video and documents used by content blocks. Alt text is
          mandatory for images.
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl border border-border bg-card p-5">
          <h2 className="text-sm font-semibold text-foreground">Upload a file</h2>
          <p className="mb-4 mt-0.5 text-xs text-muted-foreground">
            {adapter
              ? `Storage: ${adapter.description}.`
              : "Storage: not configured."}
          </p>
          <UploadForm enabled={Boolean(adapter)} adapterDescription={adapter?.description ?? null} />
        </section>
        <section className="rounded-xl border border-border bg-card p-5">
          <h2 className="text-sm font-semibold text-foreground">Register by URL</h2>
          <p className="mb-4 mt-0.5 text-xs text-muted-foreground">
            Add an externally hosted file (CDN, YouTube thumbnail, podcast host…).
          </p>
          <RegisterForm />
        </section>
      </div>

      <form method="get" className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          Type
          <select
            name="type"
            defaultValue={typeFilter ?? ""}
            className="rounded-md border border-border bg-card px-2.5 py-2 text-sm text-foreground"
          >
            <option value="">All types</option>
            {MEDIA_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          className="rounded-md border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
        >
          Filter
        </button>
      </form>

      {assets.length === 0 ? (
        <p className="rounded-xl border border-border bg-card px-5 py-10 text-center text-sm text-muted-foreground">
          No assets yet — upload a file or register a URL.
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {assets.map((asset) => (
            <li key={asset.id} className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="grid gap-1 text-sm">
                  <span className="rounded bg-muted px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    {asset.type}
                  </span>
                  <p className="font-medium text-foreground" dir="rtl">
                    {asset.altText ?? "(no alt text)"}
                  </p>
                  {asset.caption ? (
                    <p className="text-xs text-muted-foreground" dir="rtl">
                      {asset.caption}
                    </p>
                  ) : null}
                  <p className="text-xs text-muted-foreground">
                    {asset.mimeType} · {formatBytes(asset.sizeBytes)}
                  </p>
                </div>
                {asset.type === "image" && asset.publicUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={asset.publicUrl}
                    alt=""
                    className="size-14 shrink-0 rounded-md border border-border object-cover"
                  />
                ) : null}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <EditMediaDialog
                  asset={{
                    id: asset.id,
                    type: asset.type,
                    altText: asset.altText,
                    altTextEn: asset.altTextEn,
                    caption: asset.caption,
                  }}
                />
                <ActionButton
                  action={deleteMediaAction}
                  fields={{ mediaId: asset.id }}
                  variant="destructive"
                  confirm="Remove this asset from the library? Refused while in use."
                >
                  Delete
                </ActionButton>
                {asset.publicUrl ? (
                  <a
                    href={asset.publicUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-medium text-primary hover:underline"
                  >
                    Open ↗
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
