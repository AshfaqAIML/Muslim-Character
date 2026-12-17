import type { Metadata } from "next";
import Link from "next/link";
import { listCourses } from "@/lib/cms/courses";
import { listSchools } from "@/lib/cms/schools";
import { StatusBadge, statusLabel } from "@/components/admin/status-badge";
import { PUBLISHING_STATUSES } from "@/lib/validation/common";
import { SearchInput } from "@/components/domain/search-input";

export const metadata: Metadata = { title: "Courses" };

/** Request-time rendering: session and database data. */
export const instant = false;

/**
 * Courses management — list with school/status/search filters (no-JS GET
 * form, the same pattern as the public catalogue).
 */
export default async function AdminCoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; status?: string; q?: string }>;
}) {
  const params = await searchParams;
  const schools = await listSchools();
  const selectedSchool = schools.find((s) => s.id === params.school)?.id;
  const selectedStatus = PUBLISHING_STATUSES.includes(
    (params.status ?? "") as (typeof PUBLISHING_STATUSES)[number],
  )
    ? params.status
    : undefined;

  const courses = await listCourses({
    schoolId: selectedSchool,
    status: selectedStatus,
    search: params.q?.trim() || undefined,
  });

  return (
    <div className="grid gap-6 [&>*]:min-w-0">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Courses</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {courses.length} course{courses.length === 1 ? "" : "s"} shown. The catalogue
            synchronises from the seeded curriculum; new courses can be drafted here.
          </p>
        </div>
        <Link
          href="/admin/courses/new"
          className="rounded-md bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground hover:bg-brand-800 dark:hover:bg-brand-400"
        >
          New course
        </Link>
      </header>

      <form
        method="get"
        className="grid gap-3 rounded-xl border border-border bg-card p-4 sm:flex sm:flex-wrap sm:items-center"
      >
        <div className="min-w-48 flex-1">
          <SearchInput name="q" defaultValue={params.q ?? ""} placeholder="Search code or title…" />
        </div>
        <label className="grid gap-1.5 text-sm text-muted-foreground sm:flex sm:items-center sm:gap-2">
          School
          <select
            name="school"
            defaultValue={selectedSchool ?? ""}
            className="w-full rounded-md border border-border bg-background px-2.5 py-2 text-sm text-foreground sm:w-auto sm:max-w-64"
          >
            <option value="">All schools</option>
            {schools.map((school) => (
              <option key={school.id} value={school.id}>
                {school.code} — {school.title}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm text-muted-foreground sm:flex sm:items-center sm:gap-2">
          Status
          <select
            name="status"
            defaultValue={selectedStatus ?? ""}
            className="w-full rounded-md border border-border bg-background px-2.5 py-2 text-sm text-foreground sm:w-auto"
          >
            <option value="">All statuses</option>
            {PUBLISHING_STATUSES.map((status) => (
              <option key={status} value={status}>
                {statusLabel(status)}
              </option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          className="justify-self-start rounded-md border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-muted sm:justify-self-auto"
        >
          Filter
        </button>
      </form>

      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full min-w-180 text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50 text-left">
              <th className="px-4 py-3 font-medium text-muted-foreground">Course</th>
              <th className="px-4 py-3 font-medium text-muted-foreground">School</th>
              <th className="px-4 py-3 font-medium text-muted-foreground">Books</th>
              <th className="px-4 py-3 font-medium text-muted-foreground">Status</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-sm text-muted-foreground">
                  No courses match these filters.
                </td>
              </tr>
            ) : (
              courses.map((course) => (
                <tr key={course.id} className="border-b border-border/60 last:border-0">
                  <td className="px-4 py-3">
                    <p className="font-medium text-foreground">
                      <span className="mr-2 rounded bg-muted px-1.5 py-0.5 text-xs font-semibold text-muted-foreground">
                        {course.code}
                      </span>
                      {course.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">/courses/{course.slug}</p>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                    {course.school.code}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{course._count.books}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={course.status} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/courses/${course.id}`}
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      Open →
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
