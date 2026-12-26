import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface PathwayCardProps {
  /** Short code, e.g. "YE" for Young Explorers. */
  code: string;
  title: string;
  /** Human age label, e.g. "Ages 7–10" or "Adults & families". */
  ageLabel: string;
  description?: string | null;
  /** Courses currently mapped to this pathway (published + planned). */
  courseCount: number;
  href: string;
  /** Position in the 1–5 progression; drives the graduated accent tone. */
  tone?: 1 | 2 | 3 | 4 | 5;
  className?: string;
}

/**
 * Pathway card for the pathways overview and homepage. The five pathways
 * share one consistent design; the accent strip deepens with each stage of
 * the journey (visual progression from young to adult).
 */
const toneBackgrounds: Record<1 | 2 | 3 | 4 | 5, string> = {
  1: "bg-brand-300 dark:bg-brand-300",
  2: "bg-brand-400 dark:bg-brand-400",
  3: "bg-brand-500 dark:bg-brand-500",
  4: "bg-brand-600 dark:bg-brand-600",
  5: "bg-gold-500 dark:bg-gold-500",
};

export function PathwayCard({
  code,
  title,
  ageLabel,
  description,
  courseCount,
  href,
  tone = 1,
  className,
}: PathwayCardProps) {
  return (
    <Link href={href} className="group block h-full rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
      <Card
        className={cn(
          "relative flex h-full flex-col overflow-hidden transition-all duration-300 ease-out-expo group-hover:-translate-y-1 group-hover:border-gold-300/60 group-hover:shadow-lg",
          className,
        )}
      >
        {/* Graduated accent strip — the pathway's place in the journey */}
        <span
          aria-hidden="true"
          className={cn("absolute inset-x-0 top-0 h-1", toneBackgrounds[tone])}
        />
        <CardContent className="flex flex-1 flex-col gap-4 p-6">
          <div className="flex items-center justify-between gap-3">
            <Badge variant="outline" className="font-mono tracking-wider">
              {code}
            </Badge>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Users className="size-3.5" aria-hidden="true" />
              {ageLabel}
            </span>
          </div>

          <div className="flex-1 space-y-2">
            <h3 className="font-serif text-xl font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary">
              {title}
            </h3>
            {description ? (
              <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
            ) : null}
          </div>

          <div className="flex items-center justify-between border-t border-border pt-4">
            <span className="text-xs text-muted-foreground">
              {courseCount > 0
                ? `${courseCount} ${courseCount === 1 ? "course" : "courses"} mapped`
                : "Courses in preparation"}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
              View pathway
              <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
