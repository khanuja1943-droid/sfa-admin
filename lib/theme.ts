// =========================================================================
// lib/theme.ts
// -------------------------------------------------------------------------
// Raw hex values for the few places a Tailwind class isn't enough — e.g.
// inline SVG `stroke`/`fill` attributes in the charts, which don't accept
// Tailwind classes at all. Tailwind's `tailwind.config.ts` re-exports the
// SAME numbers as named colors for JSX className usage, so there is
// exactly one place a designer would ever change a hex value: this file.
// =========================================================================

export const theme = {
  bg: "#0F172A",
  surface: "#111827",
  card: "#1E293B",
  primary: "#2563EB",
  success: "#22C55E",
  warning: "#F59E0B",
  danger: "#EF4444",
  purple: "#8B5CF6",
  cyan: "#06B6D4",
  textPrimary: "#F8FAFC",
  textSecondary: "#94A3B8",
  border: "rgba(255,255,255,0.08)",
  hover: "rgba(255,255,255,0.04)",
} as const;

/** Motion durations capped at 500ms per the brief. Import these instead of
 *  hardcoding a number so every animation in the app stays inside the
 *  approved scale — a code reviewer can grep for `durations.` and see
 *  every place motion timing is set. */
export const durations = {
  fast: 0.15,
  base: 0.25,
  slow: 0.35,
} as const;
