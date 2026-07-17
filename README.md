# Modulus — Precision 3D Printing, Prototyping & Design

A cinematic, luxury-technical marketing site for Modulus, rebuilt in **Next.js 14 + React + Tailwind CSS + Motion**. Single long-scroll landing page with an editorial, "exaggerated minimalism" aesthetic — oversized serif display type, film-grain dark sections, animated wireframe hero, scroll-drawn process timeline, and real product photography.

## Stack

- **Next.js 14** (App Router, TypeScript, fully static export-ready)
- **Tailwind CSS** with a custom brand token layer
- **Motion** (`motion/react`, formerly Framer Motion) for all animation
- **lucide-react** icons — shadcn-style project structure (`components/ui`, `lib/utils`)

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build for production

```bash
npm run build
npm run start
```

The site prerenders to fully static HTML — deploy to **Vercel** (zero config), Netlify, or any static/Node host.

## Design system

| Token | Value | Use |
|-------|-------|-----|
| `navy` | `#1B2951` | Core brand, body text on light |
| `ink` | `#0A0E1A` | Cinematic dark sections |
| `rose` / `rose-deep` | `#E8B4B8` / `#D4929A` | Primary accent |
| `champagne` | `#C9A86C` | Warm metallic accent (replaced the old electric cyan) |
| `offwhite` | `#F4F2EE` | Light background |

**Fonts:** Cormorant Garamond (display serif), Jost (sans/body), Space Mono (technical labels) — loaded via `next/font`.

## Structure

```
app/
  layout.tsx        # fonts, metadata, viewport
  page.tsx          # composes all sections
  globals.css       # tokens, grain, grid, focus states, reduced-motion
components/
  ui/               # reusable primitives
    text-rotate.tsx   # the provided rotating-text component
    wire-object.tsx   # lightweight canvas 3D wireframe (hero)
    reveal.tsx        # scroll-reveal + stagger wrappers
    magnetic.tsx      # magnetic-hover wrapper
    tilt-card.tsx     # 3D tilt-on-hover card
  sections/         # preloader, nav, hero, ticker, services, process,
                    # materials, work, about, industries, cta, footer
public/images/      # optimised product photography
_legacy_site/       # the previous static HTML site (archived, git-ignored)
```

## Animation notes

- All motion respects `prefers-reduced-motion`.
- Scroll-linked effects use `transform`/`opacity` only (no layout thrash).
- The hero wireframe is a hand-rolled 2D-canvas projection — no WebGL/three.js — so it loads fast on any device and is hidden below `lg` for mobile performance.

## Editing content

Copy and contact details live inline in each section component under `components/sections/`. Phone `+1 (647) 717-1387` and email `info@modulus3d.ca` are used throughout — search-and-replace to update.
