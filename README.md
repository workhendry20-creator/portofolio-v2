# Portfolio v2 — Hendry Bambang Siswanto

Personal portfolio website built with **Astro**, designed around a clean editorial-system aesthetic (**Geist · Caveat · JetBrains Mono** with a single `#FF6308` orange accent).

## Features

- **Project Mockup & Case Study Modal** — Custom `ProjectMockupCard` featuring mesh-gradient backdrops, SVG film-grain noise overlays, macOS browser frames, and an interactive Case Study pop-up modal (`ProjectModal`).
- **Live GitHub Contributions** — Build-time sync from GitHub (`@workhendry20-creator`) with fallback snapshot data and per-day hover tooltips showing exact contribution counts and dates.
- **CV Preview Modal** — Inline multi-page PDF preview powered by lazy-loaded PDF.js (`<canvas>`), scrollable across desktop & mobile with a direct **Download PDF** button.
- **Native Bilingual AI Chat Pop-up** — Client-side portfolio assistant supporting both Indonesian and English with non-repeating response variations, collapsed by default to a compact `Ask Hendry ^` pill.
- **Command Palette (`⌘K` / `Ctrl+K`)** — Quick keyboard navigation across sections, project case studies, CV preview, chat, and one-click email copy.
- **Hybrid Share Modal** — Uses the native OS share sheet (`navigator.share`) on mobile and a clean share modal (Copy Link, WhatsApp, LinkedIn, X/Twitter, Email) on desktop.
- **Responsive Navigation** — Desktop left icon rail with scroll-spy & avatar social popover, plus a mobile top bar with a bottom-sheet navigation drawer.

## Tech Stack

- **Framework:** [Astro](https://astro.build) (static output)
- **Styling:** Custom CSS design tokens (`src/styles/tokens.css`, `src/styles/global.css`)
- **Typography:** `Geist`, `Caveat`, `JetBrains Mono` (Google Fonts)
- **Icons:** Zero-dependency inline Lucide SVG component (`src/components/Icon.astro`)
- **PDF Preview:** `pdfjs-dist` (lazy-loaded on modal open)

## Project Structure

```text
├── public/
│   ├── cv-hendry-bambang.pdf
│   ├── favicon.ico / favicon.svg
│   └── images/
│       ├── avatar.webp
│       └── project1.jpg .. project4.jpg
├── src/
│   ├── components/
│   │   ├── About.astro
│   │   ├── CapabilityStrip.astro
│   │   ├── ChatWidget.astro
│   │   ├── CommandPalette.astro
│   │   ├── Contact.astro
│   │   ├── CvModal.astro
│   │   ├── Experience.astro
│   │   ├── Expertise.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── Icon.astro
│   │   ├── Navigation.astro
│   │   ├── ProjectMockupCard.astro
│   │   ├── ProjectModal.astro
│   │   ├── SelectedWork.astro
│   │   ├── ShareModal.astro
│   │   ├── ShippingInPublic.astro
│   │   └── Sidebar.astro
│   ├── data/
│   │   ├── github-contributions.ts
│   │   └── portfolio.ts
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       ├── global.css
│       └── tokens.css
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Start local dev server (http://localhost:4321)
npm run dev

# Build static production site to ./dist
npm run build

# Preview production build locally
npm run preview
```
