"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ReaderControls } from "@/components/domain/reader-controls";

/**
 * Reader shell — the immersive reading frame (Phase 7).
 *
 * Client-side concerns only: Nastaliq typography preferences, the scroll
 * progress indicator and guest-safe reading-position persistence
 * (localStorage — accounts and server-side progress arrive in Phase 10).
 * The chapter content itself is server-rendered and passed as children.
 *
 * Reading preferences and the bookmark flag are read through
 * useSyncExternalStore on the localStorage keys: SSR renders the defaults,
 * the store syncs after hydration without setState-in-effect cascades, and
 * same-tab writes notify the store via a custom event.
 */

export interface ReaderNavTarget {
  href: string;
  /** Urdu chapter title for the link label. */
  label: string;
}

export interface ReaderShellProps {
  bookSlug: string;
  bookCode: string;
  chapterSlug: string;
  /** Urdu chapter title — persisted with the reading position. */
  chapterTitle: string;
  /** e.g. "باب 1 از 9" */
  positionLabel: string;
  /** Table-of-contents anchor on the book page. */
  tocHref: string;
  children: React.ReactNode;
  prev?: ReaderNavTarget | null;
  next?: ReaderNavTarget | null;
}

const PREFS_KEY = "tmg:reader-prefs";
const PROGRESS_KEY = "tmg:reading-progress";
const BOOKMARKS_KEY = "tmg:reader-bookmarks";
const PREFS_EVENT = "tmg:reader-prefs-change";

type LineHeightKey = "compact" | "comfortable" | "spacious";

const LINE_HEIGHTS: Record<LineHeightKey, number> = {
  // Nastaliq needs generous leading (DESIGN_GUIDELINES §3) — diacritics
  // stack above and below the baseline, so these run looser than Latin text.
  compact: 2.05,
  comfortable: 2.3,
  spacious: 2.55,
};

interface ReadingProgressEntry {
  chapterSlug: string;
  chapterTitle: string;
  pct: number;
  at: number;
}

// ---------------------------------------------------------------------------
// localStorage stores (guest-safe; each key notifies same-tab listeners)
// ---------------------------------------------------------------------------

function subscribeKey(key: string, event: string) {
  return (onChange: () => void) => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === null || e.key === key) onChange();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener(event, onChange);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(event, onChange);
    };
  };
}

function snapshotKey(key: string): () => string {
  return () => {
    try {
      return localStorage.getItem(key) ?? "";
    } catch {
      return "";
    }
  };
}

const serverSnapshot = () => "";

function writeProgress(bookSlug: string, entry: ReadingProgressEntry): void {
  try {
    const all = JSON.parse(localStorage.getItem(PROGRESS_KEY) ?? "{}") as Record<
      string,
      ReadingProgressEntry
    >;
    all[bookSlug] = entry;
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(all));
  } catch {
    // storage unavailable (private mode etc.) — progress is best-effort only
  }
}

function writeBookmark(bookSlug: string, chapterSlug: string, value: boolean): void {
  try {
    const all = JSON.parse(localStorage.getItem(BOOKMARKS_KEY) ?? "{}") as Record<string, true>;
    const key = `${bookSlug}/${chapterSlug}`;
    if (value) all[key] = true;
    else delete all[key];
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(all));
  } catch {
    // best-effort
  }
}

function writePrefs(fontSize: number, lineHeight: LineHeightKey): void {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify({ fontSize, lineHeight }));
    window.dispatchEvent(new Event(PREFS_EVENT));
  } catch {
    // best-effort
  }
}

// ---------------------------------------------------------------------------
// Reader shell
// ---------------------------------------------------------------------------

