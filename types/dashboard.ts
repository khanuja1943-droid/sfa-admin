// =========================================================================
// types/dashboard.ts
// -------------------------------------------------------------------------
// All dashboard domain types live in one file so components, hooks, and
// (later) API fetch functions all import from the same source of truth.
// If the API response shape changes, this is the one file to update —
// TypeScript then points at every place that breaks as a result.
// =========================================================================

/** A single KPI stat card shown at the top of the dashboard. */
export interface Kpi {
  /** Stable key used for React `key` props and future API matching. */
  id: string;
  label: string;
  value: number;
  /** Optional currency/unit prefix, e.g. "₹". Rendered before the number. */
  prefix?: string;
  sub: string;
  delta: string;
  /** true = trending up, false = trending down, null = neutral/no trend. */
  trendUp: boolean | null;
  /** Hex color used for the icon chip, sparkline and hover glow. */
  accent: string;
  /** Last 7 data points feeding the inline sparkline. */
  spark: number[];
  /** 0–1 fraction, only present for cards that show a progress bar. */
  progress?: number;
}

/** One day of planned-vs-completed visits for the weekly area chart. */
export interface WeeklyVisitPoint {
  day: string;
  planned: number;
  completed: number;
}

/** One slice of the expense distribution donut chart. */
export interface ExpenseSlice {
  name: string;
  value: number;
  color: string;
}

/** One region's target vs achieved visits for the bar chart. */
export interface RegionPerformance {
  region: string;
  target: number;
  achieved: number;
}

/** Row shown in the Recent Visits table. */
export type VisitStatus = "Approved" | "Pending" | "Correction";

export interface Visit {
  id: string;
  rep: string;
  school: string;
  time: string;
  status: VisitStatus;
}

/** A single item in the sidebar navigation. */
export interface NavLeaf {
  label: string;
  /** lucide-react icon component, typed loosely to avoid importing every
   *  icon's exact prop signature here. */
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  badge?: number;
}

/** A titled group of nav items, e.g. "Operations", "Finance". */
export interface NavSection {
  label: string;
  items: NavLeaf[];
}
