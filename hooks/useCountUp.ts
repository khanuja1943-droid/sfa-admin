// =========================================================================
// hooks/useCountUp.ts
// -------------------------------------------------------------------------
// Extracted as its own hook (instead of inlined inside KpiCard) because
// six KPI cards all need identical count-up behaviour. Keeping it in one
// file means the easing curve, duration, and cleanup logic are tuned
// once and every card benefits — a bug fix here fixes all six at once.
// =========================================================================
"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Animates a number from 0 up to `target` using requestAnimationFrame.
 * We use rAF instead of setInterval because rAF automatically pauses
 * when the tab isn't visible, avoiding wasted work and battery drain on
 * a dashboard that might be left open in a background tab all day.
 */
export function useCountUp(target: number, durationMs = 900): number {
  const [value, setValue] = useState(0);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    let raf: number;
    // Reset the start time whenever the target changes, so live data
    // updates (e.g. a poll bumping "Active Today" from 36 to 37) replay
    // the animation instead of jumping instantly.
    startRef.current = null;

    const step = (ts: number) => {
      if (startRef.current === null) startRef.current = ts;
      const progress = Math.min((ts - startRef.current) / durationMs, 1);

      // Ease-out cubic: fast start, gentle settle. Reads as a premium
      // "counting up" feel rather than a robotic linear tick.
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));

      if (progress < 1) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs]);

  return value;
}
