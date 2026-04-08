# Brian Nguyen — Portfolio

Personal portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS v4**.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve production build
npm run lint
```

## Customize

- **Copy & links**: edit [`lib/site.ts`](lib/site.ts) (name, bio, email, LinkedIn, GitHub).
- **SEO defaults**: [`lib/metadata.ts`](lib/metadata.ts) pulls from `site`; extend `openGraph` / `twitter` as needed.
- **Fonts**: [`lib/fonts.ts`](lib/fonts.ts) (Instrument Serif / Sans, JetBrains Mono).
- **Design tokens**: [`app/globals.css`](app/globals.css) (`@theme`, header glass utilities).

## Structure (atomic layout)

- `components/ui/` — atoms (`Button`, `NavLink`, `Container`, …)
- `components/molecules/` — `HeaderNav`, `ContactCTA`, `SocialLinkRow`
- `components/sections/` — `Hero`, `About`, `Contact`
- `components/layout/` — `Header` (sticky glass), `Footer`
- `components/templates/` — `SiteShell`

Anchor targets: `#home`, `#about`, `#contact`.

## Project name vs folder

The npm package name is `brian-portfolio` (URL-safe). The repo folder can be named anything (e.g. `Brian's Portfolio`).
