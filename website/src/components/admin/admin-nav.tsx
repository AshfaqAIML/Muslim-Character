"use client";

/**
 * Administration shell navigation — sidebar on desktop, collapsible
 * top-nav on mobile. Sections follow progress-status/00-project-foundation/platform/INFORMATION_ARCHITECTURE.md §4.13;
 * routes scheduled for later phases are shown as labelled stubs.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LogoMark } from "@/components/site/logo";

interface NavItem {
  href: string;
  label: string;
  phase?: number;
}

const NAV_SECTIONS: { heading: string; items: NavItem[] }[] = [
  {
    heading: "Content",
    items: [
      { href: "/admin", label: "Overview" },
      { href: "/admin/schools", label: "Schools" },
      { href: "/admin/pathways", label: "Pathways" },
      { href: "/admin/courses", label: "Courses" },
      { href: "/admin/books", label: "Books & volumes" },
      { href: "/admin/chapters", label: "Chapters & lessons" },
      { href: "/admin/content", label: "Content editor" },
    ],
  },
  {
    heading: "Assets",
    items: [{ href: "/admin/media", label: "Media library" }],
  },
  {
    heading: "System",
    items: [{ href: "/admin/settings", label: "Settings" }],
  },
  {
    heading: "Later phases",
    items: [
      { href: "/admin/verification", label: "Source verification", phase: 9 },
      { href: "/admin/workflow", label: "Publishing workflow", phase: 9 },
      { href: "/admin/users", label: "Users & roles", phase: 10 },
      { href: "/admin/assessments", label: "Assessments", phase: 11 },
      { href: "/admin/reports", label: "Reports", phase: 13 },
    ],
  },
];

function isActive(pathname: string, href: string): boolean {
  return href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
}

function NavLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="Administration" className="grid gap-5">
      {NAV_SECTIONS.map((section) => (
        <div key={section.heading}>
          <p className="mb-1.5 px-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/80">
            {section.heading}
          </p>
          <ul className="grid gap-0.5">
            {section.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className={`flex items-center justify-between rounded-md px-2 py-1.5 text-sm transition-colors ${
                    isActive(pathname, item.href)
                      ? "bg-primary text-primary-foreground font-medium"
                      : "text-foreground/80 hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.phase ? (
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                        isActive(pathname, item.href)
                          ? "bg-primary-foreground/20 text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      Phase {item.phase}
                    </span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function AdminNav({
  displayName,
  username,
  logout,
}: {
  displayName: string;
  username: string;
  logout: () => Promise<void>;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-card px-4 py-3 lg:hidden">
        <div className="flex items-center gap-2">
          <LogoMark className="h-7 w-7 text-primary" />
          <span className="text-sm font-semibold text-foreground">Admin</span>
        </div>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="admin-mobile-nav"
          className="rounded-md border border-border px-3 py-1.5 text-sm font-medium text-foreground"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <div id="admin-mobile-nav" className="border-b border-border bg-card px-4 py-4 lg:hidden">
          <NavLinks pathname={pathname} onNavigate={() => setOpen(false)} />
          <form action={logout} className="mt-5">
            <button
              type="submit"
              className="w-full rounded-md border border-border px-3 py-1.5 text-sm text-foreground hover:bg-muted"
            >
              Sign out ({displayName})
            </button>
          </form>
        </div>
      ) : null}

      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-border bg-card px-4 py-6 lg:flex">
        <div className="grid gap-6">
          <div className="flex items-center gap-2.5 px-2">
            <LogoMark className="h-8 w-8 text-primary" />
            <div>
              <p className="text-sm font-semibold leading-tight text-foreground">Administration</p>
              <p className="text-[11px] text-muted-foreground">The Muslim Generation</p>
            </div>
          </div>
          <NavLinks pathname={pathname} />
        </div>
        <div className="grid gap-2 border-t border-border pt-4">
          <Link
            href="/"
            className="rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            ← View public site
          </Link>
          <div className="px-2">
            <p className="truncate text-sm font-medium text-foreground">{displayName}</p>
            <p className="truncate text-xs text-muted-foreground">@{username}</p>
          </div>
          <form action={logout}>
            <button
              type="submit"
              className="w-full rounded-md border border-border px-3 py-1.5 text-left text-sm text-foreground hover:bg-muted"
            >
              Sign out
            </button>
          </form>
        </div>
      </aside>
    </>
  );
}
