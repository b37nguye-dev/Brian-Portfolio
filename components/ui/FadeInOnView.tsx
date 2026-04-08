"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import { useIntersectionVisible } from "@/lib/hooks/use-intersection-visible";

type FadeInOnViewProps = {
  children: ReactNode;
  className?: string;
  threshold?: number;
};

/**
 * Entrance reveal using IntersectionObserver — same idea as the bundle’s `Me` + `ProjectCard_visible`.
 */
export function FadeInOnView({
  children,
  className,
  threshold = 0.08,
}: FadeInOnViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useIntersectionVisible(ref, threshold);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-[opacity,transform] duration-700 ease-out",
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
