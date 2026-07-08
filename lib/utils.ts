// =========================================================================
// lib/utils.ts
// -------------------------------------------------------------------------
// `cn` merges Tailwind classes and resolves conflicts (e.g. if a component
// gets both a default `p-4` and a caller-supplied `p-6`, tailwind-merge
// keeps only `p-6`). Without this, conditionally-applied classes silently
// fight each other and the last one in the string wins by accident rather
// than by design. This is the same pattern shadcn/ui components expect.
// =========================================================================
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formats a number as Indian-grouped currency, e.g. 28450 -> "₹28,450". */
export function formatINR(value: number): string {
  return `₹${value.toLocaleString("en-IN")}`;
}
