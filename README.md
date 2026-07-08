# SFA Admin Dashboard — Production Build

Real Next.js 14 (App Router) + TypeScript project. Every function lives in
its own file, grouped by responsibility.

## Running it

```bash
cd sfa-dashboard
npm install
npm run dev
```

Then open **http://localhost:3000** in your browser. This only runs on
your machine (or a server) — it cannot run inside a chat preview, because
it needs a Node.js process for the dev server and build step.

## Folder structure

```
sfa-dashboard/
├── app/                        # Next.js App Router — routing only
│   ├── layout.tsx               # Root layout, loads fonts once for the whole app
│   ├── page.tsx                 # Dashboard route — just renders <DashboardShell />
│   └── globals.css              # Tailwind layers + custom scrollbar + focus ring
│
├── components/
│   ├── dashboard/                # Everything specific to the dashboard screen
│   │   ├── DashboardShell.tsx     # Composes Sidebar + Topbar + all widgets
│   │   ├── KpiGrid.tsx            # Maps kpi data -> KpiCard components
│   │   ├── KpiCard.tsx            # One stat card (count-up, sparkline, progress)
│   │   ├── WeeklyVisitChart.tsx   # Area chart: planned vs completed visits
│   │   ├── ExpenseDonutChart.tsx  # Donut chart + legend
│   │   ├── RegionPerformanceChart.tsx  # Bar chart: target vs achieved
│   │   └── RecentVisitsTable.tsx  # Table of recent visit rows
│   │
│   ├── layout/                   # Chrome that wraps every page, not dashboard-specific
│   │   ├── Sidebar.tsx            # Collapsible nav, renders from constants/navigation.ts
│   │   ├── NavItem.tsx            # One sidebar link (active rail, badge)
│   │   └── Topbar.tsx             # Search, quick create, notifications, profile
│   │
│   └── ui/                       # Small reusable primitives, no domain knowledge
│       ├── ChartCard.tsx          # Shared card shell every chart panel uses
│       ├── StatusBadge.tsx        # Colored status pill (Approved/Pending/Correction)
│       ├── Sparkline.tsx          # Tiny inline SVG trend line
│       └── IconButton.tsx         # Icon-only button with consistent hover/focus
│
├── hooks/
│   └── useCountUp.ts             # Animates a number from 0 -> target (used by KpiCard)
│
├── lib/
│   ├── theme.ts                  # Raw hex tokens — the ONE place colors are defined
│   └── utils.ts                  # cn() classname merger + formatINR()
│
├── types/
│   └── dashboard.ts               # All shared TypeScript interfaces (Kpi, Visit, etc.)
│
└── constants/
    ├── mock-data.ts                # Placeholder data, typed against types/dashboard.ts
    └── navigation.ts                # Sidebar nav structure as data, not JSX
```

## Why it's split this way

- **`types/` first.** Every other folder imports its shapes from here, so
  the data contract is defined once and everything else follows it.
- **`constants/` holds data, not markup.** The sidebar and KPI row are
  both "render this array" components — adding a new nav item or KPI is
  a one-line data change, never a JSX change.
- **`ui/` has zero domain knowledge.** `ChartCard`, `Sparkline`,
  `StatusBadge` don't know what a "visit" or "expense" is — they just take
  props. That's what makes them reusable in Journey Planner, Reports, etc.
  later without copy-pasting.
- **`dashboard/` is the only folder that knows about visits, expenses,
  and regions.** When the next module (Employees, Journey Planner) is
  built, it gets its own sibling folder (`components/employees/`, etc.)
  and reuses everything in `ui/` and `layout/` unchanged.

## What's mocked vs real

- `constants/mock-data.ts` is hardcoded — swap it for a real data-fetching
  hook (e.g. `hooks/useDashboardData.ts` calling your API) and every
  component keeps working unchanged, since they only care about the
  shapes in `types/dashboard.ts`.
- Not yet built: command palette, notification drawer, table
  sort/filter/pagination (would use `@tanstack/react-table`, already in
  `package.json`), skeleton loading states, empty states, dark/light mode
  toggle wiring, and the Zod + React Hook Form layer for any create/edit
  forms. Say the word and I'll build the next module the same way.
