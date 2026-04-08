"use client";

import { cn } from "@/lib/cn";
import { useTabGlider } from "@/lib/hooks/use-tab-glider";

export type TabItem = { id: string; label: string };

type TabBarWithGliderProps = {
  tabs: TabItem[];
  activeId: string;
  onTabChange: (id: string) => void;
  className?: string;
};

/**
 * Tab strip with animated glider — same layout contract as the bundle’s `bn` / `Tabs_*` CSS.
 */
export function TabBarWithGlider({
  tabs,
  activeId,
  onTabChange,
  className,
}: TabBarWithGliderProps) {
  const { barRef, metrics, setTabButtonRef } = useTabGlider(activeId);

  return (
    <div className={cn("relative flex gap-0.5", className)} ref={barRef}>
      <div
        className="pointer-events-none absolute bottom-0 left-0 top-0 rounded-lg bg-ink/10 transition-[transform,width,opacity] duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          width: metrics.width,
          transform: `translateX(${metrics.x}px)`,
          opacity: metrics.ready ? 1 : 0,
        }}
        aria-hidden
      />
      {tabs.map((tab) => (
        <button
          key={tab.id}
          ref={setTabButtonRef(tab.id)}
          type="button"
          className={cn(
            "relative z-[1] rounded-lg px-4 py-1.5 font-mono text-sm transition-colors duration-200",
            activeId === tab.id
              ? "font-medium text-ink"
              : "font-normal text-ink-muted hover:text-ink",
          )}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
