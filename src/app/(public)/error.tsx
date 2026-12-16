"use client";

import { AlertCircle, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * Public route error boundary. Shown when a page fails to render (for
 * example, the database is unreachable). The retry button re-renders the
 * route without a full reload.
 */
export default function PublicError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex w-full max-w-(--container-content) flex-1 flex-col items-center justify-center gap-6 px-4 py-24 text-center sm:px-6">
      <span className="flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <AlertCircle className="size-7" aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-2">
        <h1 className="font-serif text-3xl font-semibold tracking-tight text-foreground">
          Something went wrong
        </h1>
        <p className="max-w-md text-base leading-relaxed text-muted-foreground">
          This page could not be loaded. The problem is on our side, not yours —
          please try again.
        </p>
        {error.digest ? (
          <p className="font-mono text-xs text-muted-foreground/70">
            Reference: {error.digest}
          </p>
        ) : null}
      </div>
      <Button onClick={reset}>
        <RotateCcw className="size-4" aria-hidden="true" />
        Try again
      </Button>
    </div>
  );
}
