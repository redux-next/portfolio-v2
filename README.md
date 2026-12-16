# Gyanam — Developer Portfolio

A standalone, responsive developer portfolio built with Next.js, TypeScript, Framer Motion, and custom CSS. Visual direction: **Obsidian** — editorial typography, charcoal surfaces, soft borders, and a restrained lime accent.

## Features

- Responsive desktop and mobile layouts
- Dark/light theme toggle
- Project filtering and interactive project detail modals
- `⌘K` / `Ctrl+K` command palette
- Smooth section navigation and motion transitions
- Reduced-motion accessibility support
- Live India time display
- Contact form validation with email-app handoff (no server or message storage)
- SEO metadata and Open Graph basics

## Requirements

- Node.js 20.9+ (Node 22 LTS recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Customize before publishing

1. Review `src/lib/data.ts` and verify each project description, status, technology, and URL.
2. Replace `hello@gyanam.dev` in `src/components/portfolio.tsx` with the email address you want to publish. The address is currently a placeholder.
3. Replace the LinkedIn destination with your actual profile URL.
4. Add a real resume PDF in `public/` and wire a download link if desired.
5. Add verified screenshots for each project. The current project artwork is CSS-built placeholder artwork, not screenshots of production products.
6. Update `metadataBase` in `src/app/layout.tsx` to the final custom domain.
7. If you need submissions without opening the visitor's email app, connect a backend or form provider and validate submissions server-side.

## Project structure

```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    portfolio.tsx
  lib/
    data.ts
```

## Deployment

Deploy as a standard Next.js application on Vercel or another Node.js-compatible host. Import the repository, keep the default Next.js build command (`npm run build`), and deploy. No environment variables are required for the current version.

## Accuracy note

The project entries are based on the developer's known project context. Some entries are intentionally marked as explorations/prototypes and should be updated with verified features, screenshots, outcomes, and public URLs before being presented as completed production work.
