import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

import { TextWithHonorific } from "@/components/domain/honorific-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { PublishingStatus } from "@/lib/validation/common";
import { cn } from "@/lib/utils";

export interface CourseCardProps {
  code: string;
  title: string;
  /** Optional Urdu title rendered in Nastaliq above the Latin title. */
  titleUr?: string;
  description?: string;
  schoolName?: string;
  pathwayNames?: string[];
  status: PublishingStatus;
  /** Route of the course page; required for published courses. */
  href?: string;
  bookCount?: number;
  className?: string;
}

/**
 * Course card for catalogues and featured sections.
 *
 * Publishing status is always visible. Published courses link to the
 * course page; planned courses may also link — their page honestly presents
 * the approved course plan under an "in preparation" banner and never
 * presents unwritten teaching material. When no `href` is passed (e.g.
 * admin previews), planned entries fall back to a disabled state.
 */
export function CourseCard({
  code,
  title,
  titleUr,
  description,
  schoolName,
  pathwayNames = [],
  status,
  href,
  bookCount,
  className,
}: CourseCardProps) {
  const isPublished = status === "PUBLISHED";
  const isPlanned = status === "PLANNED";
  const linksToPage = Boolean(href) && (isPublished || isPlanned);

  return (
    <Card
      className={cn(
        "group flex h-full flex-col transition-all duration-300 ease-out-expo hover:-translate-y-1 hover:border-gold-300/60 hover:shadow-lg",
        isPlanned && "border-dashed",
        className,
      )}
    >
      <CardContent className="flex min-w-0 flex-1 flex-col gap-4 p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <Badge variant="outline" className="font-mono tracking-wider">
            {code}
          </Badge>
          {isPublished ? (
            <Badge variant="success">Published</Badge>
          ) : isPlanned ? (
            <Badge variant="warning">Planned</Badge>
          ) : (
            <Badge variant="secondary">{status.toLowerCase().replace("_", " ")}</Badge>
          )}
        </div>

        <div className="flex-1 space-y-3">
          {titleUr ? (
            <p lang="ur" dir="rtl" className="font-urdu text-xl leading-[2] text-foreground">
              {titleUr}
            </p>
          ) : null}
          {linksToPage && href ? (
            <h3 className="font-serif text-xl font-semibold leading-snug tracking-tight">
              <Link href={href} className="transition-colors hover:text-primary">
                <TextWithHonorific text={title} />
              </Link>
            </h3>
          ) : (
            <h3 className="font-serif text-xl font-semibold leading-snug tracking-tight text-foreground">
              <TextWithHonorific text={title} />
            </h3>
          )}
          {description ? (
            <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
              <TextWithHonorific text={description} />
            </p>
          ) : (
            <p className="text-sm italic leading-relaxed text-muted-foreground">
              Description will be written when the course enters production.
            </p>
          )}
        </div>

        {(schoolName || pathwayNames.length > 0) && (
          <div className="flex flex-wrap items-center gap-1.5">
            {schoolName ? <Badge variant="secondary">{schoolName}</Badge> : null}
            {pathwayNames.map((name) => (
              <Badge key={name} variant="outline">
                {name}
              </Badge>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between border-t border-border pt-4">
          {typeof bookCount === "number" ? (
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <BookOpen className="size-3.5" aria-hidden="true" />
              {bookCount} {bookCount === 1 ? "book" : "books"}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              {isPlanned ? "Content in preparation" : "Course"}
            </span>
          )}

          {isPublished && href ? (
            <Button asChild size="sm" variant="ghost" className="-me-2 group-hover:text-primary">
              <Link href={href}>
                View course
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </Button>
          ) : isPlanned && href ? (
            <Button asChild size="sm" variant="outline" className="-me-2">
              <Link href={href}>View course</Link>
            </Button>
          ) : isPlanned ? (
            <Button size="sm" variant="outline" disabled>
              Coming soon
            </Button>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
