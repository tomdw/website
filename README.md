# Tom De Wolf — Personal Website

Personal website and sketchbook gallery for **Tom De Wolf** — live at **[https://www.tomdewolf.be/](https://www.tomdewolf.be/)**, built with Vite, React, TypeScript, and Tailwind CSS v4.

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

- **Site URL, SEO metadata, bio, talks, writing, links, and Sketchbook intro**: edit `src/data/content.ts`. Running `npm run build` automatically pre-renders `dist/index.html` and regenerates JSON-LD, Open Graph tags, `dist/llms.txt`, `dist/robots.txt`, and `dist/sitemap.xml` from `SITE` and `content.ts`.
- **Hero portrait**: replace `public/tom-de-wolf.png` (and regenerate `public/tom-de-wolf.webp` / `public/og-card.png`).
- **Sketchbook Instagram gallery** (`#/sketchbook`): run the zero-dependency Chrome sync script locally (Instagram login-gates cloud/datacenter IPs) to pull the latest public posts from `@tom_dewolf` in reverse-chronological order into `src/data/sketchbook-posts.json`:

```bash
npm run sync:sketchbook
```

## GitHub Actions

- `.github/workflows/pr.yml` (`PR Checks`) — runs `build-and-test` (Vitest unit/data tests, typecheck & build, and Playwright desktop & mobile E2E tests) on every pull request with zero skipped deploy jobs.
- `.github/workflows/deploy.yml` (`Build, Test & Deploy`) — runs `build-and-test` and deploys `dist/` to **GitHub Pages** (`https://www.tomdewolf.be/`) on pushes to `main` (and manual dispatch).
- **Custom domain & DNS**: `www.tomdewolf.be` points to `tomdw.github.io` via `CNAME` with HTTPS enforced on GitHub Pages. The apex domain (`tomdewolf.be`) stays on the domain host to preserve domain email hosting and `301`-redirect `https://tomdewolf.be/` to `https://www.tomdewolf.be/`.
- `.github/workflows/auto-merge.yml` — triggered via `workflow_run` after `PR Checks` succeeds on a `dependabot/**` branch, squash-merging Dependabot PRs automatically while keeping PRs from other authors manual.
- `.github/workflows/remind-sketchbook-sync.yml` — opens a monthly GitHub Issue assigned to `@tomdw` on the 1st of each month (skipping if one is already open) reminding you to run `npm run sync:sketchbook` locally.
- `.github/dependabot.yml` — keeps pinned GitHub Actions and npm dependencies updated monthly (grouping the Vite toolchain together to avoid peer-dependency conflicts).
