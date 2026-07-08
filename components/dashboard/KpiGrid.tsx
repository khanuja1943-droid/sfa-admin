// =========================================================================
// components/dashboard/KpiGrid.tsx
// -------------------------------------------------------------------------
// Thin composition layer: maps `kpis` data to `KpiCard` components. Split
// from KpiCard.tsx itself so the responsive grid layout (how many columns,
// gap size) can change independently of a single card's internal design.
// =========================================================================
import { kpis, kpiIcons } from "@/constants/mock-data";
import { KpiCard } from "./KpiCard";

export function KpiGrid() {
  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
      {kpis.map((kpi, index) => (
        <KpiCard key={kpi.id} kpi={kpi} icon={kpiIcons[kpi.id]} index={index} />
      ))}
    </div>
  );
}