export function ReaderShell({
  bookSlug,
  bookCode,
  chapterSlug,
  chapterTitle,
  positionLabel,
  tocHref,
  children,
  prev,
  next,
}: ReaderShellProps) {
  // Preferences store: raw JSON string snapshot, parsed per render.
  const prefsRaw = React.useSyncExternalStore(
    React.useMemo(() => subscribeKey(PREFS_KEY, PREFS_EVENT), []),
    snapshotKey(PREFS_KEY),
    serverSnapshot,
  );
  const prefs = React.useMemo(() => {
    try {
      const parsed = JSON.parse(prefsRaw || "{}");
      const fontSize =
        typeof parsed.fontSize === "number" && parsed.fontSize >= 16 && parsed.fontSize <= 28
          ? Math.round(parsed.fontSize)
          : 19;
      const lineHeight: LineHeightKey =
        parsed.lineHeight && parsed.lineHeight in LINE_HEIGHTS
          ? parsed.lineHeight
          : "comfortable";
      return { fontSize, lineHeight };
    } catch {
      return { fontSize: 19 as number, lineHeight: "comfortable" as LineHeightKey };
    }
  }, [prefsRaw]);
  const { fontSize, lineHeight } = prefs;

  // Bookmark store: raw JSON string snapshot.
  const bookmarksRaw = React.useSyncExternalStore(
    React.useMemo(() => subscribeKey(BOOKMARKS_KEY, "tmg:reader-bookmarks-change"), []),
    snapshotKey(BOOKMARKS_KEY),
    serverSnapshot,
  );
  const bookmarked = React.useMemo(() => {
    try {
      return Boolean(
        (JSON.parse(bookmarksRaw || "{}") as Record<string, true>)[`${bookSlug}/${chapterSlug}`],
      );
    } catch {
      return false;
    }
  }, [bookmarksRaw, bookSlug, chapterSlug]);

  const [progress, setProgress] = React.useState(0);

  // Restore the remembered reading position for this chapter (best-effort —
  // scroll only, never a re-render).
  React.useEffect(() => {
    let saved: ReadingProgressEntry | null = null;
    try {
      saved = (JSON.parse(localStorage.getItem(PROGRESS_KEY) ?? "{}") as Record<
        string,
        ReadingProgressEntry
      >)[bookSlug] ?? null;
    } catch {
      saved = null;
    }
    if (saved && saved.chapterSlug === chapterSlug && saved.pct > 0.04) {
      requestAnimationFrame(() => {
        const el = document.documentElement;
        window.scrollTo({
          top: saved!.pct * (el.scrollHeight - el.clientHeight),
          behavior: "instant",
        });
      });
    }
  }, [bookSlug, chapterSlug]);

  // Track scroll progress; persist at most once per second while scrolling
  // and once more shortly after scrolling stops, so the resting position is
  // always the one remembered.
  React.useEffect(() => {
    let lastPersist = 0;
    let raf = 0;
    let trailing: number | undefined;
    let latest = 0;

    const measure = () => {
      const el = document.documentElement;
      const scrollable = el.scrollHeight - el.clientHeight;
      return scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 1;
    };

    const persist = (pct: number) => {
      writeProgress(bookSlug, { chapterSlug, chapterTitle, pct, at: Date.now() });
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        latest = measure();
        setProgress(latest);
        const now = Date.now();
        if (now - lastPersist > 1000) {
          lastPersist = now;
          persist(latest);
        }
        // trailing write: capture the resting position once scrolling stops
        clearTimeout(trailing);
        trailing = window.setTimeout(() => {
          if (latest > 0) {
            lastPersist = Date.now();
            persist(latest);
          }
        }, 400);
      });
    };

    // First measurement after layout, so the bar starts accurate.
    raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(trailing);
      cancelAnimationFrame(raf);
      // final save on unmount (chapter navigation)
      const pct = measure();
      if (pct > 0) {
        persist(pct);
      }
    };
  }, [bookSlug, chapterSlug, chapterTitle]);

  return (
    <div className="font-urdu">
      {/* Sticky reader toolbar under the site header */}
      <div className="sticky top-16 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-(--container-content) items-center justify-between gap-3 px-4 py-2 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="shrink-0 font-sans"
            >
              <Link href={tocHref}>
                <BookOpen className="size-4" aria-hidden="true" />
                <span className="font-mono text-xs tracking-wider">{bookCode}</span>
              </Link>
            </Button>
            <span
              lang="ur"
              className="truncate text-sm text-muted-foreground"
            >
              {positionLabel}
            </span>
          </div>
          <ReaderControls
            fontSize={fontSize}
            onFontSizeChange={(px) => writePrefs(px, lineHeight)}
            lineHeight={lineHeight}
            onLineHeightChange={(lh) => writePrefs(fontSize, lh)}
            bookmarked={bookmarked}
            onBookmarkedChange={(value) => writeBookmark(bookSlug, chapterSlug, value)}
            tocOpen={false}
            onTocOpenChange={() => {
              window.location.assign(tocHref);
            }}
          />
        </div>
        {/* Reading progress */}
        <div
          className="h-0.5 w-full bg-border"
          role="progressbar"
          aria-label="Reading progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
        >
          <div
            className="h-full bg-gold-500 transition-[width] duration-150"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>

      {/* Chapter body */}
      <div
        dir="rtl"
        lang="ur"
        className="mx-auto w-full max-w-[46rem] px-4 pb-4 pt-10 sm:px-6"
        style={{
          fontSize: `${fontSize}px`,
          lineHeight: LINE_HEIGHTS[lineHeight],
        }}
      >
        <div className="flex flex-col gap-4">{children}</div>
      </div>

      {/* Chapter navigation */}
      <nav
        aria-label="Chapter navigation"
        className="mx-auto grid w-full max-w-[46rem] grid-cols-1 gap-3 px-4 pb-16 sm:grid-cols-2 sm:px-6"
      >
        {prev ? (
          <Link
            href={prev.href}
            className="group flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
          >
            <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block font-sans text-xs text-muted-foreground">پچھلا باب</span>
              <span lang="ur" dir="rtl" className="block truncate font-urdu text-sm leading-loose text-foreground">
                {prev.label}
              </span>
            </span>
          </Link>
        ) : (
          <span aria-hidden="true" className="hidden sm:block" />
        )}
        {next ? (
          <Link
            href={next.href}
            className="group flex items-center justify-end gap-3 rounded-lg border border-primary/30 bg-primary/[0.05] p-4 text-end transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"
          >
            <span className="min-w-0">
              <span className="block font-sans text-xs text-muted-foreground">اگلا باب</span>
              <span lang="ur" dir="rtl" className="block truncate font-urdu text-sm leading-loose text-foreground">
                {next.label}
              </span>
            </span>
            <ArrowLeft className="size-4 shrink-0 text-primary transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
          </Link>
        ) : null}
      </nav>
    </div>
  );
}
