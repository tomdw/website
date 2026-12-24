# Tom De Wolf — Personal Website

Personal website and sketchbook gallery for **Tom De Wolf**, built with Vite, React, TypeScript, and Tailwind CSS v4.

## Development

Requires Node.js 24+.

```bash
npm install
npm run dev
```

Build and test:

```bash
npm test
npm run build
npm run test:e2e
```

## Updating Content

- **Bio, talks, writing, links, and Sketchbook intro**: edit `src/data/content.ts`.
- **Hero portrait**: replace `public/tom-de-wolf.png`.
- **Sketchbook Instagram gallery** (`#/sketchbook`): run the zero-dependency Chrome sync script to pull the latest public posts from `@tom_dewolf` in reverse-chronological order into `src/data/sketchbook-posts.json`:

```bash
npm run sync:sketchbook
```

## GitHub Actions

- `.github/workflows/ci.yml` — runs on every push to `main` and pull request (including Dependabot PRs) to run Vitest unit/data tests, typecheck & build, and execute Playwright E2E tests at desktop and mobile viewports.
- `.github/workflows/deploy.yml` — builds and deploys `dist/` to **GitHub Pages** on pushes to `main` (and after monthly Sketchbook sync runs). In your repository settings, enable **Settings → Pages → Source: GitHub Actions**.
- `.github/workflows/sync-sketchbook.yml` — runs `npm run sync:sketchbook` on the 1st of each month (and via manual dispatch) and commits new posts when found.
- `.github/dependabot.yml` — keeps pinned GitHub Actions and npm dependencies updated monthly.
