// =========================================================================
// components/ui/IconButton.tsx
// -------------------------------------------------------------------------
// Small shared button for icon-only actions (theme toggle, notifications).
// Exists so hover/focus states and the 40x40 hit-area are consistent
// everywhere an icon button appears, and so a11y attributes (aria-label)
// are never forgotten on a control with no visible text.
// =========================================================================
"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  label: string;
}

export function IconButton({ children, label, className, ...props }: IconButtonProps) {
  return (
    <button
      aria-label={label}
      className={cn(
        "w-9 h-9 rounded-lg flex items-center justify-center text-text-secondary",
        "transition-colors duration-150 hover:bg-white/[0.04] hover:text-text-primary",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
