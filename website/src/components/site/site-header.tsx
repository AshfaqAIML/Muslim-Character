import Link from "next/link";

import { MobileNav, type NavItem } from "@/components/site/mobile-nav";
import { Logo } from "@/components/site/logo";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface SiteHeaderProps {
  /** Primary navigation. Route wiring happens in Phase 5; pass live routes only. */
  navItems?: NavItem[];
  /** Optional trailing call to action (e.g. "Start learning"). */
  cta?: { label: string; href: string } | null;
  className?: string;
}

/**
 * Global site header: wordmark, primary nav, theme toggle, CTA.
 * Solid ivory surface with a hairline divider — no glassmorphism.
 */
export function SiteHeader({ navItems = [], cta = null, className }: SiteHeaderProps) {
  return (
    <header className={cn("sticky top-0 z-40 border-b border-border bg-background", className)}>
      {/* Gold hairline — the brand thread along the top of every page */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(to_right,transparent,var(--color-gold-400),transparent)] opacity-80"
      />
      <div className="mx-auto flex h-16 w-full max-w-(--container-wide) items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/" aria-label="The Muslim Generation — home" className="shrink-0">
          <Logo />
        </Link>

        {navItems.length > 0 && (
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="relative rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground after:absolute after:inset-x-3 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-gold-500 after:content-[''] after:transition-transform after:duration-300 after:ease-out-expo hover:after:scale-x-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {cta && (
            <Button asChild size="sm" className="hidden sm:inline-flex">
              <Link href={cta.href}>{cta.label}</Link>
            </Button>
          )}
          <MobileNav items={navItems} />
        </div>
      </div>
    </header>
  );
}
