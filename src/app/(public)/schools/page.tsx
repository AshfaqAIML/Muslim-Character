import type { Metadata } from "next";

import { SchoolCard } from "@/components/domain/school-card";
import { PageHeader } from "@/components/site/page-header";
import { listSchools } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Our Schools",
  description:
    "The five schools of The Muslim Generation: foundations, character and spirituality, family, the modern world, and civilisation and leadership.",
};

/** Live catalogue data — blocking, request-time rendering. */
export const instant = false;

export default async function SchoolsDirectoryPage() {
  const schools = await listSchools();

  return (
    <>
      <PageHeader
        eyebrow="Our schools"
        title="Five schools of learning"
        lede="The programme is organised into five schools, each covering one area of Islamic learning. Together they form a complete education — from the first articles of faith to leadership and service."
      />

      <div className="mx-auto w-full max-w-(--container-wide) px-4 py-14 sm:px-6 md:py-16">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {schools.map((school) => (
            <li key={school.id} className="h-full">
              <SchoolCard
                code={school.code}
                title={school.title}
                focus={school.focus}
                publishedCourses={
                  school.courses.filter((course) => course.status === "PUBLISHED").length
                }
                plannedCourses={
                  school.courses.filter((course) => course.status === "PLANNED").length
                }
                href={`/schools/${school.slug}`}
              />
            </li>
          ))}
        </ul>

        <p className="mt-10 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Each school opens with its own courses and books. Entries still being written are
          labelled as planned — nothing is published to fill a page.
        </p>
      </div>
    </>
  );
}
