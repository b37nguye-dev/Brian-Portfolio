"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

type AnimatedTextProps = {
  children: ReactNode;
  className?: string;
  /** Stagger delay in milliseconds */
  delay?: number;
};

export function AnimatedText({
  children,
  className,
  delay = 0,
}: AnimatedTextProps) {
  const style = {
    animationDelay: `${delay}ms`,
  } satisfies CSSProperties;

  return (
    <div
      className={cn("opacity-0 animate-fade-up", className)}
      style={style}
    >
      {children}
    </div>
  );
}
