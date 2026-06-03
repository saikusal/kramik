# Kramik — Marketing Site

Landing site for [Kramik](https://kramik.ai). Single-page Next.js 15 + Tailwind CSS. Deploys to Vercel.

## What's here

| Path | Purpose |
|---|---|
| `app/page.tsx` | Single landing page — all sections inline |
| `app/layout.tsx` | Root layout, metadata, OpenGraph |
| `app/icon.svg` | Favicon — Kramik K-Flow icon |
| `app/globals.css` | Utility classes (`.btn-primary`, `.card-elevated`, etc.) |
| `tailwind.config.ts` | Brand color palette |
| `public/kramik-logo.svg` | Full logo — light version |
| `public/kramik-logo-dark.svg` | Full logo — dark version |
| `public/kramik-icon.svg` | Icon only |
| `kramik-logo-showcase.html` | Brand guide — open in browser |

## Page sections

1. **Nav** — sticky header with logo and section links
2. **Hero** — headline, subheading, live player mock, censorship events panel
3. **Live Censorship** — dark cinematic section, decision log mock
4. **Subtitle Studio** — drama player mock, QC editor, language cards
5. **How It Works** — 5-step pipeline
6. **Stats** — 4 key metrics
7. **Architecture** — 10 component tiles
8. **Use Cases** — News, Drama/VOD, OTT
9. **CTA** — demo request section
10. **Footer** — logo + branding

## Run locally

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Deploy to Vercel

```bash
npx vercel --prod
# or push to GitHub and import on vercel.com
```

The site is fully static — Vercel free tier covers everything.

## Still to do before launch

- [ ] **Contact email** — replace `hello@kramik.ai` with real address
- [ ] **Calendly link** — add real booking URL to CTA section
- [ ] **LinkedIn URL** — add to footer
- [ ] **Privacy & Terms** — create pages or remove footer links
- [ ] **OG image** — design `public/og-image.png` (1200×630) for social previews
- [ ] **Screenshots** — add real product screenshots to `public/screenshots/`
- [ ] **Architecture diagram** — export from drawio to `public/diagrams/architecture.png`

## Brand colors

| Token | Hex | Usage |
|---|---|---|
| `sunrise` | `#ea580c` | Primary — buttons, accents |
| `sunrise-deep` | `#c2410c` | Hover states, dark accents |
| `coral` | `#fb923c` | Gradient end, highlights |
| `mint` | `#10b981` | Positive indicators |
| `ink` | `#1a0510` | Body text, dark backgrounds |
| `cream` | `#fff7f0` | Light backgrounds |
| `mist` | `#fff1e6` | Section backgrounds |

## Domain

Configure on Vercel → Settings → Domains → `kramik.ai`
