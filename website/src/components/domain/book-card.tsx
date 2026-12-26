import Link from "next/link";

import { BookCover } from "@/components/domain/book-cover";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { PublishingStatus } from "@/lib/validation/common";
import { cn } from "@/lib/utils";

export interface BookCardProps {
  code: string;
  title: string;
  titleLang?: string;
  summary?: string | null;
  status: PublishingStatus;
  /** Owning course title (metadata line). */
  courseName?: string | null;
  /** Pathway title (metadata line). */
  pathwayName?: string | null;
  /** Chapters currently in the book's table of contents. */
  chapterCount?: number;
  /** Library route — passed for published books, public drafts and planned
   * catalogue entries (their library page shows the honest "in preparation"
   * view). */
  href?: string;
  className?: string;
}

/**
 * Book card for featured sections, school, course and pathway pages: the
 * typographic cover beside the book's metadata. Planned books are clearly
 * labelled and link only to their library page — the honest "in
 * preparation" view with the approved outline — never to a reader route;
 * books in progress link to their library page where draft chapters are
 * read with honest labelling.
 */
export function BookCard({
  code,
  title,
  titleLang = "ur",
  summary,
  status,
  courseName,
  pathwayName,
  chapterCount,
  href,
  className,
}: BookCardProps) {
  const isPublished = status === "PUBLISHED";
  const isPlanned = status === "PLANNED";
  const isDraft = status === "IN_PROGRESS";

  const body = (
    <Card
      className={cn(
        "flex h-full flex-row items-center gap-6 p-6 transition-all duration-300 ease-out-expo",
        (href && !isPlanned && "group-hover:-translate-y-1 group-hover:border-gold-300/60 group-hover:shadow-lg") ||
          (isPlanned && "border-dashed"),
        className,
      )}
    >
      <BookCover title={title} titleLang={titleLang} code={code} size="sm" />
      <CardContent className="flex min-w-0 flex-1 flex-col gap-2.5 p-0">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <Badge variant="outline" className="font-mono tracking-wider">
            {code}
          </Badge>
          {isPublished ? (
            <Badge variant="success">Published</Badge>
          ) : isPlanned ? (
            <Badge variant="warning">Planned</Badge>
          ) : isDraft ? (
            <Badge variant="gold">Draft chapters</Badge>
          ) : (
            <Badge variant="secondary">{status.toLowerCase().replace("_", " ")}</Badge>
          )}
        </div>

        <p
          lang={titleLang}
          dir={titleLang === "ur" || titleLang === "ar" ? "rtl" : "ltr"}
          className={cn(
            "break-words font-urdu text-2xl leading-[2] text-foreground transition-colors duration-300 group-hover:text-primary",
            titleLang !== "ur" && titleLang !== "ar" && "font-serif",
          )}
        >
          {title}
        </p>

        {summary ? (
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{summary}</p>
        ) : null}

        {(courseName || pathwayName || (chapterCount !== undefined && chapterCount > 0)) && (
          <p className="mt-auto flex flex-wrap items-center gap-1.5 pt-1 text-xs text-muted-foreground">
            {courseName ? <span>{courseName}</span> : null}
            {courseName && pathwayName ? <span aria-hidden="true">·</span> : null}
            {pathwayName ? <span>{pathwayName}</span> : null}
            {chapterCount !== undefined && chapterCount > 0 ? (
              <>
                {(courseName || pathwayName) && <span aria-hidden="true">·</span>}
                <span>
                  {chapterCount} {chapterCount === 1 ? "chapter" : "chapters"}
                </span>
              </>
            ) : null}
          </p>
        )}
      </CardContent>
    </Card>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="group block h-full rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        {body}
      </Link>
    );
  }

  return body;
}
