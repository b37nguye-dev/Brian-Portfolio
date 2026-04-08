"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";

export type TabGliderMetrics = {
  width: number;
  x: number;
  ready: boolean;
};

/**
 * Positions a “glider” behind the active tab using getBoundingClientRect,
 * matching the bundle’s `bn` component (refs map + ResizeObserver on the bar).
 */
export function useTabGlider(activeTabId: string) {
  const barRef = useRef<HTMLDivElement | null>(null);
  const tabButtonRefs = useRef<Map<string, HTMLButtonElement | null>>(new Map());
  const [metrics, setMetrics] = useState<TabGliderMetrics>({
    width: 0,
    x: 0,
    ready: false,
  });

  const measure = useCallback(() => {
    const bar = barRef.current;
    const activeEl = tabButtonRefs.current.get(activeTabId);
    if (!bar || !activeEl) return;

    const barRect = bar.getBoundingClientRect();
    const tabRect = activeEl.getBoundingClientRect();

    setMetrics({
      width: tabRect.width,
      x: tabRect.left - barRect.left,
      ready: true,
    });
  }, [activeTabId]);

  useLayoutEffect(() => {
    measure();

    const bar = barRef.current;
    if (!bar || typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }

    const ro = new ResizeObserver(() => measure());
    ro.observe(bar);
    window.addEventListener("resize", measure);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const setTabButtonRef = useCallback((id: string) => {
    return (node: HTMLButtonElement | null) => {
      if (node) tabButtonRefs.current.set(id, node);
      else tabButtonRefs.current.delete(id);
    };
  }, []);

  return { barRef, metrics, setTabButtonRef, measure };
}
