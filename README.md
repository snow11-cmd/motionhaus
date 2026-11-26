# AbdoLabs

> Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved. This repository
> is proprietary. See [COPYRIGHT.md](COPYRIGHT.md) before copying or reusing
> anything.

An independent web design and front-end development practice. AbdoLabs is the
portfolio and working studio of Abdo: editorial, motion-led websites designed
and built in code — art direction, interface design and front-end engineering
in one process.

The site is fully bilingual (English and Arabic with RTL layout). The catalog,
search, filters, detail pages, live previews, magic-link accounts, saved
directions and Stripe test-mode membership plumbing are in place. Every preview
is signed and watermarked; source files, build files and ZIPs are not
distributed. Commission requests and quotes are handled privately by email,
Telegram or Instagram.

## Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4 + a custom CSS design system
- Next/font: Instrument Serif, Manrope, JetBrains Mono, IBM Plex Sans Arabic
  and Noto Kufi Arabic
- Supabase Auth + Postgres for accounts, favorites and subscription state
- Stripe Checkout, Billing Portal and signed webhooks (test mode by default)

## Run locally

```bash
npm install
copy .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The portfolio works without
Supabase or Stripe keys; `/login`, `/account`, `/favorites` and checkout show a
setup notice until the environment is connected. Follow
[`docs/SETUP.md`](docs/SETUP.md) for the full Supabase and Stripe test-mode
walkthrough.

Useful checks:

```bash
npm run lint
npm run build
```

## Routes

| Route                  | Purpose                                                          |
| ---------------------- | ---------------------------------------------------------------- |
| `/`                    | Home, selected work, catalog preview, journal teaser             |
| `/templates`           | Full catalog with search, category filters and sorting           |
| `/templates/[slug]`    | Direction detail, live preview, credit record and commission CTA |
| `/login`               | Magic-link sign in                                               |
| `/account`             | Plan, subscription status, saved count and session controls      |
| `/favorites`           | Saved directions for the signed-in user                          |
| `/pricing`             | Services, quote-by-contact plans and commission band             |
| `/licenses`            | Build-by-build credits, ownership boundary and commission notes  |
| `/about`               | Independent practice, principles, process and tool stack         |
| `/journal`             | Three original notes on design, code and motion                  |
| `/auth/callback`       | Supabase magic-link callback                                     |
| `/api/stripe/checkout` | Creates a subscription Checkout Session                          |
| `/api/stripe/portal`   | Opens the Stripe Billing Portal                                  |
| `/api/stripe/webhook`  | Verifies and records subscription events                         |

## The live-preview shelf

Seven standalone HTML + CSS + JS showcases are published in the catalog:

| Build    | Direction                | Design base                      | License   |
| -------- | ------------------------ | -------------------------------- | --------- |
| Solace   | Coastal travel journal   | Story by HTML5 UP                | CC BY 3.0 |
| Monolith | Architecture portfolio   | Dimension by HTML5 UP            | CC BY 3.0 |
| Parallax | Spatial design studio    | Hyperspace by HTML5 UP           | CC BY 3.0 |
| Frame    | Photography portfolio    | Lens by HTML5 UP                 | CC BY 3.0 |
| Pivot    | Brand systems studio     | Paradigm Shift by HTML5 UP       | CC BY 3.0 |
| Signal   | Independent record label | Spectral by HTML5 UP             | CC BY 3.0 |
| Mercer   | Homeware shop            | Shop Homepage by Start Bootstrap | MIT       |

Each showcase has original AbdoLabs copy, original SVG artwork, a new palette
and theme layer, self-hosted fonts and no Font Awesome or demo imagery. Previews
live in `public/preview/`; the ownership overlay is
`public/preview/abdo-watermark.js`. There is no public `downloads` directory.

The design bases remain credited: the six HTML5 UP builds under CC BY 3.0
and Mercer under MIT. Those upstream licenses cover the design bases only. The
AbdoLabs copy, artwork, motion, theme CSS and signature are original work shown
for reference only and are not licensed for reuse. Read the
[ownership page](src/app/licenses/page.tsx) before publishing anything based on
the design bases. AbdoLabs is not affiliated with or endorsed by HTML5 UP or
Start Bootstrap.

## Studio builds

Seven signed studio builds are published as live previews alongside the other
live previews:

| Build        | Direction             | Format           |
| ------------ | --------------------- | ---------------- |
| Archer       | Private aviation      | HTML + CSS + JS  |
| Mirage       | Film studio portfolio | HTML + CSS + JS  |
| Axiom R9     | Hand-built road bike  | HTML + CSS + JS  |
| Hanbit Korea | Slow travel journey   | HTML + CSS + JS  |
| Orven        | Precision eyewear     | HTML + CSS + JS  |
| Morphos      | Particle portrait     | React + Three.js |
| Rune         | 3D creator portfolio  | React + Vite     |

Each preview is watermarked and signed by AbdoLabs. The source, build files and
ZIPs are not distributed.

## The studio concepts

The five studio concepts (Nocturne, Serein, Kite, Atlas, Halo) and all AbdoLabs
branding, copy, theme CSS and SVG artwork are original. The concepts are design
studies; their live builds and source are not published yet.

## Project shape

```text
src/app/                 routes, layout, global CSS
src/app/api/stripe/      checkout, portal and webhook route handlers
src/app/licenses/        licensing and attribution page
src/components/          header, footer, search, catalog, cards, auth, icons
src/data/templates.ts    catalog data and license records
src/lib/                 Supabase clients, billing helpers and Stripe client
supabase/schema.sql      profiles, favorites, subscriptions and RLS
docs/SETUP.md            Supabase, Stripe test mode and Vercel setup
public/covers/           card and hero imagery
public/preview/          local live-preview builds
public/preview/abdo-watermark.js  ownership overlay for every preview
```

## Accounts and billing

- Sign-in uses Supabase magic links; there is no password to store.
- Favorites are stored in `public.favorites` and protected by row-level security.
- `public.subscriptions` is written only by the signed Stripe webhook using the
  service-role key; the browser can read only the signed-in user's row.
- `/pricing` presents the service plans and routes quote requests to direct
  contact; the Stripe Checkout API routes remain in the codebase but no public
  checkout button is exposed. `/account` shows the plan and opens the Billing
  Portal when a subscription already exists.
- Checkout and portal routes require a signed-in user. The portfolio remains open
  without an account.

## Deployment

The app is ready for a Vercel import. Add the Supabase and Stripe test keys from
`.env.example` to the Vercel project, set `NEXT_PUBLIC_SITE_URL` to the deployed
origin, and add the production `/auth/callback` and `/api/stripe/webhook` URLs to
Supabase and Stripe. The full checklist is in [`docs/SETUP.md`](docs/SETUP.md).

## Next steps

1. Replace the `mailto:` commission links with a studio intake form and CRM
   pipeline.
2. Add a members-only build-notes shelf for Studio and Studio Team members.
3. Move the catalog and preview media to a database + object storage.
4. Add an admin flow for publishing new directions.
5. Point `abdolabs.studio` at the Vercel project and update
   `NEXT_PUBLIC_SITE_URL`.
