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

- `.github/workflows/deploy.yml` (`Build, Test & Deploy`) — runs Vitest unit/data tests, typechecks & builds, and executes Playwright E2E tests (desktop & mobile) on every pull request and push to `main`, deploying `dist/` to **GitHub Pages** on `main` pushes. In your repository settings, enable **Settings → Pages → Source: GitHub Actions**.
- `.github/workflows/sync-sketchbook.yml` — runs `npm run sync:sketchbook` on the 1st of each month (and via manual dispatch), runs all tests, opens a pull request against `main`, and enables auto-merge when new posts are found. Add a repo-scoped fine-grained PAT named `SKETCHBOOK_SYNC_TOKEN` (`Contents: Write`, `Pull requests: Write`) in **Settings → Secrets and variables → Actions** so Sketchbook PRs automatically trigger `build-and-test` and auto-merge.
- `.github/workflows/auto-merge.yml` — enables squash auto-merge for `dependabot[bot]` PRs once `build-and-test` passes (PRs from other authors are never auto-merged).
- `.github/dependabot.yml` — keeps pinned GitHub Actions and npm dependencies updated monthly.
