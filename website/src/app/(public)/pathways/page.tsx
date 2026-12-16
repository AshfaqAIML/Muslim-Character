import type { Metadata } from "next";

import { PathwayCard } from "@/components/domain/pathway-card";
import { PageHeader } from "@/components/site/page-header";
import { listPathways } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Learning Pathways",
  description:
    "Five age-based learning pathways — from Young Explorers (ages 7–10) to Adult and Family Education.",
};

/** Live catalogue data — blocking, request-time rendering. */
export const instant = false;

export default async function PathwaysPage() {
  const pathways = await listPathways();

  return (
    <>
      <PageHeader
        eyebrow="Learning pathways"
        title="Learning designed for each stage of life"
        lede="Every pathway is built for a specific age and stage, so learning is never too simple, never too hard, and always age-appropriate. The same verified content deepens as the learner grows."
      />

      <div className="mx-auto w-full max-w-(--container-wide) px-4 py-14 sm:px-6 md:py-16">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pathways.map((pathway, index) => (
            <li key={pathway.id} className="h-full">
              <PathwayCard
                code={pathway.code}
                title={pathway.title}
                ageLabel={
                  pathway.ageMin !== null && pathway.ageMax !== null
                    ? `Ages ${pathway.ageMin}–${pathway.ageMax}`
                    : "Adults & families"
                }
                description={pathway.description}
                courseCount={
                  pathway.courses.filter((cp) =>
                    ["PLANNED", "PUBLISHED"].includes(cp.course.status),
                  ).length
                }
                href={`/pathways/${pathway.slug}`}
                tone={Math.min(index + 1, 5) as 1 | 2 | 3 | 4 | 5}
              />
            </li>
          ))}
        </ul>

        <p className="mt-10 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Pathways for young learners include guidance for parents and guardians — see the page
          for each pathway. There is no open child-to-child communication anywhere on the platform.
        </p>
      </div>
    </>
  );
}
