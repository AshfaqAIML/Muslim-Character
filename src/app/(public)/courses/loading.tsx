import { Skeleton } from "@/components/ui/skeleton";

/**
 * Catalogue loading state: an honest skeleton of the page structure —
 * heading area, content column and card grid — so navigation feels instant
 * without pretending content has arrived.
 *
 * Deliberately scoped to /courses only: a route-level loading boundary on
 * the dynamic-param routes ([school], [pathway]) would commit a 200 shell
 * before notFound() can set the correct 404 status under PPR.
 */
export default function CoursesLoading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="mx-auto w-full max-w-(--container-wide) px-4 py-14 sm:px-6 md:py-20"
    >
      <div className="flex flex-col gap-4">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-10 w-full max-w-xl" />
        <Skeleton className="h-5 w-full max-w-2xl" />
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="flex flex-col gap-4 rounded-lg border border-border p-6">
            <Skeleton className="h-8 w-24" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        ))}
      </div>
    </div>
  );
}
