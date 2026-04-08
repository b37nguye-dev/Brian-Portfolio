import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FooterProps {
  logo: ReactNode;
  brandName: string;
  logoHref?: string;
  description?: string;
  socialLinks: Array<{
    icon: ReactNode;
    href: string;
    label: string;
    external?: boolean;
  }>;
  mainLinks: Array<{
    href: string;
    label: string;
  }>;
  legalLinks: Array<{
    href: string;
    label: string;
  }>;
  copyright: {
    text: string;
    license?: string;
  };
}

export function Footer({
  logo,
  brandName,
  logoHref = "#home",
  description,
  socialLinks,
  mainLinks,
  legalLinks,
  copyright,
}: FooterProps) {
  const hasLegal = legalLinks.length > 0;

  return (
    <footer
      className={cn(
        "mt-auto pb-6 pt-16 lg:pb-8 lg:pt-24",
      )}
    >
      <div className="px-4 lg:px-8">
        <div className="md:flex md:items-start md:justify-between">
          <div>
            <a
              href={logoHref}
              className="flex items-center gap-x-2"
              aria-label={brandName}
            >
              {logo}
              <span className="text-xl font-bold">{brandName}</span>
            </a>
            {description ? (
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            ) : null}
          </div>
          <ul className="mt-6 flex list-none space-x-3 md:mt-0">
            {socialLinks.map((link, i) => (
              <li key={i}>
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-10 w-10 rounded-full"
                  asChild
                >
                  <a
                    href={link.href}
                    aria-label={link.label}
                    {...(link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {link.icon}
                  </a>
                </Button>
              </li>
            ))}
          </ul>
        </div>
        <div
          className={cn(
            "mt-6 border-t pt-6 md:mt-4 md:pt-8 lg:grid lg:grid-cols-10",
          )}
        >
          <nav className="lg:col-[4/11] lg:mt-0">
            <ul className="-mx-2 -my-1 flex list-none flex-wrap lg:justify-end">
              {mainLinks.map((link, i) => (
                <li key={i} className="mx-2 my-1 shrink-0">
                  <a
                    href={link.href}
                    className="text-sm text-primary underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {hasLegal ? (
            <div className="mt-6 lg:col-[4/11] lg:mt-0">
              <ul className="-mx-3 -my-1 flex list-none flex-wrap lg:justify-end">
                {legalLinks.map((link, i) => (
                  <li key={i} className="mx-3 my-1 shrink-0">
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div
            className={cn(
              "mt-6 text-sm leading-6 text-muted-foreground whitespace-nowrap lg:col-[1/4] lg:mt-0",
              hasLegal ? "lg:row-[1/3]" : "lg:row-[1/2]",
            )}
          >
            <div>{copyright.text}</div>
            {copyright.license ? <div>{copyright.license}</div> : null}
          </div>
        </div>
      </div>
    </footer>
  );
}
