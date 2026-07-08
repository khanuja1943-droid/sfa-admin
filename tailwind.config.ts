// =========================================================================
// tailwind.config.ts
// -------------------------------------------------------------------------
// The brief's color system is registered here as named Tailwind colors
// (e.g. `bg-surface`, `text-text-secondary`) instead of components reaching
// for raw hex strings everywhere. One benefit that matters as this app
// grows: if the brand palette ever changes, it changes in exactly one
// place and every component that used the token name picks it up.
// =========================================================================
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0F172A",
        surface: "#111827",
        card: "#1E293B",
        primary: "#2563EB",
        success: "#22C55E",
        warning: "#F59E0B",
        danger: "#EF4444",
        purple: "#8B5CF6",
        cyan: "#06B6D4",
        "text-primary": "#F8FAFC",
        "text-secondary": "#94A3B8",
      },
      borderColor: {
        DEFAULT: "rgba(255,255,255,0.08)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-manrope)", "sans-serif"],
      },
      // Motion durations capped per the brief — nothing in the app
      // should reach for a value outside this scale.
      transitionDuration: {
        150: "150ms",
        250: "250ms",
        350: "350ms",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1rem",
      },
    },
  },
  plugins: [],
};

export default config;
