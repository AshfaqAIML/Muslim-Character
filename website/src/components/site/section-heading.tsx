import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  /** Small uppercase label above the title. */
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "start" | "center";
  className?: string;
}

/**
 * Consistent section heading for homepage sections and inner-page blocks:
 * eyebrow, serif title, muted description. Centered variant constrains the
 * description and centres content for symmetric sections.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "start",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex max-w-2xl flex-col gap-3",
        centered && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary text-balance">
          <span aria-hidden="true" className="h-px w-6 shrink-0 bg-gold-500/80" />
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}
