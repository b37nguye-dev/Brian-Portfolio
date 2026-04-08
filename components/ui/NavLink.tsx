import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type NavLinkProps = {
  children: ReactNode;
  className?: string;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

export function NavLink({ children, className, ...props }: NavLinkProps) {
  return (
    <a
      className={cn(
        "group relative text-sm font-medium text-ink-muted transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:text-ink",
        className,
      )}
      {...props}
    >
      <span className="relative">
        {children}
        <span
          className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-brand transition-transform duration-200 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
          aria-hidden
        />
      </span>
    </a>
  );
}
