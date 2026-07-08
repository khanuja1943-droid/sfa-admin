// =========================================================================
// components/ui/ChartCard.tsx
// -------------------------------------------------------------------------
// Shared card shell for every chart panel (weekly visits, expense donut,
// region performance). Without this wrapper, each chart component would
// reimplement its own padding/border/title layout with slightly different
// spacing — a classic source of "why does this card look 2px off" bugs.
// =========================================================================
"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface ChartCardProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  /** Stagger delay in seconds, passed down from the parent grid so cards
   *  enter in a deliberate left-to-right / top-to-bottom sequence. */
  delay?: number;
}

export function ChartCard({ title, subtitle, action, children, delay = 0 }: ChartCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: "easeOut" }}
      className="rounded-2xl p-5 bg-card border border-white/[0.08]"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="text-sm font-semibold text-text-primary">{title}</div>
          {subtitle && <div className="text-xs mt-0.5 text-text-secondary">{subtitle}</div>}
        </div>
        {action}
      </div>
      {children}
    </motion.div>
  );
}
