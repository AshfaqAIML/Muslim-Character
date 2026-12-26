import { PatternDivider } from "@/components/domain/pattern";
import { cn } from "@/lib/utils";

export interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  lede?: string;
  /** Optional content under the lede (e.g. metadata row, actions). */
  children?: React.ReactNode;
  className?: string;
}

/**
 * Editorial page header for inner pages of the public website: eyebrow,
 * display title, lede, and a gold khatam divider — consistent hierarchy on
 * every page.
 */
export function PageHeader({ eyebrow, title, lede, children, className }: PageHeaderProps) {
  return (
    <header
      className={cn(
        "hero-atmosphere border-b border-border bg-background",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-(--container-content) px-4 py-12 sm:px-6 md:py-16">
        <div className="flex max-w-3xl flex-col gap-4">
          {eyebrow ? (
            <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <span aria-hidden="true" className="h-px w-6 shrink-0 bg-gold-500/80" />
              {eyebrow}
            </p>
          ) : null}
          <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl">
            {title}
          </h1>
          {lede ? (
            <p className="text-lg leading-relaxed text-muted-foreground">{lede}</p>
          ) : null}
          {children}
        </div>
        <PatternDivider className="mt-8" />
      </div>
    </header>
  );
}
