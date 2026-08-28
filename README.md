# ICS Website

Official website for **ICS — IT Consulting Services**.

Canadian technology consulting, powered by engineering talent in Madagascar.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- React 19

Requires **Node.js 20+** (22 recommended). This repo includes an `.nvmrc`.

```bash
nvm use
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Brand assets

Canonical logo files live in `public/brand/`:

| File | Use |
| --- | --- |
| `ics-logo.svg` | Primary mark (black + ICS green) |
| `ics-logo.png` | Raster export of the primary mark |
| `ics-logo-on-light.svg` / `.png` | Light backgrounds |
| `ics-logo-on-dark.svg` / `.png` | Dark backgrounds |
| `favicon.svg` | Browser icon |
| `ics-logo-source.webp` | Original supplied logo (reference) |

The React component `components/brand/Logo.tsx` is what the site renders. Replace the SVG files if a refined vector from a designer is supplied later.

## Content you can edit

| File | What it controls |
| --- | --- |
| `content/services.ts` | Service catalogue |
| `content/process.ts` | How-it-works steps |
| `content/why-ics.ts` | Positioning pillars |
| `content/technologies.ts` | Technology list (founder-led professional and selected work) |
| `content/partners.ts` | Past customers (BICI Madagascar — founder-era client, not a delivery partner) |
| `content/case-studies.ts` | ICS clients, founder experience, selected technical work |
| `content/founder.ts` | Founder profile, track record, education, certifications |
| `lib/site.ts` | Name, description, nav, social URLs |

Do not invent clients, testimonials, metrics, or awards. Placeholders are intentional.

## Contact form

Copy `.env.example` to `.env.local`.

- `CONTACT_TO_EMAIL` — inbox that should receive enquiries
- `RESEND_API_KEY` — sends mail in production when both values are set
- `NEXT_PUBLIC_SITE_URL` — canonical URL for SEO

In development, submissions are logged if email is not configured.

## Scripts

```bash
npm run dev      # local server (Turbopack)
npm run build    # production build
npm run start    # serve the production build
npm run lint     # ESLint
```
