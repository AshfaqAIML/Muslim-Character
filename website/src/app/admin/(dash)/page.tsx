import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { listRecentAudit } from "@/lib/cms/audit";
import { getStorageAdapter } from "@/lib/storage";
import { isAdminAccessConfigured } from "@/lib/auth";
import { StatusBadge } from "@/components/admin/status-badge";
import { statusLabel } from "@/components/admin/status-badge";

export const metadata: Metadata = { title: "Overview" };

/** Request-time rendering: session and database data. */
export const instant = false;

const notDeleted = { deletedAt: null } as const;

/** Count rows grouped by publishing status. */
async function statusCounts(
  table: "course" | "book" | "chapter",
): Promise<Record<string, number>> {
  const rows = await (table === "course"
    ? prisma.course.findMany({ where: notDeleted, select: { status: true } })
    : table === "book"
      ? prisma.book.findMany({ where: notDeleted, select: { status: true } })
      : prisma.chapter.findMany({ where: notDeleted, select: { status: true } }));
  const counts: Record<string, number> = {};
  for (const row of rows) counts[row.status] = (counts[row.status] ?? 0) + 1;
  return counts;
}

function formatWhen(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(date);
}

export default async function AdminOverviewPage() {
  const [courseCounts, bookCounts, chapterCounts, blocks, audit, adapter] = await Promise.all([
    statusCounts("course"),
    statusCounts("book"),
    statusCounts("chapter"),
    prisma.contentBlock.count(),
    listRecentAudit(12),
    getStorageAdapter(),
  ]);

  const cards = [
    { title: "Courses", counts: courseCounts, href: "/admin/courses" },
    { title: "Books", counts: bookCounts, href: "/admin/books" },
    { title: "Chapters", counts: chapterCounts, href: "/admin/chapters" },
  ];

  return (
    <div className="grid gap-8 [&>*]:min-w-0">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Overview</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Content status across the platform, with the latest changes from the audit trail.
        </p>
      </header>

      <section aria-label="Content status" className="grid gap-4 sm:grid-cols-3">
        {cards.map((card) => {
          const total = Object.values(card.counts).reduce((sum, n) => sum + n, 0);
          return (
            <Link
              key={card.title}
              href={card.href}
              className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {card.title}
              </p>
              <p className="mt-2 text-3xl font-semibold text-foreground">{total}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {Object.entries(card.counts)
                  .sort(([a], [b]) => a.localeCompare(b))
                  .map(([status, count]) => (
                    <span key={status} className="inline-flex items-center gap-1">
                      <StatusBadge status={status} />
                      <span className="text-xs text-muted-foreground">{count}</span>
                    </span>
                  ))}
              </div>
            </Link>
          );
        })}
      </section>

      <section aria-label="Library and system" className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Content blocks
          </p>
          <p className="mt-2 text-3xl font-semibold text-foreground">{blocks}</p>
          <Link href="/admin/content" className="mt-3 inline-block text-sm font-medium text-primary hover:underline">
            Open the content editor →
          </Link>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Media storage
          </p>
          <p className="mt-2 text-sm font-medium text-foreground">
            {adapter ? adapter.description : "Not configured"}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {adapter
              ? `Uploads enabled (${adapter.kind} adapter).`
              : "Uploads disabled — register files by URL, or configure storage."}
          </p>
          <Link href="/admin/media" className="mt-3 inline-block text-sm font-medium text-primary hover:underline">
            Media library →
          </Link>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Access control
          </p>
          <p className="mt-2 text-sm font-medium text-foreground">
            {isAdminAccessConfigured() ? "Access-key sign-in" : "Locked (not configured)"}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Interim model — accounts with passwords arrive in Phase 10.
          </p>
          <Link href="/admin/settings" className="mt-3 inline-block text-sm font-medium text-primary hover:underline">
            Settings →
          </Link>
        </div>
      </section>

      <section aria-label="Recent activity">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Recent activity</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-border bg-card">
          {audit.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-muted-foreground">
              No activity yet — changes you make will appear here.
            </p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50 text-left">
                  <th className="px-4 py-2.5 font-medium text-muted-foreground">When (UTC)</th>
                  <th className="px-4 py-2.5 font-medium text-muted-foreground">Action</th>
                  <th className="hidden px-4 py-2.5 font-medium text-muted-foreground sm:table-cell">Entity</th>
                  <th className="px-4 py-2.5 font-medium text-muted-foreground">By</th>
                </tr>
              </thead>
              <tbody>
                {audit.map((entry) => (
                  <tr key={entry.id} className="border-b border-border/60 last:border-0">
                    <td className="whitespace-nowrap px-4 py-2.5 text-muted-foreground">
                      {formatWhen(entry.createdAt)}
                    </td>
                    <td className="px-4 py-2.5 font-medium text-foreground">{entry.action}</td>
                    <td className="hidden px-4 py-2.5 text-muted-foreground sm:table-cell">
                      {entry.entityType ? `${entry.entityType}${entry.entityId ? ` · ${entry.entityId.slice(0, 8)}…` : ""}` : "—"}
                    </td>
                    <td className="whitespace-nowrap px-4 py-2.5 text-muted-foreground">
                      {entry.actor?.displayName ?? entry.actor?.username ?? "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>

      <p className="text-xs text-muted-foreground">
        Statuses follow the publishing lifecycle: {["PLANNED", "DRAFT", "IN_PROGRESS", "PENDING_REVIEW", "APPROVED", "PUBLISHED", "ARCHIVED"].map(statusLabel).join(" → ")}, with direct jumps only where the lifecycle allows.
      </p>
    </div>
  );
}
