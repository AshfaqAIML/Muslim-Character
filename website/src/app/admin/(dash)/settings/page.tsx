import type { Metadata } from "next";
import { getStorageAdapter, isLocalStorageAvailable } from "@/lib/storage";
import { isAdminAccessConfigured } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const metadata: Metadata = { title: "Settings" };

/** Request-time rendering: session and database data. */
export const instant = false;

/**
 * Platform configuration status (Phase 8). Deployment-level settings are
 * environment-driven; this page shows their live state honestly.
 * Database-backed settings will be added when consumers exist.
 */
export default async function AdminSettingsPage() {
  const [adapter, roleCount, permissionCount, auditCount, versions] = await Promise.all([
    getStorageAdapter(),
    prisma.role.count(),
    prisma.permission.count(),
    prisma.auditLog.count(),
    prisma.publicationVersion.count(),
  ]);

  const accessConfigured = isAdminAccessConfigured();
  const localAvailable = isLocalStorageAvailable();

  const storageState = adapter
    ? {
        tone: "ok" as const,
        title: adapter.description,
        detail:
          adapter.kind === "local"
            ? "Local adapter active — files are stored on this machine. Production deployments should configure S3-compatible storage."
            : "S3-compatible adapter active — uploads go to the configured bucket.",
      }
    : {
        tone: "warn" as const,
        title: "No object storage configured",
        detail: localAvailable
          ? "Unexpected: the local adapter should be available outside Vercel. Check STORAGE_LOCAL_DIR."
          : "Running on Vercel without S3_* variables: uploads are disabled; the library still registers external URLs. Set S3_BUCKET, S3_ACCESS_KEY_ID and S3_SECRET_ACCESS_KEY (optionally S3_ENDPOINT, S3_REGION, S3_PUBLIC_URL) to enable uploads.",
      };

  return (
    <div className="grid gap-6 [&>*]:min-w-0">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Deployment configuration status. Values come from environment variables and the
          database — no editable settings are stored yet, and none will be invented before
          features consume them.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        <div
          className={`rounded-xl border p-5 ${
            storageState.tone === "ok"
              ? "border-border bg-card"
              : "border-amber-300/60 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/40"
          }`}
        >
          <h2 className="text-sm font-semibold text-foreground">Media storage</h2>
          <p className="mt-1.5 text-sm font-medium text-foreground">{storageState.title}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {storageState.detail}
          </p>
        </div>

        <div
          className={`rounded-xl border p-5 ${
            accessConfigured
              ? "border-border bg-card"
              : "border-amber-300/60 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/40"
          }`}
        >
          <h2 className="text-sm font-semibold text-foreground">Access control</h2>
          <p className="mt-1.5 text-sm font-medium text-foreground">
            {accessConfigured ? "Access-key sign-in active" : "Locked — not configured"}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Interim model (decision 0005): one access key opens the area; permissions come
            from database roles. Credential accounts arrive in Phase 10.
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-5">
        <h2 className="text-sm font-semibold text-foreground">Platform data</h2>
        <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
          <div>
            <dt className="text-xs text-muted-foreground">Roles</dt>
            <dd className="mt-0.5 text-xl font-semibold text-foreground">{roleCount}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Permissions</dt>
            <dd className="mt-0.5 text-xl font-semibold text-foreground">{permissionCount}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Audit entries</dt>
            <dd className="mt-0.5 text-xl font-semibold text-foreground">{auditCount}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Version snapshots</dt>
            <dd className="mt-0.5 text-xl font-semibold text-foreground">{versions}</dd>
          </div>
        </dl>
      </section>

      <section className="rounded-xl border border-border bg-card p-5">
        <h2 className="text-sm font-semibold text-foreground">Environment variables</h2>
        <ul className="mt-3 grid gap-2 text-sm">
          <li>
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">ADMIN_ACCESS_KEY</code>{" "}
            <span className="text-muted-foreground">— administration access key</span>
          </li>
          <li>
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">SESSION_SECRET</code>{" "}
            <span className="text-muted-foreground">— HMAC secret for admin sessions</span>
          </li>
          <li>
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">DATABASE_URL</code>{" "}
            <span className="text-muted-foreground">— direct PostgreSQL (migrations)</span>
          </li>
          <li>
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">DATABASE_URL_POOLED</code>{" "}
            <span className="text-muted-foreground">— pooled PostgreSQL (app traffic)</span>
          </li>
          <li>
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">S3_ENDPOINT</code>,{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">S3_BUCKET</code>,{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">S3_ACCESS_KEY_ID</code>,{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">S3_SECRET_ACCESS_KEY</code>,{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">S3_REGION</code>,{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">S3_PUBLIC_URL</code>{" "}
            <span className="text-muted-foreground">— S3-compatible media storage (optional)</span>
          </li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Set in the Vercel project settings (or the local .env) and redeploy.
        </p>
      </section>
    </div>
  );
}
