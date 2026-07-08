// =========================================================================
// constants/navigation.ts
// -------------------------------------------------------------------------
// The sidebar renders from this array instead of hardcoded JSX per link.
// Adding "Booksellers" or a new module later is a one-line data change in
// this file, not a markup change inside the Sidebar component — keeps the
// component itself generic and reusable across role-based nav variants.
// =========================================================================
import { Users, School, BookOpen, Route, Radar, Eye, Wallet, Package, BarChart3 } from "lucide-react";
import type { NavSection } from "@/types/dashboard";

export const navSections: NavSection[] = [
  {
    label: "Operations",
    items: [
      { label: "Live Monitoring", icon: Radar, badge: 8 },
      { label: "Visit Management", icon: Eye, badge: 3 },
      { label: "Journey Planner", icon: Route },
    ],
  },
  {
    label: "Master Data",
    items: [
      { label: "Employees", icon: Users },
      { label: "School Master", icon: School },
      { label: "Booksellers", icon: BookOpen },
    ],
  },
  {
    label: "Finance",
    items: [
      { label: "Expense Approval", icon: Wallet, badge: 4 },
      { label: "Sample Tracking", icon: Package },
    ],
  },
  {
    label: "Analytics",
    items: [{ label: "Reports", icon: BarChart3 }],
  },
];
