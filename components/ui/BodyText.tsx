import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BodyTextProps = {
  children: ReactNode;
  className?: string;
  as?: "p" | "div";
  lead?: boolean;
};

export function BodyText({
  children,
  className,
  as: Tag = "p",
  lead = false,
}: BodyTextProps) {
  return (
    <Tag
      className={cn(
        "text-ink-muted",
        lead ? "text-lg leading-relaxed sm:text-xl" : "text-base leading-relaxed",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
