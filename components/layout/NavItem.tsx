// =========================================================================
// components/layout/NavItem.tsx
// -------------------------------------------------------------------------
// A single sidebar link. Split out from Sidebar.tsx because Sidebar loops
// over ~10 of these — keeping the per-item hover/active/badge logic in
// its own component keeps that loop in Sidebar readable as pure layout.
// =========================================================================
"use client";

import { motion } from "framer-motion";
import type { NavLeaf } from "@/types/dashboard";
import { cn } from "@/lib/utils";

interface NavItemProps extends NavLeaf {
  active: boolean;
  collapsed: boolean;
  onClick: () => void;
}

export function NavItem({ icon: Icon, label, badge, active, collapsed, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-2 rounded-lg mb-0.5 relative",
        "transition-colors duration-150",
        active ? "bg-primary/[0.12] text-text-primary" : "text-text-secondary hover:bg-white/[0.04]"
      )}
    >
      {/* Shared layoutId — Framer Motion animates this rail smoothly
          between nav items instead of it snapping to the new position. */}
      {active && (
        <motion.span
          layoutId="active-rail"
          className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-primary"
          transition={{ duration: 0.25 }}
        />
      )}
      <Icon size={17} strokeWidth={2} className="shrink-0" />
      {!collapsed && <span className="text-sm font-medium truncate">{label}</span>}
      {!collapsed && badge && (
        <span className="ml-auto text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-warning text-bg shrink-0">
          {badge}
        </span>
      )}
    </button>
  );
}
