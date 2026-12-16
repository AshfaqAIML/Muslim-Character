import type { Metadata } from "next";
import Link from "next/link";
import { BookMarked, Compass, Library, ShieldCheck } from "lucide-react";

import { PageHeader } from "@/components/site/page-header";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { aboutContent } from "@/config/about";

export const metadata: Metadata = {
  title: aboutContent.title,
  description:
    "What The Muslim Generation is, whom it serves, and how its content is governed and verified.",
};

const offerIcons = [Library, Compass, BookMarked, ShieldCheck] as const;

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow={aboutContent.eyebrow} title={aboutContent.title} lede={aboutContent.lede} />

      <div className="mx-auto w-full max-w-(--container-content) px-4 py-14 sm:px-6 md:py-16">
        {/* The story */}
        <div className="flex max-w-3xl flex-col gap-5">
          {aboutContent.story.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="text-base leading-relaxed text-foreground/90">
              {paragraph}
            </p>
          ))}
        </div>

        {/* What the platform offers */}
        <section aria-labelledby="offer-heading" className="mt-16">
          <SectionHeading title={aboutContent.offerTitle} />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {aboutContent.offers.map((offer, index) => {
              const Icon = offerIcons[index] ?? Library;
              return (
                <li
                  key={offer.title}
                  className="flex flex-col gap-3 rounded-lg border border-border bg-card p-6"
                >
                  <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-primary dark:bg-brand-900/70 dark:text-brand-300">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-foreground">{offer.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {offer.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Governance */}
        <section aria-labelledby="governance-heading" className="mt-16">
          <SectionHeading title={aboutContent.governanceTitle} />
          <div className="mt-8 flex max-w-3xl flex-col gap-5">
            {aboutContent.governance.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-base leading-relaxed text-foreground/90">
                {paragraph}
              </p>
            ))}
            <ol className="flex flex-wrap items-center gap-3 pt-2 text-sm font-medium text-foreground">
              <li className="rounded-md border border-border bg-card px-3 py-1.5">Author drafts</li>
              <li aria-hidden="true" className="text-muted-foreground">→</li>
              <li className="rounded-md border border-border bg-card px-3 py-1.5">Scholar verifies</li>
              <li aria-hidden="true" className="text-muted-foreground">→</li>
              <li className="rounded-md border border-border bg-card px-3 py-1.5">Editor publishes</li>
            </ol>
          </div>
        </section>

        {/* Honest status */}
        <aside
          aria-label="Development status"
          className="mt-16 rounded-lg border-s-2 border-gold-500 bg-accent/60 p-5 md:p-6"
        >
          <p className="text-sm leading-relaxed text-accent-foreground">
            {aboutContent.statusNote}
          </p>
        </aside>

        {/* Continue reading */}
        <div className="mt-12 flex flex-wrap gap-3">
          <Button asChild variant="outline">
            <Link href={aboutContent.missionLink.href}>{aboutContent.missionLink.label}</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href={aboutContent.philosophyLink.href}>
              {aboutContent.philosophyLink.label}
            </Link>
          </Button>
        </div>
      </div>
    </>
  );
}
