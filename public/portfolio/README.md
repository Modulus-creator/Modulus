# Portfolio photos — drop them here

To put a real photo on a portfolio tile, save the image file into **this folder**
(`public/portfolio/`) using the **exact filename** below. The photo then appears
automatically on the matching tile and in its lightbox. Until a file exists, the
tile shows the drawing-plate placeholder — so you can add photos one at a time,
in any order, with no code changes.

## Exact filenames (must match)

| Tile (Portfolio section) | Category      | Save your photo as                         |
| ------------------------ | ------------- | ------------------------------------------ |
| Ramona's Kitchen Sign    | Branding      | `ramonas-kitchen-sign.jpg`                 |
| Dealership Keychains     | Automotive    | `dealership-keychains.jpg`                 |
| Custom Mechanical Parts  | Functional    | `custom-mechanical-parts.jpg`              |
| Restaurant Table Numbers | Branding      | `restaurant-table-numbers.jpg`             |
| Show Car Trim Piece      | Automotive    | `show-car-trim-piece.jpg`                  |
| Replacement Gear Set     | Functional    | `replacement-gear-set.jpg`                 |
| Architectural Scale Model| Architecture  | `architectural-scale-model.jpg`            |
| Cosplay Helmet Build     | Art & Cosplay | `cosplay-helmet-build.jpg`                 |

## Rules that make it reliable

1. **Filename must match exactly**, all lowercase, words separated by hyphens,
   ending in `.jpg` (lowercase). `Ramonas-Kitchen-Sign.JPG` will NOT work.
2. Tiles are **4:3** (landscape). For the sharpest result, export around
   **1200 × 900 px**. Other sizes still work; they are cropped to fill.
3. Keep files reasonably small (aim for **under ~400 KB** each) so the page
   stays fast. JPGs at ~80% quality are ideal.
4. After adding files, just **refresh the browser** — no rebuild needed in dev.
   For the live site, commit the files and redeploy.

## Want different projects, titles, or more tiles?

The tile list (titles, categories, one-line blurbs, and these filenames) lives in
`components/sections/portfolio.tsx` in the `projects` array. Tell me the changes
and I'll update it, or edit that one array.

## Using PNG or WebP instead of JPG?

The tiles expect `.jpg`. If your files are `.png` or `.webp`, either re-save them
as `.jpg`, or tell me and I'll switch the matching path in `portfolio.tsx`.
