"use client";

import { useEffect, useState } from "react";

/**
 * Picks which section id is “active” for a tab glider based on viewport overlap.
 */
export function useSectionScrollSpy(sectionIds: string[]) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = intersecting[0];
        if (top?.target.id) setActiveId(top.target.id);
      },
      {
        rootMargin: "-38% 0px -45% 0px",
        threshold: [0, 0.08, 0.15, 0.25, 0.5],
      },
    );

    for (const el of elements) observer.observe(el);

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
