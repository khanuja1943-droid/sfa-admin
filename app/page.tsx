// =========================================================================
// app/page.tsx
// -------------------------------------------------------------------------
// Kept intentionally thin. The page's only job is routing — all real
// layout and logic live in DashboardShell so the same shell could later
// be reused under a different route (e.g. app/dashboard/page.tsx) without
// duplicating anything.
// =========================================================================
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export default function DashboardPage() {
  return <DashboardShell />;
}
