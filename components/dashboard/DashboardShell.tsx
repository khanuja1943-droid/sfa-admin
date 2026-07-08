// =========================================================================
// components/dashboard/DashboardShell.tsx
// -------------------------------------------------------------------------
// The one component that composes layout (Sidebar, Topbar) with dashboard
// widgets (KpiGrid, charts, table). Kept as a client component because it
// owns the sidebar's collapsed/expanded state — everything it renders
// below can still be server-rendered individually once real data fetching
// is added; only the interactive shell itself needs "use client".
// =========================================================================
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { KpiGrid } from "./KpiGrid";
import { WeeklyVisitChart } from "./WeeklyVisitChart";
import { ExpenseDonutChart } from "./ExpenseDonutChart";
import { RegionPerformanceChart } from "./RegionPerformanceChart";
import { RecentVisitsTable } from "./RecentVisitsTable";

export function DashboardShell() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex w-full min-h-screen bg-bg">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />

      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar />

        {/* Page fade-in. Route transitions between real pages later reuse
            this same wrapper pattern for a consistent "page enters" feel. */}
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35 }}
          className="p-6 flex flex-col gap-5"
        >
          <KpiGrid />

          <div className="grid gap-5" style={{ gridTemplateColumns: "2fr 1fr" }}>
            <WeeklyVisitChart />
            <ExpenseDonutChart />
          </div>

          <div className="grid gap-5" style={{ gridTemplateColumns: "1fr 1.4fr" }}>
            <RegionPerformanceChart />
            <RecentVisitsTable />
          </div>
        </motion.main>
      </div>
    </div>
  );
}
