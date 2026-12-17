/**
 * Publishing status badge (shared by all admin pages).
 */
import { Badge } from "@/components/ui/badge";
const STATUS_STYLES: Record<string, string> = {
  PLANNED: "border-border bg-muted text-muted-foreground",
  DRAFT: "border-amber-300/60 bg-amber-100 text-amber-900 dark:border-amber-600 dark:bg-amber-950/60 dark:text-amber-200",
  IN_PROGRESS: "border-sky-300/60 bg-sky-100 text-sky-800 dark:border-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
  PENDING_REVIEW: "border-violet-300/60 bg-violet-100 text-violet-800 dark:border-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
  APPROVED: "border-teal-300/60 bg-teal-100 text-teal-800 dark:border-teal-700 dark:bg-teal-900/40 dark:text-teal-300",
  PUBLISHED: "border-emerald-300/60 bg-emerald-100 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  ARCHIVED: "border-neutral-300 bg-neutral-100 text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800/60 dark:text-neutral-400",
};

const STATUS_LABELS: Record<string, string> = {
  PLANNED: "Planned",
  DRAFT: "Draft",
  IN_PROGRESS: "In progress",
  PENDING_REVIEW: "Pending review",
  APPROVED: "Approved",
  PUBLISHED: "Published",
  ARCHIVED: "Archived",
};

export function StatusBadge({ status }: { status: string }) {
  const known = status in STATUS_STYLES;
  return (
    <Badge variant="outline" className={known ? STATUS_STYLES[status] : undefined}>
      {STATUS_LABELS[status] ?? status}
    </Badge>
  );
}

/** Friendly label for a publishing status. */
export function statusLabel(status: string): string {
  return STATUS_LABELS[status] ?? status;
}
