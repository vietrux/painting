# Mira Chen — Portfolio

Minimal portfolio site built with Next.js 15 (App Router) + static generation. Paintings are read from the filesystem at build time.

## Add a painting

1. Create a folder under `public/paintings/` named with the painting's ID.
   The ID encodes when the work was made: `<MonthLetter><Day>.<HHMM>.<YY>`
   e.g. `M1.0212.26` = May 1, 02:12, 2026.
2. Drop the image inside as `image.jpg` (or `.png`, `.svg`, `.webp`, `.avif`, `.gif`).
3. Add a `meta.data` file (JSON) next to the image:

```json
{
  "name": "First Light",
  "description": "Optional artist notes.",
  "year": 2026,
  "medium": "Oil on canvas",
  "size": "60×80 cm",
  "status": "Available · Inquire",
  "featured": false,
  "date": "2026-05-01T01:05:00"
}
```

All fields are optional. `featured: true` pins a painting to the Featured slot
(otherwise the most recent one is used). `date` (ISO) overrides the ID-based
sort if you want explicit ordering — useful because month letters are
ambiguous (`M` could be March or May).

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build & deploy

```bash
npm run build
```

Push the repo to GitHub and import it in Vercel — it auto-detects Next.js, no
config needed. Each new painting commit triggers a redeploy.

## Project layout

```
app/
  layout.jsx               # root layout, fonts, cursor
  page.jsx                 # home (hero, featured, gallery, about, contact)
  client-effects.jsx       # cursor follow, parallax, reveal-on-scroll
  works/[id]/page.jsx      # per-painting detail page
  globals.css              # all styles
lib/paintings.js           # reads public/paintings at build
public/paintings/<id>/     # one folder per painting
portfolio.html             # original design reference (kept, not served)
```
