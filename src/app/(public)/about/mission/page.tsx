import type { Metadata } from "next";
import Link from "next/link";

import { StarMark } from "@/components/domain/pattern";
import { PageHeader } from "@/components/site/page-header";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { missionContent } from "@/config/about";

export const metadata: Metadata = {
  title: missionContent.title,
  description:
    "The vision, mission and long-term goals of The Muslim Generation educational platform.",
};

export default function MissionPage() {
  return (
    <>
      <PageHeader
        eyebrow={missionContent.eyebrow}
        title={missionContent.title}
        lede={missionContent.lede}
      />

      <div className="mx-auto w-full max-w-(--container-content) px-4 py-14 sm:px-6 md:py-16">
        {/* Vision */}
        <section aria-labelledby="vision-heading">
          <SectionHeading title={missionContent.visionTitle} />
          <p className="mt-6 max-w-3xl font-serif text-2xl leading-relaxed tracking-tight text-foreground md:text-3xl">
            {missionContent.vision}
          </p>
        </section>

        {/* Mission */}
        <section aria-labelledby="mission-heading" className="mt-16">
          <SectionHeading title={missionContent.missionTitle} />
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-foreground/90">
            {missionContent.missionIntro}
          </p>
          <ul className="mt-6 flex max-w-3xl flex-col gap-4">
            {missionContent.missionPoints.map((point) => (
              <li key={point.slice(0, 24)} className="flex items-start gap-3.5">
                <StarMark className="mt-1.5 size-4 shrink-0 text-gold-500" />
                <span className="text-base leading-relaxed text-foreground/90">{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Long-term goals */}
        <section aria-labelledby="goals-heading" className="mt-16">
          <SectionHeading title={missionContent.goalsTitle} />
          <ol className="mt-6 flex max-w-3xl flex-col">
            {missionContent.goals.map((goal, index) => (
              <li
                key={goal.slice(0, 24)}
                className="flex items-start gap-4 border-b border-border py-4 last:border-none"
              >
                <span className="mt-0.5 font-mono text-sm font-medium tabular-nums text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-base leading-relaxed text-foreground/90">{goal}</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-12">
          <Button asChild>
            <Link href="/courses">Explore the learning catalogue</Link>
          </Button>
        </div>
      </div>
    </>
  );
}
