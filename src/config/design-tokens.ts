/**
 * Design token reference data — The Muslim Generation.
 *
 * These values mirror the CSS custom properties in src/app/globals.css
 * (@theme brand/gold scales, :root light semantics, .dark dark semantics).
 * scripts/verify-phase4.ts compares this module against globals.css on every
 * run, so the two can never silently drift apart.
 *
 * The design-system showcase page renders its swatches from this module.
 */

export interface ScaleStep {
  step: string;
  hex: string;
}

export interface SemanticToken {
  token: string;
  hex: string;
}

/** Deep emerald — the primary brand scale. */
export const brandScale: readonly ScaleStep[] = [
  { step: "50", hex: "#f3f7f4" },
  { step: "100", hex: "#e4ede7" },
  { step: "200", hex: "#c9dbd1" },
  { step: "300", hex: "#a1c1b1" },
  { step: "400", hex: "#75a18c" },
  { step: "500", hex: "#538471" },
  { step: "600", hex: "#3f6b59" },
  { step: "700", hex: "#335748" },
  { step: "800", hex: "#2b483c" },
  { step: "900", hex: "#1f3a30" },
  { step: "950", hex: "#12241d" },
];

/** Muted brass gold — decorative accent, never body text. */
export const goldScale: readonly ScaleStep[] = [
  { step: "100", hex: "#f7efdd" },
  { step: "200", hex: "#ecdcae" },
  { step: "300", hex: "#ddc488" },
  { step: "400", hex: "#caa757" },
  { step: "500", hex: "#b08a3e" },
  { step: "600", hex: "#94702f" },
  { step: "700", hex: "#6f5724" },
  { step: "800", hex: "#57441f" },
];

/** Semantic tokens — light mode (warm ivory paper). */
export const semanticLight: readonly SemanticToken[] = [
  { token: "background", hex: "#faf8f2" },
  { token: "foreground", hex: "#1d2a23" },
  { token: "primary", hex: "#205c46" },
  { token: "primary-foreground", hex: "#f7f5ef" },
  { token: "card", hex: "#ffffff" },
  { token: "secondary", hex: "#e9efe7" },
  { token: "secondary-foreground", hex: "#2a3b31" },
  { token: "muted", hex: "#f0ede3" },
  { token: "muted-foreground", hex: "#55614f" },
  { token: "accent", hex: "#f5edd9" },
  { token: "accent-foreground", hex: "#5c4718" },
  { token: "border", hex: "#e5e0d2" },
];

/** Semantic tokens — dark mode (deep green ink). */
export const semanticDark: readonly SemanticToken[] = [
  { token: "background", hex: "#0d1712" },
  { token: "foreground", hex: "#e9ede8" },
  { token: "primary", hex: "#57977a" },
  { token: "primary-foreground", hex: "#08120d" },
  { token: "card", hex: "#131f19" },
  { token: "secondary", hex: "#1b2b23" },
  { token: "secondary-foreground", hex: "#c6d4cb" },
  { token: "muted", hex: "#182521" },
  { token: "muted-foreground", hex: "#a2b2a7" },
  { token: "accent", hex: "#2b2312" },
  { token: "accent-foreground", hex: "#e2cd96" },
  { token: "border", hex: "#24352c" },
];
