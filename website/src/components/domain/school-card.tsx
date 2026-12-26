import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface SchoolCardProps {
  /** Single letter code A–E. */
  code: string;
  title: string;
  focus?: string | null;
  /** Published course count (planned courses never count as available). */
  publishedCourses: number;
  /** Planned course count, shown honestly as "in preparation". */
  plannedCourses: number;
  href: string;
  className?: string;
}

/**
 * School card for the schools directory and homepage. The whole card is one
 * link into the school's landing page. Availability is always honest:
 * planned courses are counted separately and never presented as ready.
 */
export function SchoolCard({
  code,
  title,
  focus,
  publishedCourses,
  plannedCourses,
  href,
  className,
}: SchoolCardProps) {
  const availability =
    publishedCourses > 0
      ? `${publishedCourses} published ${publishedCourses === 1 ? "course" : "courses"}${
          plannedCourses > 0 ? ` · ${plannedCourses} planned` : ""
        }`
      : plannedCourses > 0
        ? "First course in preparation"
        : "Courses coming through the CMS";

  return (
    <Link href={href} className="group block h-full rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
      <Card
        className={cn(
          "flex h-full flex-col transition-all duration-300 ease-out-expo group-hover:-translate-y-1 group-hover:border-gold-300/60 group-hover:shadow-lg",
          className,
        )}
      >
        <CardContent className="flex flex-1 flex-col gap-4 p-6">
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-secondary font-serif text-xl font-semibold text-primary dark:bg-brand-900/70 dark:text-brand-300"
            >
              {code}
            </span>
            <Badge variant="outline" className="font-mono tracking-wider">
              School {code}
            </Badge>
          </div>

          <div className="flex-1 space-y-2">
            <h3 className="font-serif text-xl font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary">
              {title}
            </h3>
            {focus ? (
              <p className="text-sm leading-relaxed text-muted-foreground">{focus}</p>
            ) : null}
          </div>

          <div className="flex items-center justify-between border-t border-border pt-4">
            <span className="text-xs text-muted-foreground">{availability}</span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
              Enter school
              <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
