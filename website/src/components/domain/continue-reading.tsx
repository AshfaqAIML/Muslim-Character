"use client";

import * as React from "react";
import Link from "next/link";
import { BookOpen } from "lucide-react";

/**
 * Guest-safe "continue reading" chip. Reads the locally persisted reading
 * position for one book (or the most recent position overall when `bookSlug`
 * is omitted) and links straight back into the reader. Renders nothing until
 * the visitor has actually started reading — never a mock state.
 *
 * The progress store is a localStorage key observed through
 * useSyncExternalStore: SSR renders nothing, the store syncs after hydration.
 */

interface ProgressEntry {
  chapterSlug: string;
  chapterTitle: string;
  pct: number;
  at: number;
}

const PROGRESS_KEY = "tmg:reading-progress";

function readSnapshot(): string {
  try {
    return localStorage.getItem(PROGRESS_KEY) ?? "";
  } catch {
    return "";
  }
}

export function ContinueReading({
  bookSlug,
  className,
}: {
  /** Restrict to one book; omit to surface the most recent position overall. */
  bookSlug?: string;
  className?: string;
}) {
  const raw = React.useSyncExternalStore(
    React.useMemo(
      () =>
        (onChange: () => void) => {
          const onStorage = (e: StorageEvent) => {
            if (e.key === null || e.key === PROGRESS_KEY) onChange();
          };
          window.addEventListener("storage", onStorage);
          return () => window.removeEventListener("storage", onStorage);
        },
      [],
    ),
    readSnapshot,
    () => "",
  );

  const entry = React.useMemo<{
    bookSlug: string;
    chapterSlug: string;
    chapterTitle: string;
    pct: number;
  } | null>(() => {
    let all: Record<string, ProgressEntry>;
    try {
      all = JSON.parse(raw || "{}");
    } catch {
      return null;
    }
    if (bookSlug) {
      const found = all[bookSlug];
      return found
        ? {
            bookSlug,
            chapterSlug: found.chapterSlug,
            chapterTitle: found.chapterTitle,
            pct: found.pct,
          }
        : null;
    }
    const latest = Object.entries(all).sort((a, b) => b[1].at - a[1].at)[0];
    return latest
      ? {
          bookSlug: latest[0],
          chapterSlug: latest[1].chapterSlug,
          chapterTitle: latest[1].chapterTitle,
          pct: latest[1].pct,
        }
      : null;
  }, [raw, bookSlug]);

  if (!entry) return null;

  return (
    <Link
      href={`/read/${entry.bookSlug}/${entry.chapterSlug}`}
      className={
        className ??
        "inline-flex items-center gap-2.5 rounded-lg border border-primary/30 bg-primary/[0.06] px-4 py-2.5 text-sm transition-colors hover:border-primary/50"
      }
    >
      <BookOpen className="size-4 shrink-0 text-primary" aria-hidden="true" />
      <span className="font-sans text-xs font-semibold uppercase tracking-wider text-primary">
        Continue reading
      </span>
      <span lang="ur" dir="rtl" className="truncate font-urdu text-sm leading-loose text-foreground">
        {entry.chapterTitle}
      </span>
      <span className="font-sans text-xs tabular-nums text-muted-foreground">
        {Math.round(entry.pct * 100)}%
      </span>
    </Link>
  );
}
