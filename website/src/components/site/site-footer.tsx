import Link from "next/link";
import { Mail } from "lucide-react";

import { Logo } from "@/components/site/logo";
import { PatternLattice } from "@/components/domain/pattern";
import { siteConfig } from "@/config/site";

export interface FooterLink {
  slug: string;
  title: string;
}

export interface SiteFooterProps {
  /** Published schools from the database (slug + title). */
  schools: readonly FooterLink[];
  /** Published pathways from the database (slug + title). */
  pathways: readonly FooterLink[];
}

const exploreLinks = [
  { label: "About", href: "/about" },
  { label: "Our mission", href: "/about/mission" },
  { label: "Educational philosophy", href: "/about/philosophy" },
  { label: "Course catalogue", href: "/courses" },
  { label: "Learning resources", href: "/resources" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

const policyLinks = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms of use", href: "/terms" },
] as const;

/**
 * Global site footer — a fixed deep-emerald "printed" surface (like the book
 * covers), so its colours do not follow the light/dark theme tokens.
 */
export function SiteFooter({ schools, pathways }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-brand-900 text-brand-100">
      {/* Masked lattice watermark — the manuscript pattern, fading downward */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 text-brand-300/[0.08] [mask-image:linear-gradient(to_bottom,black,transparent)]"
      >
        <PatternLattice />
      </div>
      <div className="relative mx-auto w-full max-w-(--container-wide) px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="flex max-w-sm flex-col gap-4">
            <Logo inverted />
            <p className="text-sm leading-relaxed text-brand-200">
              {siteConfig.description}
            </p>
            <p className="text-xs leading-relaxed text-brand-200">
              Urdu — the language of learning · Arabic — the language of the
              sources · English — in support
            </p>
          </div>

          {/* Explore */}
          <nav aria-label="Footer — explore">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              Explore
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-100 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Schools */}
          <nav aria-label="Footer — schools">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              Our schools
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {schools.map((school) => (
                <li key={school.slug}>
                  <Link
                    href={`/schools/${school.slug}`}
                    className="text-sm text-brand-100 transition-colors hover:text-white"
                  >
                    {school.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Pathways */}
          <nav aria-label="Footer — pathways">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              Learning pathways
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {pathways.map((pathway) => (
                <li key={pathway.slug}>
                  <Link
                    href={`/pathways/${pathway.slug}`}
                    className="text-sm text-brand-100 transition-colors hover:text-white"
                  >
                    {pathway.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-brand-700/60">
        <div className="mx-auto flex w-full max-w-(--container-wide) flex-col gap-4 px-4 py-6 sm:px-6 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-brand-200">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {policyLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-brand-200 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="inline-flex items-center gap-1.5 text-xs text-brand-200 transition-colors hover:text-white"
            >
              <Mail className="size-3.5" aria-hidden="true" />
              {siteConfig.contact.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
