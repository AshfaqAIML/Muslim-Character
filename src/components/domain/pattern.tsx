import { cn } from "@/lib/utils";

/**
 * Original Islamic geometric patterns for The Muslim Generation.
 *
 * All variants are stroke drawings in `currentColor` so they inherit the
 * text colour of their container and adapt to light/dark modes. They are
 * decorative (`aria-hidden`) and must be used sparingly — as accents and
 * watermarks, never as full-bleed backgrounds behind body text
 * (DESIGN_GUIDELINES §9).
 */

/** Single eight-pointed khatam star mark. */
export function StarMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      aria-hidden="true"
      className={cn("size-4", className)}
    >
      <rect x="7.25" y="7.25" width="9.5" height="9.5" />
      <rect x="7.25" y="7.25" width="9.5" height="9.5" transform="rotate(45 12 12)" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Repeating khatam lattice. Designed for low-opacity watermark surfaces
 * (e.g. hero panels, section backgrounds) — pair with `text-primary/10`
 * style opacity utilities.
 */
export function PatternLattice({
  className,
  tile = 52,
}: {
  className?: string;
  tile?: number;
}) {
  return (
    <svg
      className={cn("h-full w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern
          id="tmg-lattice"
          width={tile}
          height={tile}
          patternUnits="userSpaceOnUse"
        >
          {/* Khatam star at tile centre */}
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <rect
              x={tile / 2 - tile * 0.16}
              y={tile / 2 - tile * 0.16}
              width={tile * 0.32}
              height={tile * 0.32}
            />
            <rect
              x={tile / 2 - tile * 0.16}
              y={tile / 2 - tile * 0.16}
              width={tile * 0.32}
              height={tile * 0.32}
              transform={`rotate(45 ${tile / 2} ${tile / 2})`}
            />
            {/* Small diamonds at tile corners tie the stars into a lattice */}
            <rect
              x={-tile * 0.06}
              y={-tile * 0.06}
              width={tile * 0.12}
              height={tile * 0.12}
              transform={`rotate(45 0 0)`}
            />
            <rect
              x={tile - tile * 0.06}
              y={tile - tile * 0.06}
              width={tile * 0.12}
              height={tile * 0.12}
              transform={`rotate(45 ${tile} ${tile})`}
            />
            <rect
              x={-tile * 0.06}
              y={tile - tile * 0.06}
              width={tile * 0.12}
              height={tile * 0.12}
              transform={`rotate(45 0 ${tile})`}
            />
            <rect
              x={tile - tile * 0.06}
              y={-tile * 0.06}
              width={tile * 0.12}
              height={tile * 0.12}
              transform={`rotate(45 ${tile} 0)`}
            />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#tmg-lattice)" />
    </svg>
  );
}

/**
 * Section divider: hairlines that soften towards the edges around a small
 * khatam star. The editorial alternative to a plain <hr>.
 *
 * The fading hairlines are CSS gradients: SVG objectBoundingBox gradients
 * cannot paint across a horizontal line's zero-height bounding box, and
 * per-instance gradient ids would collide when several dividers render.
 */
export function PatternDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex w-full max-w-md items-center gap-3 text-gold-500",
        className,
      )}
    >
      <span className="h-px flex-1 bg-[linear-gradient(to_right,transparent,currentColor)]" />
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        className="size-4 shrink-0"
      >
        <rect x="4" y="4" width="8" height="8" />
        <rect x="4" y="4" width="8" height="8" transform="rotate(45 8 8)" />
        <circle cx="8" cy="8" r="1" fill="currentColor" stroke="none" />
      </svg>
      <span className="h-px flex-1 bg-[linear-gradient(to_left,transparent,currentColor)]" />
    </div>
  );
}

/**
 * Corner ornament: two hairlines and a small star, for framing covers and
 * feature panels. Position with absolute utilities at a container corner.
 */
export function PatternCorner({
  className,
  flipX = false,
  flipY = false,
}: {
  className?: string;
  flipX?: boolean;
  flipY?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      className={cn("size-8", className)}
      style={{
        transform: `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`,
      }}
    >
      <path d="M31 1 H10 L1 10 V31" strokeLinecap="square" />
      <g transform="translate(6.5 6.5) rotate(45 4 4)">
        <rect x="1.75" y="1.75" width="4.5" height="4.5" />
      </g>
    </svg>
  );
}
