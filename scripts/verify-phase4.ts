/**
 * Phase 4 verification — design system integrity.
 *
 * 1. Token drift: every colour in src/config/design-tokens.ts must exactly
 *    match its counterpart custom property in src/app/globals.css
 *    (@theme scales, :root light semantics, .dark dark semantics).
 * 2. WCAG 2.1 contrast: all critical token pairs in both modes must meet
 *    AA (4.5:1 body text, 3:1 UI/large text).
 *
 * Run: npx tsx scripts/verify-phase4.ts
 */

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  brandScale,
  goldScale,
  semanticDark,
  semanticLight,
} from "../src/config/design-tokens";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const css = readFileSync(join(root, "src/app/globals.css"), "utf8");

let failures = 0;
function check(label: string, ok: boolean, detail?: string) {
  if (ok) {
    console.log(`PASS  ${label}${detail ? ` — ${detail}` : ""}`);
  } else {
    failures += 1;
    console.error(`FAIL  ${label}${detail ? ` — ${detail}` : ""}`);
  }
}

/* ------------------------------------------------------------------ */
/* CSS parsing helpers                                                 */
/* ------------------------------------------------------------------ */

function extractBlock(source: string, selector: string): string {
  const marker = source.indexOf(selector);
  if (marker === -1) throw new Error(`Selector not found: ${selector}`);
  const start = source.indexOf("{", marker);
  let depth = 0;
  for (let i = start; i < source.length; i++) {
    if (source[i] === "{") depth++;
    if (source[i] === "}") {
      depth--;
      if (depth === 0) return source.slice(start + 1, i);
    }
  }
  throw new Error(`Unterminated block: ${selector}`);
}

function extractVars(block: string): Map<string, string> {
  const map = new Map<string, string>();
  for (const match of block.matchAll(/--([a-z0-9-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) {
    map.set(match[1], match[2].toLowerCase());
  }
  return map;
}

/** The @theme block contains the brand/gold scales. */
const themeBlock = extractBlock(css, "@theme {");
const themeVars = extractVars(themeBlock);
const rootVars = extractVars(extractBlock(css, ":root {"));
const darkVars = extractVars(extractBlock(css, ".dark {"));

/* ------------------------------------------------------------------ */
/* 1. Token drift — module vs globals.css                              */
/* ------------------------------------------------------------------ */

for (const step of brandScale) {
  const cssValue = themeVars.get(`color-brand-${step.step}`);
  check(
    `brand-${step.step} matches globals.css`,
    cssValue === step.hex.toLowerCase(),
    `${step.hex} vs ${cssValue ?? "missing"}`,
  );
}
for (const step of goldScale) {
  const cssValue = themeVars.get(`color-gold-${step.step}`);
  check(
    `gold-${step.step} matches globals.css`,
    cssValue === step.hex.toLowerCase(),
    `${step.hex} vs ${cssValue ?? "missing"}`,
  );
}

function checkSemantic(
  label: string,
  tokens: readonly { token: string; hex: string }[],
  vars: Map<string, string>,
) {
  for (const token of tokens) {
    const cssValue = vars.get(token.token);
    check(
      `${label} ${token.token} matches globals.css`,
      cssValue === token.hex.toLowerCase(),
      `${token.hex} vs ${cssValue ?? "missing"}`,
    );
  }
}
checkSemantic("light", semanticLight, rootVars);
checkSemantic("dark", semanticDark, darkVars);

/* ------------------------------------------------------------------ */
/* 2. WCAG 2.1 contrast                                                */
/* ------------------------------------------------------------------ */

function luminance(hex: string): number {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const linear = channels.map((v) =>
    v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4),
  );
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrast(a: string, b: string): number {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

/** Body-text pairs must reach 4.5:1. */
const bodyPairs: Array<[string, string]> = [
  ["foreground", "background"],
  ["foreground", "card"],
  ["primary-foreground", "primary"],
  ["secondary-foreground", "secondary"],
  ["muted-foreground", "background"],
  ["muted-foreground", "card"],
  ["accent-foreground", "accent"],
];

/** UI/large-text pairs must reach 3:1. Note: the `border` token is a
 * decorative hairline (cards, dividers) and is WCAG-exempt; the `input`
 * token is a form-control boundary and IS enforced (1.4.11). */
const uiPairs: Array<[string, string]> = [
  ["primary", "background"],
  ["ring", "background"],
  ["input", "card"],
];

function checkContrastSet(mode: string, vars: Map<string, string>) {
  for (const [fg, bg] of bodyPairs) {
    const ratio = contrast(vars.get(fg)!, vars.get(bg)!);
    check(
      `${mode}: ${fg} on ${bg} ≥ 4.5`,
      ratio >= 4.5,
      `${ratio.toFixed(2)}:1`,
    );
  }
  for (const [fg, bg] of uiPairs) {
    const ratio = contrast(vars.get(fg)!, vars.get(bg)!);
    check(
      `${mode}: ${fg} on ${bg} ≥ 3.0 (UI)`,
      ratio >= 3,
      `${ratio.toFixed(2)}:1`,
    );
  }
}

checkContrastSet("light", rootVars);
checkContrastSet("dark", darkVars);

/* Gold is decorative only — document that it fails body-text contrast. */
const goldOnIvory = contrast(themeVars.get("color-gold-500")!, rootVars.get("background")!);
check(
  "gold-500 on background is decorative-only (< 4.5, as documented)",
  goldOnIvory < 4.5,
  `${goldOnIvory.toFixed(2)}:1 — confirms the “never body text” rule`,
);

/* Primary buttons: primary-foreground on primary (already in bodyPairs) and
   hover state brand-800 must also pass in light mode. */
const hoverRatio = contrast(rootVars.get("primary-foreground")!, themeVars.get("color-brand-800")!);
check("light: primary-foreground on brand-800 hover ≥ 4.5", hoverRatio >= 4.5, `${hoverRatio.toFixed(2)}:1`);

/* Fixed "printed" surfaces (theme-independent): book covers, hero panels. */
const fixedPairs: Array<[string, string, string]> = [
  ["brand-50 on brand-900", "color-brand-50", "color-brand-900"],
  ["gold-200 on brand-900", "color-gold-200", "color-brand-900"],
  ["gold-300 on brand-900", "color-gold-300", "color-brand-900"],
];
for (const [label, fgKey, bgKey] of fixedPairs) {
  const ratio = contrast(themeVars.get(fgKey)!, themeVars.get(bgKey)!);
  check(`fixed surface: ${label} ≥ 4.5`, ratio >= 4.5, `${ratio.toFixed(2)}:1`);
}

/* ------------------------------------------------------------------ */

if (failures > 0) {
  console.error(`\n${failures} check(s) failed.`);
  process.exit(1);
}
console.log("\nAll Phase 4 design-token checks passed.");
