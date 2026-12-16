import type { Metadata } from "next";
import Link from "next/link";
import { Compass } from "lucide-react";

import { StarMark } from "@/components/domain/pattern";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  /** The not-found UI streams inside a committed shell on param routes — keep it out of indexes. */
  robots: { index: false },
};

/**
 * Not-found boundary for public pages (unknown school/pathway slugs and
 * notFound() calls). Renders within the public layout.
 *
 * Note: under Cache Components/PPR the shell is committed before notFound()
 * resolves on dynamic-param routes, so the HTTP status stays 200 there —
 * hence the noindex above. Bot junk is filtered earlier by src/proxy.ts.
 */
export default function PublicNotFound() {
  return (
    <div className="mx-auto flex w-full max-w-(--container-content) flex-1 flex-col items-center justify-center gap-6 px-4 py-24 text-center sm:px-6">
      <StarMark className="size-10 text-gold-500" />
      <div className="flex flex-col gap-2">
        <p className="font-mono text-sm font-medium tracking-widest text-muted-foreground">
          404
        </p>
        <h1 className="font-serif text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          We could not find that page
        </h1>
        <p className="max-w-md text-base leading-relaxed text-muted-foreground">
          The address may have changed, or the entry may not exist. The
          catalogue shows everything that does.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button asChild>
          <Link href="/">
            <Compass className="size-4" aria-hidden="true" />
            Back to the homepage
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/courses">Explore the catalogue</Link>
        </Button>
      </div>
    </div>
  );
}
