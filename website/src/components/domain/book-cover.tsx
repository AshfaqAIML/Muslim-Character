import { cn } from "@/lib/utils";
import { PatternCorner, StarMark } from "@/components/domain/pattern";

export interface BookCoverProps {
  /** Book title in its primary language (Urdu books render in Nastaliq, RTL). */
  title: string;
  /** Language of the title, e.g. "ur" or "en". */
  titleLang?: string;
  /** Human-readable book code, e.g. "YE-01". */
  code: string;
  /** Small series/subject line under the title (optional). */
  subtitle?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = {
  sm: {
    wrap: "w-36",
    title: "text-base leading-[1.9]",
    titleHonorific: "text-sm leading-[1.8]",
    code: "text-[10px]",
    star: "size-3.5",
    pad: "px-5 py-5",
    padHonorific: "px-5 py-4",
    gap: "gap-3",
  },
  md: {
    wrap: "w-44",
    title: "text-2xl leading-[2]",
    titleHonorific: "text-xl leading-[1.8]",
    code: "text-xs",
    star: "size-4",
    pad: "px-6 py-7",
    padHonorific: "px-6 py-5",
    gap: "gap-4",
  },
  lg: {
    wrap: "w-56",
    title: "text-3xl leading-[2]",
    titleHonorific: "text-2xl leading-[1.8]",
    code: "text-sm",
    star: "size-5",
    pad: "px-6 py-7",
    padHonorific: "px-6 py-5",
    gap: "gap-4",
  },
} as const;

/**
 * Typographic book cover — an original design, not stock imagery.
 *
 * Deep emerald ground, double gold hairline frame, corner khatam marks and
 * the title set in Nastaliq. Covers are theme-independent "printed" objects,
 * so their colours are fixed (not semantic tokens).
 */
export function BookCover({
  title,
  titleLang = "ur",
  code,
  subtitle,
  size = "md",
  className,
}: BookCoverProps) {
  const s = sizes[size];
  const isRtl = titleLang === "ur" || titleLang === "ar" || titleLang === "fa";
  // Titles carrying the Prophetic honorific ligature (ﷺ, U+FDFA) step down
  // one type size: its stacked descender paints well below the line box and
  // a full-size three-line title collides with the code label at the foot.
  const hasHonorific = title.includes("\uFDFA");

  return (
    <figure
      className={cn(
        "relative aspect-[2/3] shrink-0 select-none overflow-hidden rounded-md bg-brand-900 text-center shadow-md",
        s.wrap,
        className,
      )}
      aria-label={`Book cover: ${title}`}
    >
      {/* Double hairline frame */}
      <div className="pointer-events-none absolute inset-2.5 rounded-sm border border-gold-400/60" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-3.5 rounded-sm border border-gold-400/25" aria-hidden="true" />

      {/* Corner marks */}
      <PatternCorner className="absolute start-4 top-4 size-5 text-gold-400/70" />
      <PatternCorner className="absolute end-4 top-4 size-5 text-gold-400/70" flipX />
      <PatternCorner className="absolute start-4 bottom-4 size-5 text-gold-400/70" flipY />
      <PatternCorner className="absolute end-4 bottom-4 size-5 text-gold-400/70" flipX flipY />

      <figcaption
        className={cn(
          "relative flex h-full flex-col items-center justify-between",
          hasHonorific ? s.padHonorific : s.pad,
        )}
      >
        <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-300/90">
          The Muslim Generation
        </span>

        <div className={cn("flex flex-col items-center", s.gap)}>
          <StarMark className={cn("text-gold-400", s.star)} />
          <span
            lang={titleLang}
            dir={isRtl ? "rtl" : "ltr"}
            className={cn(
              // Fixed ivory on the printed emerald cover — never theme tokens
              "font-urdu text-brand-50 [text-shadow:0_1px_2px_rgb(0_0_0/0.25)]",
              // Nastaliq honorific ligatures (ﷺ) paint below their line box;
              // the padding keeps the deep descenders off the code label
              isRtl && "pb-2",
              !isRtl && "font-serif",
              hasHonorific ? s.titleHonorific : s.title,
            )}
          >
            {title}
          </span>
          {subtitle ? (
            <span
              lang={titleLang}
              dir={isRtl ? "rtl" : "ltr"}
              className={cn(
                "font-sans text-xs tracking-wide text-gold-200/80",
                isRtl && "font-urdu text-sm leading-relaxed",
              )}
            >
              {subtitle}
            </span>
          ) : null}
        </div>

        <span className={cn("font-sans font-medium tracking-[0.2em] text-gold-300/90", s.code)}>
          {code}
        </span>
      </figcaption>
    </figure>
  );
}
