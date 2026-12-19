import type { Metadata } from "next";
import Link from "next/link";
import { listPathways } from "@/lib/cms/pathways";
import { ActionButton } from "@/components/admin/action-button";
import { EditPathwayDialog } from "./edit-pathway-dialog";
import { deletePathwayAction } from "./actions";

export const metadata: Metadata = { title: "Pathways" };

/** Request-time rendering: session and database data. */
export const instant = false;

/**
 * Learning pathways management — the five age-based pathways are seeded
 * structural data; the CMS edits their presentation fields.
 */
export default async function AdminPathwaysPage() {
  const pathways = await listPathways();

  return (
    <div className="grid gap-6 [&>*]:min-w-0">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Learning pathways
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          The five age-based pathways. Course mapping is managed on each course&apos;s page.
        </p>
      </header>

      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full min-w-160 text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50 text-left">
              <th className="px-4 py-3 font-medium text-muted-foreground">Pathway</th>
              <th className="px-4 py-3 font-medium text-muted-foreground">Ages</th>
              <th className="px-4 py-3 font-medium text-muted-foreground">Slug</th>
              <th className="px-4 py-3 font-medium text-muted-foreground">Mapped</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pathways.map((pathway) => (
              <tr key={pathway.id} className="border-b border-border/60 align-top last:border-0">
                <td className="px-4 py-3">
                  <p className="font-medium text-foreground">
                    <span className="mr-2 rounded bg-muted px-1.5 py-0.5 text-xs font-semibold text-muted-foreground">
                      {pathway.code}
                    </span>
                    {pathway.title}
                  </p>
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                  {pathway.ageMin && pathway.ageMax ? `${pathway.ageMin}–${pathway.ageMax}` : "—"}
                </td>
                <td className="px-4 py-3">
                  <Link href={`/pathways/${pathway.slug}`} className="text-primary hover:underline">
                    /pathways/{pathway.slug}
                  </Link>
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {pathway._count.courses} courses · {pathway._count.books} books
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap items-center justify-end gap-2">
                    <ActionButton
                      action={deletePathwayAction}
                      fields={{ pathwayId: pathway.id }}
                      variant="destructive"
                      confirm={`Delete pathway "${pathway.title}"? Refused while mappings exist.`}
                    >
                      Delete
                    </ActionButton>
                    <EditPathwayDialog
                      pathway={{
                        id: pathway.id,
                        code: pathway.code,
                        slug: pathway.slug,
                        title: pathway.title,
                        description: pathway.description,
                        guardianNote: pathway.guardianNote,
                        ageMin: pathway.ageMin,
                        ageMax: pathway.ageMax,
                        order: pathway.order,
                      }}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
