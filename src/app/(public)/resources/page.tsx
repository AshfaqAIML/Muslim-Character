import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download, FileText } from "lucide-react";

import { PageHeader } from "@/components/site/page-header";
import { SectionHeading } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { listSchools } from "@/lib/catalogue";
import {
  isResourceType,
  listResources,
  RESOURCE_TYPE_LABELS,
  type LearningResourceRow,
  type ResourceType,
} from "@/lib/resources";

export const metadata: Metadata = {
  title: "Learning Resources",
  description:
    "Supplementary learning materials of The Muslim Generation — worksheets, reference sheets, audio and video, organised by school and type.",
};

/** Live data — blocking, request-time rendering. */
export const instant = false;

interface ResourcesPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function firstValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

function ResourceRow({ resource }: { resource: LearningResourceRow }) {
  const typeLabel = RESOURCE_TYPE_LABELS[resource.type as ResourceType] ?? resource.type;
  const href = resource.externalUrl ?? undefined;

  return (
    <li className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1.5">
          <h3 className="font-serif text-lg font-semibold leading-snug tracking-tight text-foreground">
            {resource.title}
          </h3>
          <p className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            <Badge variant="outline">{typeLabel}</Badge>
            {resource.course ? <span>{resource.course.code} · {resource.course.title}</span> : null}
            {resource.isDownloadable ? (
              <span className="inline-flex items-center gap-1">
                <Download className="size-3" aria-hidden="true" />
                Downloadable
              </span>
            ) : null}
          </p>
        </div>
        {href ? (
          <Button asChild size="sm" variant="ghost">
            <a href={href} target="_blank" rel="noopener noreferrer">
              Open
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </Button>
        ) : null}
      </div>
      {resource.description ? (
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{resource.description}</p>
      ) : null}
    </li>
  );
}

export default async function ResourcesPage({ searchParams }: ResourcesPageProps) {
  const params = await searchParams;

  const rawType = firstValue(params.type);
  const type = isResourceType(rawType) ? rawType : undefined;

  const [resources, schools] = await Promise.all([
    listResources({ type }),
    listSchools(),
  ]);

  // Group by owning school; resources without a school are "platform-wide".
  const groups = schools
    .map((school) => ({
      title: `${school.code} — ${school.title}`,
      resources: resources.filter((r) => r.schoolId === school.id),
    }))
    .filter((group) => group.resources.length > 0);

  const platformWide = resources.filter((r) => r.schoolId === null);

  const selectClass =
    "h-10 w-full appearance-none rounded-md border border-input bg-card px-3 pe-8 text-sm text-foreground shadow-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-64";

  return (
    <>
      <PageHeader
        eyebrow="Beyond the books"
        title="Learning resources"
        lede="Supplementary materials that support the courses: worksheets, reference sheets, templates, audio and video — organised by school, filtered by type, published only after review."
      />

      <div className="mx-auto w-full max-w-(--container-content) px-4 py-14 sm:px-6 md:py-16">
        {/* Type filter (server-rendered GET form) */}
        <form
          action="/resources"
          method="get"
          role="search"
          aria-label="Filter resources by type"
          className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4 sm:w-fit sm:flex-row sm:items-end sm:gap-5 sm:p-5"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="resource-type" className="text-xs font-medium text-muted-foreground">
              Resource type
            </label>
            <select id="resource-type" name="type" defaultValue={type ?? ""} className={selectClass}>
              <option value="">All types</option>
              {(Object.keys(RESOURCE_TYPE_LABELS) as ResourceType[]).map((key) => (
                <option key={key} value={key}>
                  {RESOURCE_TYPE_LABELS[key]}
                </option>
              ))}
            </select>
          </div>
          <Button type="submit" size="sm" className="sm:mb-0.5">
            <FileText className="size-4" aria-hidden="true" />
            Apply
          </Button>
        </form>

        {resources.length === 0 ? (
          <div className="mt-10 rounded-lg border border-dashed border-border bg-card p-6">
            <p className="text-sm leading-relaxed text-muted-foreground">
              No resources{type ? ` of type “${RESOURCE_TYPE_LABELS[type]}”` : ""} have been
              published yet. Supplementary materials are prepared alongside each course and appear
              here once they have passed the same scholarly review as the books themselves.
            </p>
            <Link
              href="/courses"
              className="mt-3 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Browse the course catalogue meanwhile
            </Link>
          </div>
        ) : (
          <>
            {groups.map((group) => (
              <section key={group.title} className="mt-14">
                <SectionHeading title={group.title} />
                <ul className="mt-8 flex flex-col gap-4">
                  {group.resources.map((resource) => (
                    <ResourceRow key={resource.id} resource={resource} />
                  ))}
                </ul>
              </section>
            ))}
            {platformWide.length > 0 ? (
              <section className="mt-14">
                <SectionHeading title="Platform-wide" />
                <ul className="mt-8 flex flex-col gap-4">
                  {platformWide.map((resource) => (
                    <ResourceRow key={resource.id} resource={resource} />
                  ))}
                </ul>
              </section>
            ) : null}
          </>
        )}
      </div>
    </>
  );
}
