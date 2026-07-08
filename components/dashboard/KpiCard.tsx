// =========================================================================
// components/dashboard/KpiCard.tsx
// -------------------------------------------------------------------------
// Wrapped in React.memo because the dashboard is expected to poll live
// stats (see brief: "Live Statistics"). Without memoisation, every KPI
// card re-renders on every poll tick even when its own value is unchanged
// — wasteful when six cards each contain a chart-like sparkline.
// =========================================================================
"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { useCountUp } from "@/hooks/useCountUp";
import { Sparkline } from "@/components/ui/Sparkline";
import { formatINR } from "@/lib/utils";
import type { Kpi } from "@/types/dashboard";

interface KpiCardProps {
  kpi: Kpi;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  /** Index in the grid — used purely to compute the stagger delay. */
  index: number;
}

function KpiCardImpl({ kpi, icon: Icon, index }: KpiCardProps) {
  const count = useCountUp(kpi.value);
  const displayValue = kpi.prefix === "₹" ? formatINR(count) : count.toLocaleString("en-IN");

  return (
    <motion.div
      // Staggered entrance — each card enters ~40ms after the previous
      // one so the row reads as one deliberate motion, not six pop-ins.
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: "easeOut" }}
      whileHover={{ y: -3 }}
      className="group relative rounded-2xl p-5 cursor-default bg-card border border-white/[0.08] transition-shadow duration-250 hover:shadow-[0_8px_28px_-8px_var(--accent)]"
      style={{ ["--accent" as string]: `${kpi.accent}55` }}
    >
      <div className="flex items-start justify-between mb-4">
        <span className="text-[11px] font-semibold tracking-wider uppercase text-text-secondary">
          {kpi.label}
        </span>
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: `${kpi.accent}1A`, color: kpi.accent }}
        >
          <Icon size={16} strokeWidth={2} />
        </div>
      </div>

      <div className="flex items-end justify-between gap-2">
        <div>
          <div className="text-[28px] font-semibold leading-none tabular-nums text-text-primary font-display">
            {displayValue}
          </div>
          <div className="text-xs mt-2 text-text-secondary">{kpi.sub}</div>
        </div>
        <Sparkline data={kpi.spark} color={kpi.accent} />
      </div>

      {typeof kpi.progress === "number" && (
        <div className="mt-3 h-1 rounded-full overflow-hidden bg-white/[0.04]">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${kpi.progress * 100}%` }}
            transition={{ duration: 0.5, delay: 0.2 + index * 0.04, ease: "easeOut" }}
            className="h-full rounded-full"
            style={{ background: kpi.accent }}
          />
        </div>
      )}

      <div className="flex items-center gap-1 mt-3 text-xs font-medium">
        {kpi.trendUp === true && <TrendingUp size={13} className="text-success" />}
        {kpi.trendUp === false && <TrendingDown size={13} className="text-danger" />}
        <span
          className={
            kpi.trendUp === true ? "text-success" : kpi.trendUp === false ? "text-danger" : "text-text-secondary"
          }
        >
          {kpi.delta}
        </span>
      </div>
    </motion.div>
  );
}

export const KpiCard = memo(KpiCardImpl);
