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

- `NEXT_PUBLIC_CONTACT_EMAIL` — public inbox for the static mailto form (GitHub Pages)
- `CONTACT_TO_EMAIL` / `RESEND_API_KEY` — optional Node/Resend delivery (see `lib/contact/actions.ts`)
- `NEXT_PUBLIC_SITE_URL` — canonical URL for SEO

On GitHub Pages the form opens a prefilled `mailto:` when `NEXT_PUBLIC_CONTACT_EMAIL` is set (repo **Settings → Secrets and variables → Actions → Variables**). Otherwise it points visitors to LinkedIn.

## GitHub Pages

Project site URL: [https://linamandresy.github.io/ics-website/](https://linamandresy.github.io/ics-website/)

The workflow [`.github/workflows/deploy-github-pages.yml`](.github/workflows/deploy-github-pages.yml) builds a static export (`output: 'export'`) with `basePath` `/ics-website` and deploys via GitHub Actions.

**One-time repo settings (required before the first deploy goes live):**

1. Open [Settings → Pages](https://github.com/linamandresy/ics-website/settings/pages)
2. Under **Build and deployment → Source**, choose **GitHub Actions**
3. Merge the Pages PR (or run **Actions → Deploy GitHub Pages → Run workflow** on `master`)
4. Optional: add Actions variable `NEXT_PUBLIC_CONTACT_EMAIL` for mailto contact

Local static build (writes `out/`):

```bash
npm run build:pages
```

Base-path caveat: asset and route URLs are prefixed with `/ics-website`. Local `npm run dev` has no base path.

## Scripts

```bash
npm run dev          # local server (Turbopack)
npm run build        # production build (Node server)
npm run build:pages  # static export for GitHub Pages
npm run start        # serve the Node production build
npm run lint         # ESLint
```
