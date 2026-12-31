# Nepal Tech Policy Guide

An open-source, bilingual (**English** and **Nepali**) web application for discovering, reading, and verifying technology and digital governance policies in Nepal.

Live site (GitHub Pages): **https://itsmelaxman.github.io/nepal-tech-policy/**

---

## Features

- **Bilingual Catalog (`EN` / `NE`):** Browse policy documents, topic guides, and reform commitments in English and Nepali (`/`, `/ne/...`).
- **Search & Topic Filtering:** Filter documents by topic, status, and keyword via client-side search hooks.
- **Document Reader & PDF Preview:** Dedicated document pages with source attribution, review notes, and external PDF links.
- **Offline-Ready PWA:** Service worker caches the homepage and saved policy pages for offline reading.
- **Static Export & SEO:** Generates static pages (`pages-dist/`), OpenGraph social cards, `sitemap.xml`, `robots.txt`, and `llms.txt`.
- **Automated Source Verification:** Scheduled and push-triggered link-checking and review-queue generation.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router, Static Export for GitHub Pages)
- **UI:** React 19, TypeScript, Tailwind CSS, Lucide React, Mukta (`next/font/google`)
- **Runtime:** Node.js `>= 26`
- **Testing & Quality:** Node native test runner (`node --test`), ESLint, TypeScript (`tsc --noEmit`)

---

## Getting Started

```bash
# 1. Install dependencies
npm ci

# 2. Start local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Generate social cards and start Next.js dev server |
| `npm run build` | Build standard Next.js production bundle |
| `npm run build:pages` | Build static GitHub Pages bundle into `pages-dist/` |
| `npm test` | Run catalog & data integrity unit tests (`scripts/catalog.test.mjs`) |
| `npm run lint` | Run ESLint across `src` and `scripts` |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run check:links` | Verify external publisher URLs and write `link-report.json` |
| `npm run review:queue` | Group pending document reviews into `review-queue.json` |
| `npm run security:audit` | Run `npm audit --audit-level=moderate` |

---

## Project Structure

```text
nepal-tech-policy/
├── .github/workflows/
│   ├── pages.yml          # Auto build & deploy to GitHub Pages on push to main
│   └── links.yml          # Link & review-queue checks on data changes / weekly cron
├── public/                # Static assets & generated social cards
├── scripts/               # Build, social-card, link-check, and unit test scripts
├── src/
│   ├── app/               # Next.js App Router pages (EN/NE routes, sitemap, robots, llms.txt)
│   ├── components/        # Reusable UI and policy reader components
│   ├── data/              # Structured policy catalog, reviews, agenda & commitments JSON
│   ├── hooks/             # Filter and local reading-collection hooks
│   ├── i18n/              # English & Nepali translations
│   └── lib/               # Search, catalog, and review utilities
├── PAGES.md               # GitHub Pages static build notes
└── package.json
```

---

## Deployment & CI/CD (GitHub Pages)

1. In your GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Pushing to `main` automatically triggers [`.github/workflows/pages.yml`](.github/workflows/pages.yml), which runs `npm test`, `npm run lint`, `npm run build:pages`, and deploys `pages-dist/` to GitHub Pages.
3. Updating `src/data/**` (or the weekly Monday `02:00 UTC` schedule) runs [`.github/workflows/links.yml`](.github/workflows/links.yml) to verify publisher URLs and upload `source-review` artifacts.

---

## Data & Attribution

- Policy records in `src/data/policies.json` reference public publisher websites. Always verify current legal/enforcement status directly from the official issuing institution.
- Saved reading lists and history are stored locally in the user's browser (`localStorage`).
