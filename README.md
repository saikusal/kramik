# AI Video Studio — Marketing Site

Landing site for AI Video Studio. Single-page Next.js + Tailwind. Deploys to Vercel.

## What's here

- `app/page.tsx` — single landing page that composes 7 sections
- `components/` — Hero, ProductTwoPanel, HowItWorks, WhyUs, Architecture, UseCases, DemoCTA, Footer
- `tailwind.config.ts` — brand palette mirrored from the product app
- `app/globals.css` — utility components (`.card`, `.btn-primary`, etc.)

## Run locally

```bash
npm install
npm run dev
# → open http://localhost:3000
```

## Deploy to Vercel

```bash
npx vercel --prod
# or push to a GitHub repo and import on vercel.com
```

The site is fully static — Vercel free tier covers everything.

## Things to fill in before launch

- [ ] **Hero copy**: tighten the headline if needed (`components/Hero.tsx`)
- [ ] **Email**: replace `hello@aivideostudio.ai` everywhere (`DemoCTA.tsx`, `Footer.tsx`)
- [ ] **Calendly link**: real "Book 30 min" URL in `DemoCTA.tsx`
- [ ] **Architecture diagram**: export `live_censorship_architecture.drawio` from the product repo to PNG, save as `public/diagrams/architecture.png`, swap the placeholder in `Architecture.tsx`
- [ ] **Screenshots**: capture the QC editor + Library views from the product, save under `public/screenshots/`, embed in the relevant sections
- [ ] **OG image**: design `public/og-image.png` (1200×630) for social previews
- [ ] **Favicon**: drop `app/icon.png` or `app/favicon.ico`
- [ ] **LinkedIn URL** in footer
- [ ] **Privacy + Terms**: short pages or scrub the links from the footer

## Domain

Recommended: `aivideostudio.ai` or `aivideostudio.dev`. Configure on Vercel → Settings → Domains.

## Brand colors (from product Tailwind config)

| Token | Hex |
|---|---|
| `sunrise` | `#2563eb` (primary blue) |
| `coral`   | `#ea580c` |
| `mint`    | `#10b981` |
| `violet`  | `#7c3aed` |
| `ink`     | `#0f1629` (body text) |
| `panel`   | `#eef4fd` (page background) |
| `mist`    | `#dde8f8` |

## Adding a new section

1. Drop a new component in `components/SomeSection.tsx`
2. Import + render it in `app/page.tsx`
3. Use existing utility classes (`container-narrow`, `.card`, `.pill`)
