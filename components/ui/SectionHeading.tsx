import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  children: ReactNode;
  as?: "h2" | "h3";
  className?: string;
  eyebrow?: string;
  id?: string;
};

export function SectionHeading({
  children,
  as: Tag = "h2",
  className,
  eyebrow,
  id,
}: SectionHeadingProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {eyebrow ? (
        <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
          {eyebrow}
        </p>
      ) : null}
      <Tag
        id={id}
        className="font-serif text-2xl font-normal tracking-tight text-ink sm:text-3xl"
      >
        {children}
      </Tag>
    </div>
  );
}
