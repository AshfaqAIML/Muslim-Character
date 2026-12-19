import type { Metadata } from "next";

/**
 * Root administration layout — applies to every /admin/** route including
 * the sign-in page. It only sets metadata (the area is never indexed);
 * the authenticated shell lives in the (dash) route group so that
 * /admin/login renders without it.
 */
export const metadata: Metadata = {
  title: {
    default: "Administration",
    template: "%s — Administration",
  },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
