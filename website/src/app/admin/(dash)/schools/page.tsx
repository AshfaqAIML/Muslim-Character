import type { Metadata } from "next";
import Link from "next/link";
import { listSchools } from "@/lib/cms/schools";
import { StatusBadge } from "@/components/admin/status-badge";
import { ActionButton } from "@/components/admin/action-button";
import { EditSchoolDialog } from "./edit-school-dialog";
import { setSchoolStatusAction, deleteSchoolAction } from "./actions";
import { PUBLISHING_STATUSES } from "@/lib/validation/common";

export const metadata: Metadata = { title: "Schools" };

/** Request-time rendering: session and database data. */
export const instant = false;

/**
 * Schools management — the five schools are seeded structural data; the
 * CMS edits their landing-page fields and visibility status.
 */
export default async function AdminSchoolsPage() {
  const schools = await listSchools();

  return (
    <div className="grid gap-6 [&>*]:min-w-0">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Schools</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          The five schools of the programme. Editing updates the public school pages
          (titles, introductions, objectives) after saving.
        </p>
      </header>

      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full min-w-160 text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50 text-left">
              <th className="px-4 py-3 font-medium text-muted-foreground">School</th>
              <th className="px-4 py-3 font-medium text-muted-foreground">Slug</th>
              <th className="px-4 py-3 font-medium text-muted-foreground">Courses</th>
              <th className="px-4 py-3 font-medium text-muted-foreground">Status</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {schools.map((school) => (
              <tr key={school.id} className="border-b border-border/60 align-top last:border-0">
                <td className="px-4 py-3">
                  <p className="font-medium text-foreground">
                    <span className="mr-2 rounded bg-muted px-1.5 py-0.5 text-xs font-semibold text-muted-foreground">
                      {school.code}
                    </span>
                    {school.title}
                  </p>
                </td>
                <td className="px-4 py-3">
                  <Link
                    href={`/schools/${school.slug}`}
                    className="text-primary hover:underline"
                  >
                    /schools/{school.slug}
                  </Link>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{school._count.courses}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={school.status} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap items-center justify-end gap-2">
                    <ActionButton
                      action={setSchoolStatusAction}
                      fields={{
                        schoolId: school.id,
                        status:
                          school.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED",
                      }}
                    >
                      {school.status === "PUBLISHED" ? "Unpublish" : "Publish"}
                    </ActionButton>
                    <ActionButton
                      action={deleteSchoolAction}
                      fields={{ schoolId: school.id }}
                      variant="destructive"
                      confirm={`Delete school "${school.title}"? This is refused while courses are assigned.`}
                    >
                      Delete
                    </ActionButton>
                    <EditSchoolDialog
                      school={{
                        id: school.id,
                        code: school.code,
                        slug: school.slug,
                        title: school.title,
                        focus: school.focus,
                        introduction: school.introduction,
                        progression: school.progression,
                        objectives: school.objectives,
                        outcomes: school.outcomes,
                        order: school.order,
                      }}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted-foreground">
        Status values: {PUBLISHING_STATUSES.join(", ")}. A school must be PUBLISHED to appear in
        the public directory.
      </p>
    </div>
  );
}
