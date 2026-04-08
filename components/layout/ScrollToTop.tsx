"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Mirrors the bundle’s `Fe` component: reset scroll on client route changes. */
export function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
