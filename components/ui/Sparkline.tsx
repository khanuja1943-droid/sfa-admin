// =========================================================================
// components/ui/Sparkline.tsx
// -------------------------------------------------------------------------
// A tiny inline trend line for KPI cards. We hand-roll this as a plain
// SVG polyline instead of spinning up a full Recharts <ResponsiveContainer>
// per card: six KPI cards each showing ~7 points don't need a charting
// library's axis/tooltip/legend machinery, and mounting six extra Recharts
// instances is measurably more render work than one small SVG each.
// =========================================================================
"use client";

interface SparklineProps {
  data: number[];
  color: string;
  width?: number;
  height?: number;
}

export function Sparkline({ data, color, width = 64, height = 24 }: SparklineProps) {
  const max = Math.max(...data);
  const min = Math.min(...data);

  const points = data
    .map((d, i) => {
      const x = (i / (data.length - 1)) * width;
      // Guard against a flat line (max === min) dividing by zero.
      const y = height - ((d - min) / (max - min || 1)) * height;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg width={width} height={height} className="overflow-visible" aria-hidden="true">
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
