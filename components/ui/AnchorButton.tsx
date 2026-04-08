import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

const variants = {
  primary:
    "bg-brand text-white shadow-sm hover:bg-brand-hover focus-visible:ring-brand/40",
  ghost:
    "border border-ink/10 bg-transparent text-ink hover:border-ink/20 hover:bg-ink/[0.03] focus-visible:ring-ink/20",
} as const;

type AnchorButtonProps = {
  variant?: keyof typeof variants;
  children: ReactNode;
  className?: string;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

/** Portfolio CTA link styled as a pill — not the Radix `Button` primitive. */
export function AnchorButton({
  variant = "primary",
  children,
  className,
  ...props
}: AnchorButtonProps) {
  return (
    <a
      className={cn(
        "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium tracking-tight transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
