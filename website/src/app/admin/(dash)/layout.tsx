import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { AdminNav } from "@/components/admin/admin-nav";
import { logoutAction } from "./actions";

/**
 * Request-time rendering for the whole administration tree: every page
 * reads the session cookie and live database data.
 */
export const instant = false;

/**
 * Authenticated administration shell (the (dash) route group — every
 * admin page except /admin/login). Enforces the session server-side on
 * every request; individual actions re-check permissions.
 */
export default async function AdminDashLayout({ children }: { children: React.ReactNode }) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  return (
    <div className="flex min-h-screen flex-col bg-background lg:flex-row">
      <AdminNav
        displayName={session.displayName}
        username={session.username}
        logout={logoutAction}
      />
      <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto w-full max-w-5xl">{children}</div>
      </main>
    </div>
  );
}
