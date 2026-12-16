import Link from "next/link";
import { SlidersHorizontal, X } from "lucide-react";

import { SearchInput } from "@/components/domain/search-input";
import { Button } from "@/components/ui/button";
import type { LanguageOption } from "@/lib/catalogue";
import type { CourseStatusFilter } from "@/lib/catalogue";
import { cn } from "@/lib/utils";

export interface CourseFilterOptions {
  schools: ReadonlyArray<{ slug: string; title: string; code: string }>;
  pathways: ReadonlyArray<{ slug: string; title: string }>;
  languages: ReadonlyArray<LanguageOption>;
}

export interface CourseFilterValues {
  q: string;
  school: string;
  pathway: string;
  language: string;
  status: CourseStatusFilter;
}

export function courseFiltersActive(values: CourseFilterValues): boolean {
  return (
    values.q.length > 0 ||
    values.school.length > 0 ||
    values.pathway.length > 0 ||
    values.language.length > 0 ||
    values.status !== "all"
  );
}

const selectClass =
  "h-10 w-full appearance-none rounded-md border border-input bg-card px-3 pe-8 text-sm text-foreground shadow-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function FilterSelect({
  id,
  name,
  label,
  value,
  children,
}: {
  id: string;
  name: string;
  label: string;
  value: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-medium text-muted-foreground">
        {label}
      </label>
      <select id={id} name={name} defaultValue={value} className={selectClass}>
        {children}
      </select>
    </div>
  );
}

/**
 * Catalogue search and filter bar — a plain GET form, so it works without
 * JavaScript: submitting navigates to /courses?{q,school,pathway,language,
 * status} and the page re-renders server-side. Native selects keep the bar
 * dependency-free; auto-submit on change is a Phase 14 refinement.
 */
export function CourseFilters({
  options,
  values,
  className,
}: {
  options: CourseFilterOptions;
  values: CourseFilterValues;
  className?: string;
}) {
  const active = courseFiltersActive(values);

  return (
    <form
      action="/courses"
      method="get"
      role="search"
      aria-label="Search and filter the course catalogue"
      className={cn("rounded-lg border border-border bg-card p-4 sm:p-5", className)}
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="course-search" className="text-xs font-medium text-muted-foreground">
            Search
          </label>
          <SearchInput
            id="course-search"
            name="q"
            type="search"
            placeholder="Search by title, code or description…"
            defaultValue={values.q}
            autoComplete="off"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <FilterSelect id="filter-school" name="school" label="School" value={values.school}>
            <option value="">All schools</option>
            {options.schools.map((school) => (
              <option key={school.slug} value={school.slug}>
                {school.code} — {school.title}
              </option>
            ))}
          </FilterSelect>

          <FilterSelect id="filter-pathway" name="pathway" label="Pathway" value={values.pathway}>
            <option value="">All pathways</option>
            {options.pathways.map((pathway) => (
              <option key={pathway.slug} value={pathway.slug}>
                {pathway.title}
              </option>
            ))}
          </FilterSelect>

          <FilterSelect id="filter-language" name="language" label="Language" value={values.language}>
            <option value="">All languages</option>
            {options.languages.map((language) => (
              <option key={language.id} value={language.id}>
                {language.name}
              </option>
            ))}
          </FilterSelect>

          <FilterSelect id="filter-status" name="status" label="Status" value={values.status}>
            <option value="all">All statuses</option>
            <option value="published">Published</option>
            <option value="planned">Planned</option>
          </FilterSelect>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" size="sm">
            <SlidersHorizontal className="size-4" aria-hidden="true" />
            Apply filters
          </Button>
          {active ? (
            <Button asChild size="sm" variant="ghost">
              <Link href="/courses">
                <X className="size-4" aria-hidden="true" />
                Clear filters
              </Link>
            </Button>
          ) : null}
        </div>
      </div>
    </form>
  );
}
