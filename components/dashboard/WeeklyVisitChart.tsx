// =========================================================================
// components/dashboard/WeeklyVisitChart.tsx
// -------------------------------------------------------------------------
// Own file (rather than inlined in the page) because it owns non-trivial
// Recharts config (gradient def, dual-series area). Isolating it means a
// change to how this one chart renders can't accidentally affect the
// donut or bar chart siblings.
// =========================================================================
"use client";

import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { ChartCard } from "@/components/ui/ChartCard";
import { theme } from "@/lib/theme";
import { weeklyVisits } from "@/constants/mock-data";

export function WeeklyVisitChart() {
  return (
    <ChartCard
      title="Weekly Visit Completion"
      subtitle="Planned vs completed — current week"
      delay={0.15}
      action={
        <select
          className="text-xs rounded-md px-2 py-1 outline-none bg-white/[0.04] text-text-primary border border-white/[0.08]"
          aria-label="Chart date range"
        >
          <option>This Week</option>
        </select>
      }
    >
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={weeklyVisits} margin={{ left: -20 }}>
          <defs>
            {/* Fill fades to transparent so the area doesn't compete
                visually with the dashed "planned" reference line above it. */}
            <linearGradient id="visitFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={theme.primary} stopOpacity={0.35} />
              <stop offset="100%" stopColor={theme.primary} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={theme.border} vertical={false} />
          <XAxis dataKey="day" stroke={theme.textSecondary} tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis stroke={theme.textSecondary} tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ background: theme.surface, border: `1px solid ${theme.border}`, borderRadius: 8, fontSize: 12 }} />
          <Area type="monotone" dataKey="planned" stroke={theme.textSecondary} strokeDasharray="4 4" fill="none" strokeWidth={1.5} />
          <Area type="monotone" dataKey="completed" stroke={theme.primary} fill="url(#visitFill)" strokeWidth={2.5} animationDuration={600} />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
