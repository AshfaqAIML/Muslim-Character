import type { Metadata } from "next";
import Link from "next/link";
import { listSchools } from "@/lib/cms/schools";
import { listPathwaysForForm } from "@/lib/cms/courses";
import { CourseForm } from "../course-form";
import { createCourseAction } from "../actions";

export const metadata: Metadata = { title: "New course" };

/** Request-time rendering: session and database data. */
export const instant = false;

/**
 * Create a new course — starts as PLANNED (honest "in preparation" state)
 * until content and review move it through the lifecycle.
 */
export default async function NewCoursePage() {
  const [schools, pathways] = await Promise.all([listSchools(), listPathwaysForForm()]);

  return (
    <div className="grid gap-6 [&>*]:min-w-0">
      <header>
        <Link href="/admin/courses" className="text-sm text-muted-foreground hover:text-foreground">
          ← Courses
        </Link>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">New course</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          New courses enter the catalogue as <strong>Planned</strong> — the honest
          &ldquo;in preparation&rdquo; state — until their content is drafted and reviewed.
        </p>
      </header>
      <div className="rounded-xl border border-border bg-card p-6">
        <CourseForm
          action={createCourseAction}
          submitLabel="Create course"
          schools={schools.map((school) => ({
            id: school.id,
            title: school.title,
            code: school.code,
          }))}
          pathways={pathways}
          values={{
            code: "",
            slug: "",
            title: "",
            summary: null,
            description: null,
            objectives: null,
            completionRequirements: null,
            difficulty: null,
            targetAgeNote: null,
            order: 0,
            pathwayIds: [],
          }}
        />
      </div>
    </div>
  );
}
