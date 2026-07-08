// =========================================================================
// components/ui/StatusBadge.tsx
// -------------------------------------------------------------------------
// Centralises the color mapping for status pills. Without this, every
// table that shows a status (Visits, Expenses, Approvals) would redefine
// its own "Approved = green" mapping, and they'd inevitably drift out of
// sync (e.g. one table using a different green than another).
// =========================================================================
import { theme } from "@/lib/theme";
import type { VisitStatus } from "@/types/dashboard";

const STATUS_STYLE: Record<VisitStatus, { bg: string; color: string; label: string }> = {
  Approved: { bg: `${theme.success}1F`, color: theme.success, label: "Approved" },
  Pending: { bg: `${theme.warning}1F`, color: theme.warning, label: "Pending" },
  Correction: { bg: `${theme.danger}1F`, color: theme.danger, label: "Correction Req." },
};

export function StatusBadge({ status }: { status: VisitStatus }) {
  const style = STATUS_STYLE[status];
  return (
    <span
      className="text-[11px] font-semibold px-2 py-1 rounded-full"
      style={{ background: style.bg, color: style.color }}
    >
      {style.label}
    </span>
  );
}
