// =========================================================================
// components/layout/Sidebar.tsx
// -------------------------------------------------------------------------
// Renders from `navSections` (constants/navigation.ts) rather than
// hardcoded JSX, so adding a module later is a data change, not a markup
// change. Collapse state is animated with Framer Motion's `animate`
// width transition instead of a CSS class toggle, which lets the label
// text fade out (via AnimatePresence) in sync with the width shrinking.
// =========================================================================
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart3, LayoutGrid, Menu } from "lucide-react";
import { navSections } from "@/constants/navigation";
import { NavItem } from "./NavItem";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  // Local UI state only (which item is highlighted) — real route
  // highlighting would come from Next.js's `usePathname()` once this is
  // wired into actual pages instead of a single demo screen.
  const [active, setActive] = useState("Dashboard");

  return (
    <motion.aside
      animate={{ width: collapsed ? 76 : 248 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="h-screen sticky top-0 flex flex-col shrink-0 overflow-hidden bg-surface border-r border-white/[0.08]"
    >
      {/* Brand */}
      <div className="flex items-center gap-3 px-4 h-16 shrink-0 border-b border-white/[0.08]">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-gradient-to-br from-primary to-cyan">
          <BarChart3 size={16} color="#fff" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="min-w-0"
            >
              <div className="text-sm font-semibold truncate text-text-primary">SFA Portal</div>
              <div className="text-[10px] tracking-wide truncate text-text-secondary">PUBLISHING CO.</div>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={onToggle}
          aria-label="Toggle sidebar"
          className="ml-auto p-1.5 rounded-md shrink-0 text-text-secondary hover:bg-white/[0.04] transition-colors duration-150"
        >
          <Menu size={16} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 sfa-scroll">
        <NavItem
          icon={LayoutGrid}
          label="Dashboard"
          active={active === "Dashboard"}
          collapsed={collapsed}
          onClick={() => setActive("Dashboard")}
        />

        {navSections.map((section) => (
          <div key={section.label} className="mt-4">
            {!collapsed && (
              <div className="px-3 mb-1 text-[10px] font-semibold tracking-wider uppercase text-text-secondary">
                {section.label}
              </div>
            )}
            {section.items.map((item) => (
              <NavItem
                key={item.label}
                {...item}
                active={active === item.label}
                collapsed={collapsed}
                onClick={() => setActive(item.label)}
              />
            ))}
          </div>
        ))}
      </nav>

      {/* User profile + role */}
      <div className="p-3 shrink-0 border-t border-white/[0.08]">
        <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg bg-white/[0.04]">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 bg-primary text-white">
            AM
          </div>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <div className="text-xs font-medium truncate text-text-primary">Ayush Pathak</div>
              <div className="text-[10px] truncate text-text-secondary">urnot@admin.com</div>
            </div>
          )}
        </div>
      </div>
    </motion.aside>
  );
}
