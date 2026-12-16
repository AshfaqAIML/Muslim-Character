import { Clock } from "lucide-react";

import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export interface LessonListItem {
  title: string;
  /** Optional Urdu title shown in Nastaliq instead of the Latin title. */
  titleUr?: string;
  minutes?: number;
  status: "published" | "planned";
  /** Enrolled-learner view: completion percentage 0–100. */
  progressPercent?: number;
}

export interface LessonListProps {
  items: LessonListItem[];
  className?: string;
}

/**
 * Ordered lesson list used in chapters, courses and the reader table of
 * contents. Planned lessons are visible but visually quiet — the platform
 * never presents unfinished material as available.
 */
export function LessonList({ items, className }: LessonListProps) {
  return (
    <ol className={cn("divide-y divide-border", className)}>
      {items.map((lesson, index) => {
        const isPublished = lesson.status === "published";
        return (
          <li
            key={`${lesson.title}-${index}`}
            className={cn(
              "flex items-center gap-4 py-4 first:pt-0 last:pb-0",
              !isPublished && "opacity-60",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "w-8 shrink-0 text-center font-serif text-lg font-medium",
                isPublished ? "text-gold-600 dark:text-gold-400" : "text-muted-foreground",
              )}
            >
              {index + 1}
            </span>

            <div className="min-w-0 flex-1">
              {lesson.titleUr ? (
                <p lang="ur" dir="rtl" className="truncate text-start font-urdu text-base leading-loose">
                  {lesson.titleUr}
                </p>
              ) : (
                <p className="truncate text-sm font-medium text-foreground">
                  {lesson.title}
                </p>
              )}
              {lesson.titleUr && lesson.title ? (
                <p className="truncate text-xs text-muted-foreground">{lesson.title}</p>
              ) : null}
              {typeof lesson.progressPercent === "number" && lesson.progressPercent > 0 ? (
                <Progress
                  value={lesson.progressPercent}
                  className="mt-2 h-1 max-w-48"
                  variant={lesson.progressPercent >= 100 ? "gold" : "primary"}
                />
              ) : null}
            </div>

            <div className="flex shrink-0 items-center gap-3 text-xs text-muted-foreground">
              {lesson.minutes ? (
                <span className="inline-flex items-center gap-1">
                  <Clock className="size-3.5" aria-hidden="true" />
                  <span className="tabular-nums">{lesson.minutes}</span>
                  <span className="sr-only">minutes</span>
                </span>
              ) : null}
              {isPublished ? (
                <span className="sr-only">Available</span>
              ) : (
                <span className="rounded-sm border border-dashed border-border px-1.5 py-0.5 text-[11px] uppercase tracking-wide">
                  Planned
                </span>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
