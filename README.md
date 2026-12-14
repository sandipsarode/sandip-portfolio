# Sandip Sarode · Portfolio

Personal portfolio of **Sandip Sarode**, analyst and UI/UX developer in Pune. It covers shipped work from requirements workshops to go-live, with case studies, a résumé and contact details.

**Live site:** https://www.sandipsarode.in

[![CI](https://github.com/sandipsarode/sandip-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/sandipsarode/sandip-portfolio/actions/workflows/ci.yml)

![Home page hero](docs/screenshot.webp)

## Highlights

- **Portrait hero.** An illustrated portrait with a depth map that shifts with the pointer, beside a glass panel holding the intro and a résumé card.
- **Work that shipped.** Project cards stack and scale back as you scroll. Each card shows the real screens on laptop, phone and tablet mockups, and a "View case" bubble follows the cursor.
- **Requirements to release.** A list of five services with a sticky preview of real project artefacts. Each row links to its case study.
- **Four steps, workshop to go-live.** The delivery process as a bento grid.
- **Résumé and contact.** A sticky résumé card with a PDF download, and a contact section with an illustrated portrait.
- **Footer.** The giant name's letter weight follows the cursor (Geist variable font), and the content lags slightly as the footer rises into view.
- **Case studies.** In-depth pages for the MEDA Grievance Portal and Siemens Intelligent FAT, with Figma screens and embedded Figma files.
- **Accessible and responsive.** Semantic landmarks, keyboard focus states, layouts tuned for phones, tablets and short laptop screens. Every animation respects `prefers-reduced-motion`.

## Tech stack

| | |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Motion | [motion](https://motion.dev) |
| Type | Geist, Geist Mono |
| Icons | Phosphor Icons |
| Hosting | Vercel |

## Getting started

Requires Node.js 24 (see `.nvmrc`).

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate route types and run the TypeScript compiler |

## Project structure

```
app/
  page.tsx            Home page
  (editorial)/        Work, case-study, About and Contact pages (glass menu and footer)
  not-found.tsx       404 page
  opengraph-image.tsx Social preview image
  sitemap.ts, robots.ts
components/
  hero/               Portrait hero, depth portrait, résumé panel
  home/               Home sections: work stack, services, process, résumé, contact
  ui/                 Shared primitives: pill buttons, roll-text, glass, backdrop
  Footer.tsx          Site-wide footer
content/
  site.ts             All personal copy: hero, services, process, résumé, contact, footer
  work.ts             Case studies and their home-page showcase data
public/               Images, portraits, case-study screens and the CV
scripts/
  export-figma.mjs    Exports case-study screens from Figma
```

## Editing content

All text lives in `content/`, so most updates need no component changes.

| What | Where |
|---|---|
| Name, links, hero copy, services, process, résumé, contact, footer, About and Contact pages | `content/site.ts` |
| Case studies and the home-page project cards | `content/work.ts` |
| Colours and fonts | `app/globals.css` (`@theme` block) |
| CV | `public/Sandip_Sarode_CV.pdf` |

To add a project to the home page, add a `showcase` block to its entry in `content/work.ts`.

## Exporting Figma screens

Case-study screens are exported from Figma into `public/work/meda/` and `public/work/siemens/`. Until an image exists, the site shows a placeholder naming the missing frame.

```bash
FIGMA_TOKEN=<personal access token> node scripts/export-figma.mjs           # missing images only
FIGMA_TOKEN=<personal access token> node scripts/export-figma.mjs --force   # re-export everything
```

Create the token in Figma → Settings → Security → Personal access tokens, with read-only file content scope. Never commit it.

## Contact form

The form on `/contact` emails each message to `site.inbox` through [Resend](https://resend.com), with the sender as the reply-to address (`app/(editorial)/contact/actions.ts`). It needs one environment variable:

1. Messages are sent from `contact@sandipsarode.in`, so `sandipsarode.in` must stay verified in Resend (its DKIM and `send` records live in the domain's DNS).
2. Create an API key and set `RESEND_API_KEY` in Vercel → Project → Settings → Environment Variables (Production and Preview), and in `.env.local` for local testing. See `.env.example`.

Without the key, the form shows visitors your email address to write to instead. A hidden field and a minimum fill time filter out simple bots.

## Deployment

The site deploys on Vercel. Pull requests get preview deployments, and merging to `main` deploys to production. Production is served at https://www.sandipsarode.in (`sandipsarode.in` redirects there); `lib/url.ts` uses that address for SEO tags and the sitemap, and `NEXT_PUBLIC_SITE_URL` overrides it.

Every push and pull request runs lint, typecheck and a production build in [GitHub Actions](.github/workflows/ci.yml).

## License

The source code is released under the [MIT License](LICENSE). Photographs, illustrations, the CV, case-study text and client project screens are **not** covered by that license. They remain © Sandip Sarode or their respective owners, all rights reserved.
