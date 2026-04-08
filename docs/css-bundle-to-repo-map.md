# Pasted production bundle ↔ this repository

The minified CSS you reviewed (hashed classes like `Nav_nav__VTfRK`, `CaseStudyPage_root__ycaLj`) comes from a **CSS Modules** build. **This repo** is a Next.js App Router site styled with **Tailwind CSS v4** and shared tokens in [`app/globals.css`](../app/globals.css). Many bundle modules have **no direct file counterpart** here; the table below maps **intent** to **where the same concerns live** (or marks them absent).

## Scroll-driven header (bundle: `.Nav_scrolled`)

| Concern | In the pasted bundle | In this repo |
|--------|----------------------|--------------|
| Scroll listener | (implied by class toggle) | [`components/layout/Header.tsx`](../components/layout/Header.tsx) — `useState` + `useEffect` on `window.scrollY > 12` |
| Glass / blur state | `.Nav_nav.Nav_scrolled` (backdrop blur, border, fill) | `.header-shell--scrolled` in [`app/globals.css`](../app/globals.css) (lines 82–88) |
| Top / transparent state | default `.Nav_nav` | `.header-shell--top` in [`app/globals.css`](../app/globals.css) (lines 74–80) |

## Layer mapping (plan sections → this repo)

| Plan layer | Bundle examples | This repo |
|------------|-----------------|-----------|
| Global foundation | `body`, cursor, selection, scrollbar | [`app/globals.css`](../app/globals.css) — `:root`, `html` smooth scroll, `body`, `@theme`, `fade-up` keyframes |
| App atmosphere | `.App_blob1` … | **Not present** — no fixed gradient blobs in source |
| Navigation | `.Nav_*`, logo hop | [`components/layout/Header.tsx`](../components/layout/Header.tsx), [`components/molecules/HeaderNav.tsx`](../components/molecules/HeaderNav.tsx) — text logo link, no bunny-hop animation |
| Case study template | `.CaseStudyPage_*`, sticky TOC | **Not present** — no case study route or TOC component |
| Hero | `.Hero_*`, `.Hero_visible` | [`components/sections/Hero.tsx`](../components/sections/Hero.tsx) + [`components/ui/AnimatedText.tsx`](../components/ui/AnimatedText.tsx) — `opacity-0 animate-fade-up` (Tailwind + `@keyframes fade-up` in globals) |
| Project cards | `.ProjectCard_*` | **Not present** |
| Sticker board | `.StickerBoard_*` | **Not present** |
| Writing list | `.Writing_*` | **Not present** |
| Tabs + glider | `.Tabs_tabGlider__…` | **Not present** — no tab bar or measured glider in this codebase |
| Footer | `.Footer_*` | [`components/layout/Footer.tsx`](../components/layout/Footer.tsx) |
| About / secondary content | `.Tabs_about*` in bundle | [`components/sections/About.tsx`](../components/sections/About.tsx) — single section, not tabbed |

## Tab glider (bundle)

The bundle’s `.Tabs_tabGlider__…` uses **absolute positioning** and **CSS transitions** on width/transform, which typically means **JavaScript** reads each tab button’s `getBoundingClientRect()` (or similar) and sets inline styles or CSS variables on the glider. **This repository has no `Tabs` component or glider logic** — search the tree for `tabGlider`, `Tabs_`, or `glider` returns nothing.

## Page shell

| Bundle | This repo |
|--------|-----------|
| (implicit app root) | [`app/layout.tsx`](../app/layout.tsx) wraps content with [`components/templates/SiteShell.tsx`](../components/templates/SiteShell.tsx) (`Header` + main + `Footer`) |

## Mental model (unchanged from plan; repo equivalents)

```mermaid
flowchart LR
  tokens[Global_tokens_globals_css]
  nav[Header_scroll_state]
  sections[Hero_About_Contact]
  caseStudy[CaseStudy_N_A]

  tokens --> nav
  tokens --> sections
  tokens --> caseStudy
  nav --> caseStudy
```

`CaseStudy_N_A` indicates the case-study layout exists only in the **external** bundle, not in this tree.

---

*Generated to satisfy the plan follow-up: map bundle logic to source files and document where scroll styling is applied and where the tab glider would live if present.*
