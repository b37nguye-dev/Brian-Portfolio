"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Mirrors the minified bundle’s `Me` hook: IntersectionObserver with a threshold
 * (default 0.1 like the sticker/reveal helpers in the source build).
 */
export function useIntersectionVisible(
  ref: RefObject<Element | null>,
  threshold = 0.1,
): boolean {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [first] = entries;
        if (first?.isIntersecting) setVisible(true);
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return visible;
}
