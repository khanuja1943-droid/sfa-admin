// =========================================================================
// components/layout/Topbar.tsx
// -------------------------------------------------------------------------
// Sticky header above the page content. `backdrop-blur` + a translucent
// background lets page content peek through slightly as the user scrolls,
// which is what makes it read as "floating" rather than a flat solid bar.
// =========================================================================
"use client";

import { motion } from "framer-motion";
import { Search, Plus, Sun, Bell, ChevronDown } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";

export function Topbar() {
  // Hardcoded for the demo — in production this comes from a small
  // `useCurrentDate()` hook so it updates at midnight without a refresh.
  const today = "Friday, 04 July 2025";

  return (
    <div className="h-16 flex items-center gap-4 px-6 sticky top-0 z-10 bg-bg/90 backdrop-blur-md border-b border-white/[0.08]">
      <div className="min-w-0">
        <div className="text-[15px] font-semibold text-text-primary">Dashboard</div>
        <div className="text-[11px] text-text-secondary">{today}</div>
      </div>

      <div className="flex-1 max-w-md ml-4">
        <div className="flex items-center gap-2 px-3 h-9 rounded-lg bg-card border border-white/[0.08]">
          <Search size={14} className="text-text-secondary" />
          <input
            placeholder="Search or press ⌘K…"
            aria-label="Global search"
            className="bg-transparent outline-none text-sm flex-1 text-text-primary placeholder:text-text-secondary placeholder:text-[13px]"
          />
        </div>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <motion.button
          whileTap={{ scale: 0.94 }}
          whileHover={{ y: -1 }}
          className="hidden sm:flex items-center gap-1.5 h-9 px-3 rounded-lg text-sm font-medium bg-primary text-white"
        >
          <Plus size={15} /> Quick Create
        </motion.button>

        <IconButton label="Toggle theme">
          <Sun size={16} />
        </IconButton>

        <div className="relative">
          <IconButton label="Notifications">
            <Bell size={16} />
          </IconButton>
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center bg-danger text-white">
            7
          </span>
        </div>

        <button className="flex items-center gap-2 pl-2 pr-1 h-9 rounded-lg border border-white/[0.08]">
          <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-semibold bg-primary text-white">
            AM
          </div>
          <span className="text-xs font-medium hidden md:inline text-text-primary">Admin</span>
          <ChevronDown size={13} className="text-text-secondary" />
        </button>
      </div>
    </div>
  );
}
