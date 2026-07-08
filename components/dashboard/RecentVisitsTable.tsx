// =========================================================================
// components/dashboard/RecentVisitsTable.tsx
// -------------------------------------------------------------------------
// Plain HTML <table> for now rather than @tanstack/react-table — with
// only 6 rows and no sort/filter/resize enabled yet, pulling in the full
// table library would be premature. When those features are needed
// (sorting, column resize, pagination per the brief), this component is
// the one to upgrade to TanStack Table — the surrounding layout won't
// need to change since ChartCard-style styling stays the same.
// =========================================================================
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { recentVisits } from "@/constants/mock-data";

const COLUMNS = ["ID", "Rep", "School", "Time", "Status"] as const;

export function RecentVisitsTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.3, ease: "easeOut" }}
      className="rounded-2xl overflow-hidden bg-card border border-white/[0.08]"
    >
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        <div className="text-sm font-semibold text-text-primary">Recent Visits</div>
        <button className="text-xs font-medium flex items-center gap-1 text-primary">
          View all <ArrowUpRight size={13} />
        </button>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="border-t border-b border-white/[0.08]">
            {COLUMNS.map((col) => (
              <th key={col} className="text-left font-medium px-5 py-2 text-[11px] tracking-wider uppercase text-text-secondary">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {recentVisits.map((visit) => (
            <tr key={visit.id} className="transition-colors duration-150 hover:bg-white/[0.04]">
              <td className="px-5 py-2.5 font-mono text-xs text-text-secondary">{visit.id}</td>
              <td className="px-5 py-2.5 font-medium text-text-primary">{visit.rep}</td>
              <td className="px-5 py-2.5 text-text-secondary">{visit.school}</td>
              <td className="px-5 py-2.5 text-text-secondary">{visit.time}</td>
              <td className="px-5 py-2.5">
                <StatusBadge status={visit.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
}
