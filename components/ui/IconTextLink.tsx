import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type IconTextLinkProps = {
  children: ReactNode;
  className?: string;
  external?: boolean;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

export function IconTextLink({
  children,
  className,
  external,
  ...props
}: IconTextLinkProps) {
  return (
    <a
      className={cn(
        "group inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors duration-200 hover:text-brand focus-visible:outline-none focus-visible:text-brand",
        className,
      )}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      <span className="relative">
        {children}
        <span
          className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-brand transition-transform duration-200 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
          aria-hidden
        />
      </span>
      {external ? (
        <span className="font-mono text-xs text-ink-muted" aria-hidden>
          ↗
        </span>
      ) : null}
    </a>
  );
}
