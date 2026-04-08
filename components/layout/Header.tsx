"use client";

import { FloatingHeader } from "@/components/ui/floating-header";

/**
 * Fixed chrome so the nav floats above page content (does not reserve layout height).
 */
export function Header() {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-5">
      <div className="pointer-events-auto w-full max-w-3xl">
        <FloatingHeader />
      </div>
    </div>
  );
}
