import { cn } from "@/lib/utils";

/**
 * Brand mark: an eight-pointed khatam star (two rotated squares) — a classical
 * Islamic geometric motif, rendered as a single original stroke drawing.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={cn("size-7", className)}
    >
      <rect x="9.5" y="9.5" width="13" height="13" />
      <rect x="9.5" y="9.5" width="13" height="13" transform="rotate(45 16 16)" />
      <circle cx="16" cy="16" r="2.25" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Full wordmark: star mark + institution name in the editorial serif.
 * `inverted` is for placement on deep emerald surfaces.
 */
export function Logo({
  className,
  inverted = false,
  markClassName,
}: {
  className?: string;
  inverted?: boolean;
  markClassName?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark
        className={cn(
          "text-primary dark:text-brand-300",
          inverted && "text-gold-400",
          markClassName,
        )}
      />
      <span
        className={cn(
          "font-serif text-lg font-semibold leading-none tracking-tight",
          inverted ? "text-primary-foreground" : "text-foreground",
        )}
      >
        The Muslim Generation
      </span>
    </span>
  );
}
