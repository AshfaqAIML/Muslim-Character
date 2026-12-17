# ADR 0006: Media storage abstraction (local + S3-compatible)

Date: 2026-12-17
Status: Accepted

## Context

The CMS media library must support uploads. Deployment targets differ:
local development and self-hosted servers have a filesystem; Vercel
serverless functions have an ephemeral filesystem where uploaded files
would be lost. The roadmap requires an "S3-compatible storage
abstraction".

## Decision

A small `StorageAdapter` interface (`src/lib/storage.ts`) with two
implementations selected by environment:

- **`s3`** — any S3-compatible object storage (AWS S3, Cloudflare R2,
  MinIO, …) through the official `@aws-sdk/client-s3`, loaded only when
  `S3_BUCKET` + `S3_ACCESS_KEY_ID` + `S3_SECRET_ACCESS_KEY` are set
  (`S3_ENDPOINT`, `S3_REGION`, `S3_PUBLIC_URL` optional). The SDK is
  imported lazily inside the adapter, so builds without S3 never load
  it.
- **`local`** — writes under `STORAGE_LOCAL_DIR` (default
  `website/.data/media`, git-ignored) and serves objects through the
  `/api/media/[...key]` route handler. It **refuses to activate on
  Vercel** (`VERCEL=1`), where the filesystem is ephemeral.

Honesty rules:

- When no adapter is configured (Vercel without S3), uploads are
  **disabled with a visible explanation**; the media library remains
  fully usable in **register-by-URL** mode (external CDN/asset URLs).
- Alt text is **mandatory for images** (accessibility) — enforced by the
  service layer on upload and registration.
- Uploads pass a MIME allowlist (SVG excluded — inline-script risk) and
  a 25 MB size cap.
- The admin overview and settings pages show the live storage state; the
  local adapter's description never exposes absolute server paths.

Deletion is soft (`deletedAt`) and refused while a book cover or
learning resource still references the asset.

## Consequences

- Zero configuration works everywhere (register-by-URL), full uploads
  work with any S3-compatible provider, and self-hosted deployments can
  use the local directory.
- The live-bucket path of the S3 adapter could not be exercised in the
  sandbox (no credentials); it is implemented with the official SDK and
  documented as pending verification against a real bucket.
- Objects stored under `uploads/YYYY/MM/<id>-<name>`; public URLs are
  either the provider URL (`S3_PUBLIC_URL` based) or `/api/media/…`.
