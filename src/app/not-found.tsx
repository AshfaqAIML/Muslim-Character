import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Home } from "lucide-react";

import { StarMark } from "@/components/domain/pattern";
import { Logo } from "@/components/site/logo";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

/**
 * Root not-found boundary: shown for addresses that match no route at all.
 * Renders inside the root layout (no site header/footer), so it carries the
 * logo itself. Unmatched routes answer with a real 404 status.
 */
export default function RootNotFound() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 w-full max-w-(--container-wide) items-center px-4 sm:px-6">
          <Link href="/" aria-label={`${siteConfig.name} — home`}>
            <Logo />
          </Link>
        </div>
      </header>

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
            The address may have changed, or the page may not exist yet.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button asChild>
            <Link href="/">
              <Home className="size-4" aria-hidden="true" />
              Back to the homepage
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/courses">
              <Compass className="size-4" aria-hidden="true" />
              Explore the catalogue
            </Link>
          </Button>
        </div>
      </div>

      <footer className="border-t border-border py-6">
        <p className="mx-auto w-full max-w-(--container-wide) px-4 text-sm text-muted-foreground sm:px-6">
          © {siteConfig.name}. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
