import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourseDetail, listPathwaysForForm } from "@/lib/cms/courses";
import { listVersions } from "@/lib/cms/status";
import { CourseForm } from "../course-form";
import { updateCourseAction, deleteCourseAction, changeCourseStatusAction } from "../actions";
import { ActionButton } from "@/components/admin/action-button";
import { StatusBadge, statusLabel } from "@/components/admin/status-badge";
import { STATUS_TRANSITIONS } from "@/lib/validation/common";

export const metadata: Metadata = { title: "Edit course" };

/** Request-time rendering: session and database data. */
export const instant = false;

/**
 * Course edit page — presentation fields, pathway mapping, lifecycle
 * controls (with allowed transitions only) and version history.
 */
export default async function EditCoursePage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const [course, pathways] = await Promise.all([
    getCourseDetail(courseId),
    listPathwaysForForm(),
  ]);
  if (!course) notFound();

  const versions = await listVersions("course", course.id);
  const allowed = STATUS_TRANSITIONS[course.status as keyof typeof STATUS_TRANSITIONS] ?? [];

  return (
    <div className="grid gap-6 [&>*]:min-w-0">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link href="/admin/courses" className="text-sm text-muted-foreground hover:text-foreground">
            ← Courses
          </Link>
          <h1 className="mt-2 flex flex-wrap items-center gap-3 text-2xl font-semibold tracking-tight text-foreground">
            <span className="rounded bg-muted px-2 py-0.5 text-base font-semibold text-muted-foreground">
              {course.code}
            </span>
            {course.title}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            <StatusBadge status={course.status} />
            <span className="ml-2">
              {course.school.code} — {course.school.title}
            </span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/courses/${course.slug}`}
            className="rounded-md border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
          >
            View public page
          </Link>
          <ActionButton
            action={deleteCourseAction}
            fields={{ courseId: course.id }}
            variant="destructive"
            confirm={`Delete course "${course.title}"? Refused while books are assigned.`}
          >
            Delete
          </ActionButton>
        </div>
      </header>

      <section className="rounded-xl border border-border bg-card p-5">
        <h2 className="text-sm font-semibold text-foreground">Publishing lifecycle</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Current status: <strong>{statusLabel(course.status)}</strong>. Publishing writes an
          immutable version snapshot.
        </p>
        {allowed.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {allowed.map((status) => (
              <ActionButton
                key={status}
                action={changeCourseStatusAction}
                fields={{ courseId: course.id, status }}
              >
                → {statusLabel(status)}
              </ActionButton>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-xs text-muted-foreground">
            No transitions available from this status.
          </p>
        )}
        {versions.length > 0 ? (
          <p className="mt-3 text-xs text-muted-foreground">
            Version history: {versions.map((v) => `v${v.versionNumber}`).join(", ")}
          </p>
        ) : null}
      </section>

      <section className="rounded-xl border border-border bg-card p-6">
        <CourseForm
          action={updateCourseAction}
          submitLabel="Save course"
          lockedSchoolId={course.schoolId}
          schools={[]}
          pathways={pathways}
          values={{
            id: course.id,
            code: course.code,
            slug: course.slug,
            title: course.title,
            summary: course.summary,
            description: course.description,
            objectives: course.objectives,
            completionRequirements: course.completionRequirements,
            difficulty: course.difficulty,
            targetAgeNote: course.targetAgeNote,
            order: course.order,
            pathwayIds: course.pathways.map((mapping) => mapping.pathway.id),
          }}
        />
      </section>

      {course.books.length > 0 ? (
        <section className="rounded-xl border border-border bg-card p-5">
          <h2 className="text-sm font-semibold text-foreground">Books of this course</h2>
          <ul className="mt-2 grid gap-1.5 text-sm">
            {course.books.map((book) => (
              <li key={book.id} className="flex items-center justify-between gap-3">
                <span className="text-foreground">
                  <span className="mr-2 rounded bg-muted px-1.5 py-0.5 text-xs font-semibold text-muted-foreground">
                    {book.code}
                  </span>
                  {book.title}
                </span>
                <Link
                  href={`/admin/books/${book.id}`}
                  className="text-sm font-medium text-primary hover:underline"
                >
                  Manage →
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
