import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { siteConfig } from "@/config/site";
import { listPathways, listSchools } from "@/lib/catalogue";

/**
 * Public website layout: global header, footer and main landmark.
 *
 * `instant = false` renders this whole tree at request time: the footer and
 * the catalogue pages read live CMS data from the database, so their HTML
 * must never be baked at build time. (Static optimisation with cached holes
 * is a Phase 14 concern.)
 */
export const instant = false;

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const [schools, pathways] = await Promise.all([listSchools(), listPathways()]);

  return (
    <div className="flex min-h-full flex-1 flex-col bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      <SiteHeader
        navItems={[...siteConfig.navigation.primary]}
        cta={siteConfig.navigation.cta}
      />

      <main id="main-content" className="flex flex-1 flex-col">
        {children}
      </main>

      <SiteFooter
        schools={schools.map((school) => ({ slug: school.slug, title: school.title }))}
        pathways={pathways.map((pathway) => ({
          slug: pathway.slug,
          title: pathway.title,
        }))}
      />
    </div>
  );
}
