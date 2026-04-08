"use client";

import { useEffect } from "react";
import { TabBarWithGlider } from "@/components/ui/TabBarWithGlider";
import { Container } from "@/components/ui/Container";
import { useSectionScrollSpy } from "@/lib/hooks/use-section-scroll-spy";

/** Sections observed for glider active state */
const SECTION_IDS = ["work", "about"];

/** Sections that support initial URL hash scroll (includes non-tab anchors) */
const HASH_SCROLL_IDS: readonly string[] = ["work", "about", "contact"];

const tabs = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
] as const;

/**
 * Jump navigation with animated glider — bundle `bn` pattern with scroll-driven active id.
 */
export function SectionJumpTabs() {
  const activeFromScroll = useSectionScrollSpy(SECTION_IDS);

  useEffect(() => {
    const raw = window.location.hash.replace(/^#/, "");
    if (!HASH_SCROLL_IDS.includes(raw)) return;
    window.requestAnimationFrame(() => {
      document.getElementById(raw)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }, []);

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    const next = `#${id}`;
    if (window.location.hash !== next) {
      window.history.pushState(
        null,
        "",
        `${window.location.pathname}${window.location.search}${next}`,
      );
    }
  };

  return (
    <div className="sticky top-[calc(1.25rem+3.25rem)] z-40 border-b border-ink/10 bg-paper/85 py-3 backdrop-blur-md sm:top-[calc(1.25rem+3.5rem)]">
      <Container>
        <div className="flex justify-center sm:justify-end">
          <TabBarWithGlider
            tabs={[...tabs]}
            activeId={activeFromScroll}
            onTabChange={jump}
          />
        </div>
      </Container>
    </div>
  );
}
