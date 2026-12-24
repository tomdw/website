#!/usr/bin/env node
/**
 * Post-build prerender & SEO artifact generator:
 * - Builds src/entry-server.tsx with the production Vite config (matching base: './')
 * - Injects static pre-rendered React HTML into dist/index.html for zero-JS crawlers & AI agents
 * - Injects canonical, Open Graph, Twitter summary card, llms.txt alternate, and JSON-LD head tags
 * - Emits dist/llms.txt, dist/robots.txt, and dist/sitemap.xml from src/data/content.ts
 */

import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build as viteBuild } from 'vite'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')
const DIST_DIR = join(ROOT, 'dist')
const DIST_HTML_PATH = join(DIST_DIR, 'index.html')

async function main() {
  const ssrOutDir = join(ROOT, 'node_modules', '.vite-ssr-prerender')

  try {
    await viteBuild({
      root: ROOT,
      logLevel: 'silent',
      define: {
        'import.meta.env.BASE_URL': JSON.stringify('./'),
      },
      build: {
        ssr: resolve(ROOT, 'src/entry-server.tsx'),
        outDir: ssrOutDir,
        emptyOutDir: true,
        copyPublicDir: false,
      },
    })

    const entryFile = readdirSync(ssrOutDir).find((name) =>
      /^entry-server\.(m?js|cjs)$/.test(name),
    )
    if (!entryFile) {
      throw new Error(`Could not locate built SSR entry in ${ssrOutDir}`)
    }

    const { renderApp, buildSeoArtifacts } = await import(
      pathToFileURL(join(ssrOutDir, entryFile)).href
    )

    const appHtml = renderApp()
    if (/(?:src|srcSet|href)="\/[^/]/.test(appHtml)) {
      throw new Error(
        'Prerendered HTML contains root-relative asset paths (expected subpath-safe ./ paths).',
      )
    }
    const { headTags, llmsTxt, robotsTxt, sitemapXml } = buildSeoArtifacts()

    let html = readFileSync(DIST_HTML_PATH, 'utf8')

    if (!html.includes('<!--seo-head-->')) {
      throw new Error('dist/index.html is missing the <!--seo-head--> placeholder')
    }
    if (!html.includes('<div id="root"></div>')) {
      throw new Error('dist/index.html is missing <div id="root"></div>')
    }

    html = html.replace('<!--seo-head-->', headTags)
    html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)

    writeFileSync(DIST_HTML_PATH, html, 'utf8')
    writeFileSync(join(DIST_DIR, 'llms.txt'), llmsTxt, 'utf8')
    writeFileSync(join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8')
    writeFileSync(join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8')

    console.log(
      `Prerendered dist/index.html (${Buffer.byteLength(html)} bytes) and generated llms.txt, robots.txt, and sitemap.xml`,
    )
  } finally {
    rmSync(ssrOutDir, { recursive: true, force: true })
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
