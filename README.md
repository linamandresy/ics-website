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

- `NEXT_PUBLIC_SITE_URL` — canonical URL for SEO
- `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` — Web3Forms access key (client-side). Submissions go to [api.web3forms.com](https://api.web3forms.com/submit). The project key from `.env.example` is the default (safe for client use). Copy it into `.env.local` for local/dev overrides, or set the same name as a repository Actions variable to rotate or use a fork-specific key. GitHub Pages builds use that Actions var when set, otherwise the project default.

Works for both Node hosting and the static GitHub Pages export (no server action required).

## GitHub Pages

Project site URL: [https://linamandresy.github.io/ics-website/](https://linamandresy.github.io/ics-website/)

The workflow [`.github/workflows/deploy-github-pages.yml`](.github/workflows/deploy-github-pages.yml) builds a static export (`output: 'export'`) with `basePath` `/ics-website` and deploys via GitHub Actions.

**One-time repo settings (required before the first deploy goes live):**

1. Open [Settings → Pages](https://github.com/linamandresy/ics-website/settings/pages)
2. Under **Build and deployment → Source**, choose **GitHub Actions**
3. Merge the Pages PR (or run **Actions → Deploy GitHub Pages → Run workflow** on `master`)
4. (Optional) Add Actions variable `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` to override the project default — required for forks so submissions do not go to the upstream inbox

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
