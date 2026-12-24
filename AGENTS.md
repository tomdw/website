# AGENTS.md

Guidelines for working on Tom De Wolf's personal website (**https://www.tomdewolf.be/**). Every rule below captures an explicit design or content decision from the owner; inspect `package.json`, `src/index.css`, `src/data/content.ts`, and `src/data/seo.ts` directly for toolchain, tokens, SEO generation, and current entries.

## Brief & Scope

- **Purpose**: Single-page, English-only, purely static personal website for **Tom De Wolf** as an independent professional hub.
- **Positioning**: Lead with Tom's independent profile (PhD in Multi-Agent Systems from KU Leuven, `martinFowler.com` author — always styled `martinFowler.com` in display copy, Data Mesh & Platform Engineering architect, Bitol TSC member — always styled `Bitol` except in `bitol.io`, Data Mesh Learning MVP, Data Mesh Live host, Data Mesh Belgium founder) with only a subtle, non-branded mention of his day role at ACA Group.
- **Section structure**: Keep the main page focused on three sections anchored from a minimal sticky top bar — **Hero & intro**, **Talks & writing** (featured spread + filterable archive), and **Elsewhere** (curated social/profile links only; leave out email addresses, contact forms, and X/Twitter). A subtle separated **Sketchbook** link (`#/sketchbook`) in the top nav routes to a second gallery page showcasing Tom's cartoon drawing hobby via official Instagram post embeds (`src/data/sketchbook-posts.json`, synced in reverse-chronological order via `npm run sync:sketchbook`, linking to `@tom_dewolf`).

## Visual System

- **Monograph palette (light mode only)**: Use pure gallery white (`#FFFFFF`) as the primary reading canvas, broken up architecturally by full-bleed **midnight navy** (`#141D2F`, sampled from Tom's portrait sweater) in three anchor zones: the stewardship band directly beneath the hero portrait, the full-bleed **Talks & writing** featured exhibition band (`1 + 2` lead spread + `3`-column cinema strip), and the closing `Elsewhere` section. Reserve **cobalt** (`#1438D6` on white, `#7AA2FF` on navy) for active states, focus rings, and interactive links.
- **Typography**: Pair `Newsreader` (optical serif) for display headlines and work titles with `Hanken Grotesk` (`tabular-nums`) for prose, navigation, years, and counts. Set headings in sentence case without eyebrow labels, align metadata in clean spatial columns rather than middle-dot strings, and keep headlines uniform without single-word accent styling.
- **Portrait**: `public/tom-de-wolf.webp` (with `public/tom-de-wolf.png` fallback via `<picture>`) renders as an unrounded `4:5` hairline-framed exhibition print (`border-rule border-b-0`) resting flush on the midnight-navy stewardship band. Keep the crisp frame rather than feathering edges, as the studio backdrop is slightly warmer than pure `#FFFFFF`.
- **Motion**: Limit non-user-triggered animation to the single opening hero entrance. Use responsive state transitions for user actions (sliding archive tab underline, link and thumbnail hover states), honoring `prefers-reduced-motion`.

## Content & Media Rules

- **Single source of truth & SEO**: Maintain `SITE`, bio copy, stewardship items, works, links, and Sketchbook intro in `src/data/content.ts`. Build-time SSR pre-rendering (`scripts/prerender.mjs`) and `src/data/seo.ts` derive pre-rendered HTML, canonical/Open Graph tags (`public/og-card.png`), `schema.org` JSON-LD, `dist/llms.txt`, `dist/robots.txt`, and `dist/sitemap.xml` from `content.ts`. Keep local `public/` asset references subpath-safe (`./`) in prerendered HTML, and verify every external URL and thumbnail live before adding it.
- **Ordering & categories**: Keep `WORKS` strictly **reverse-chronological** (year and month descending) across `Talk`, `Writing`, `Podcast`, `Community`, `Award`, and `Paper`. Featured items use `featured: 'lead' | 'secondary' | 'grid'` (1 flagship lead card with footer link + 2 right-column secondary + 3-column cinema strip inside the full-bleed midnight-navy exhibition band). Display each year once per year group with a subtle stacked 3-letter month beneath it (and muted 3-letter months on subsequent rows), show always-visible inline 16:9 micro-thumbnails in archive rows, and show the latest 12 items by default in `All` behind a `Show all` toggle.
- **Thumbnails**:
  - Use real verified media on featured cards and inline archive micro-thumbnails: YouTube `maxresdefault.jpg` (falling back to `hqdefault.jpg`) for video talks, and real diagrams or event photos for essays and community highlights.
  - Use `https://www.martinfowler.com/articles/data-product-platform-nav/card.png` full-bleed on the `martinFowler.com` lead card (per owner preference).
  - Place video play badges in the **top-right** corner (`right-3 top-3`) so they clear bottom-left speaker names and conference logos.
  - For ACA Group HubSpot images, serve resized URLs (`/hs-fs/hubfs/...?width=640`, or `900` for featured) and prefer full event/group photos from the article body over generic cover graphics.
- **Curation & ACA News**: When pulling from `https://acagroup.be/en/news?tags=data-mesh`, check paginated pages via `&page=2`, `&page=3`, etc. Prefer direct YouTube/publication links for talks and podcasts, and add ACA news items for distinct community milestones, meetups, and awards rather than duplicating existing talks.

## Verification & Workflow

- `main` is protected by a GitHub ruleset requiring pull requests and a passing `build-and-test` check; make changes on a feature branch and open a PR rather than pushing directly to `main`.
- Run `npm test` (Vitest), `npm run build` (`tsc -b && vite build && node scripts/prerender.mjs`), and `npm run test:e2e` (Playwright desktop & mobile) after changes and confirm zero errors.
- After visual, layout, or media changes, also verify the rendered page in Chrome DevTools at desktop (`1440×900`) and mobile (`390×844`) with zero console errors, confirming every newly added image loads with non-zero dimensions.
