// =========================================================================
// constants/mock-data.ts
// -------------------------------------------------------------------------
// Placeholder data standing in for the real dashboard API. Isolated in its
// own file (rather than inline in components) for one reason: when the
// real API hook (`useDashboardData`, not built yet) is wired up, this
// entire file gets deleted and nothing else needs to change, because
// every component already imports data by these same variable names/types.
// =========================================================================
import type { ComponentType } from "react";
import { Users, Radar, Eye, Wallet, Package } from "lucide-react";
import { theme } from "@/lib/theme";
import type {
  Kpi,
  WeeklyVisitPoint,
  ExpenseSlice,
  RegionPerformance,
  Visit,
} from "@/types/dashboard";

export const kpis: Kpi[] = [
  { id: "total-reps", label: "Total Reps", value: 48, sub: "Registered field force", delta: "+2 vs yesterday", trendUp: true, accent: theme.primary, spark: [4, 6, 5, 8, 7, 9, 10] },
  { id: "active-today", label: "Active Today", value: 36, sub: "Checked in", delta: "+4 vs yesterday", trendUp: true, accent: theme.success, spark: [3, 4, 4, 5, 6, 6, 7] },
  { id: "visits-today", label: "Visits Today", value: 184, sub: "of 240 planned", delta: "-8 vs yesterday", trendUp: false, accent: theme.purple, spark: [9, 8, 7, 8, 6, 5, 6], progress: 184 / 240 },
  { id: "pending-review", label: "Pending Review", value: 12, sub: "Visits + expenses", delta: "6 claims awaiting", trendUp: null, accent: theme.warning, spark: [5, 6, 4, 7, 5, 6, 5] },
  { id: "expense-queue", label: "Expense Queue", value: 28450, prefix: "₹", sub: "6 claims awaiting", delta: "+₹3,200 vs yesterday", trendUp: false, accent: theme.danger, spark: [6, 7, 8, 7, 9, 10, 9] },
  { id: "samples-given", label: "Samples Given", value: 312, sub: "This week", delta: "+44 vs yesterday", trendUp: true, accent: theme.cyan, spark: [4, 5, 6, 7, 8, 9, 11] },
];

/** Icon lookup kept separate from the `kpis` array above because icon
 *  components aren't serializable — if `kpis` ever comes from a JSON API
 *  response, only this map stays client-side/hardcoded. */
export const kpiIcons: Record<string, ComponentType<{ size?: number; strokeWidth?: number }>> = {
  "total-reps": Users,
  "active-today": Radar,
  "visits-today": Eye,
  "pending-review": Wallet,
  "expense-queue": Wallet,
  "samples-given": Package,
};

export const weeklyVisits: WeeklyVisitPoint[] = [
  { day: "Mon", planned: 160, completed: 148 },
  { day: "Tue", planned: 170, completed: 165 },
  { day: "Wed", planned: 165, completed: 158 },
  { day: "Thu", planned: 175, completed: 170 },
  { day: "Fri", planned: 180, completed: 176 },
  { day: "Sat", planned: 120, completed: 96 },
];

export const expenseSplit: ExpenseSlice[] = [
  { name: "Travel", value: 38, color: theme.primary },
  { name: "Fuel", value: 22, color: theme.cyan },
  { name: "Hotel", value: 18, color: theme.purple },
  { name: "Food", value: 14, color: theme.success },
  { name: "Other", value: 8, color: theme.warning },
];

export const regionPerformance: RegionPerformance[] = [
  { region: "North", target: 300, achieved: 320 },
  { region: "South", target: 300, achieved: 275 },
  { region: "East", target: 320, achieved: 355 },
  { region: "West", target: 300, achieved: 210 },
  { region: "Central", target: 280, achieved: 300 },
];

export const recentVisits: Visit[] = [
  { id: "V-2841", rep: "Arjun", school: "St. Mary's School", time: "10:42 AM", status: "Approved" },
  { id: "V-2840", rep: "Vikram", school: "Modern School", time: "10:15 AM", status: "Pending" },
  { id: "V-2839", rep: "Rahul", school: "DPS Preet Vihar", time: "09:58 AM", status: "Approved" },
  { id: "V-2838", rep: "Priya", school: "Bal Bharati School", time: "09:32 AM", status: "Correction" },
  { id: "V-2837", rep: "Meena", school: "Ryan International", time: "09:10 AM", status: "Approved" },
  { id: "V-2836", rep: "Deepak", school: "Heritage School", time: "08:55 AM", status: "Pending" },
];
