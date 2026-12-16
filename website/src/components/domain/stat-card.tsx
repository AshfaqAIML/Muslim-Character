import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  /** Optional supporting line, e.g. "4 completed this week". */
  detail?: string;
  /** Optional trend chip, e.g. "+12%". */
  trend?: { value: string; direction: "up" | "down" | "flat" };
  className?: string;
}

/**
 * Dashboard stat widget: icon in a tinted disc, serif value, muted label.
 * Dense dashboards place these in a responsive grid.
 */
export function StatCard({ label, value, icon: Icon, detail, trend, className }: StatCardProps) {
  return (
    <Card className={className}>
      <CardContent className="flex items-start gap-4 p-5">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {label}
          </p>
          <p className="mt-1 font-serif text-2xl font-semibold tabular-nums leading-tight text-foreground">
            {value}
          </p>
          {(detail || trend) && (
            <p className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
              {trend ? (
                <span
                  className={cn(
                    "rounded-sm px-1.5 py-0.5 font-medium tabular-nums",
                    trend.direction === "up" &&
                      "bg-success/10 text-success",
                    trend.direction === "down" &&
                      "bg-destructive/10 text-destructive",
                    trend.direction === "flat" && "bg-muted text-muted-foreground",
                  )}
                >
                  {trend.value}
                </span>
              ) : null}
              {detail}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
