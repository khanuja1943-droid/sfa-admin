// =========================================================================
// components/dashboard/ExpenseDonutChart.tsx
// -------------------------------------------------------------------------
// Donut + legend as one component because they share the same data array
// and must always stay in sync — a legend row and its wedge should never
// be maintained as two separate lists that could drift apart.
// =========================================================================
"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { ChartCard } from "@/components/ui/ChartCard";
import { expenseSplit } from "@/constants/mock-data";

export function ExpenseDonutChart() {
  return (
    <ChartCard title="Expense Distribution" subtitle="July 2025 — ₹1,18,400 total" delay={0.2}>
      <div className="flex items-center gap-4">
        <ResponsiveContainer width={140} height={140}>
          <PieChart>
            <Pie
              data={expenseSplit}
              dataKey="value"
              innerRadius={45}
              outerRadius={65}
              paddingAngle={3}
              animationDuration={600}
            >
              {expenseSplit.map((slice) => (
                <Cell key={slice.name} fill={slice.color} stroke="none" />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        <div className="flex-1 min-w-0 flex flex-col gap-2">
          {expenseSplit.map((slice) => (
            <div key={slice.name} className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 min-w-0 text-text-primary">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ background: slice.color }} />
                {slice.name}
              </span>
              <span className="text-text-secondary">{slice.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </ChartCard>
  );
}
