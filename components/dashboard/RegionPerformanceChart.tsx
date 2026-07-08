// =========================================================================
// components/dashboard/RegionPerformanceChart.tsx
// -------------------------------------------------------------------------
// Grouped bar chart: target (muted) vs achieved (primary) per region. The
// "target" bar uses a near-invisible fill rather than an outline so it
// reads as a backdrop/reference rather than competing with "achieved".
// =========================================================================
"use client";

import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { ChartCard } from "@/components/ui/ChartCard";
import { theme } from "@/lib/theme";
import { regionPerformance } from "@/constants/mock-data";

export function RegionPerformanceChart() {
  return (
    <ChartCard title="Region Performance" subtitle="Visits achieved vs target — MTD" delay={0.25}>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={regionPerformance} margin={{ left: -20 }}>
          <CartesianGrid stroke={theme.border} vertical={false} />
          <XAxis dataKey="region" stroke={theme.textSecondary} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis stroke={theme.textSecondary} tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ background: theme.surface, border: `1px solid ${theme.border}`, borderRadius: 8, fontSize: 12 }}
            cursor={{ fill: theme.hover }}
          />
          <Bar dataKey="target" fill={theme.hover} radius={[4, 4, 0, 0]} />
          <Bar dataKey="achieved" fill={theme.primary} radius={[4, 4, 0, 0]} animationDuration={600} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
