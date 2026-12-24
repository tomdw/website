import { expect, test } from '@playwright/test'

test('main page renders cleanly with local assets and zero errors', async ({ page }) => {
  const pageErrors: Error[] = []
  const localConsoleErrors: string[] = []

  page.on('pageerror', (err) => pageErrors.push(err))
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const text = msg.text()
      if (text.includes('127.0.0.1') || !text.includes('Failed to load resource')) {
        localConsoleErrors.push(text)
      }
    }
  })

  await page.goto('/')

  // Hero & stewardship band
  await expect(page.getByRole('heading', { level: 1, name: 'Tom De Wolf' })).toBeVisible()
  await expect(page.getByText('Speaker', { exact: true })).toBeVisible()
  await expect(page.getByText('martinFowler.com').first()).toBeVisible()

  // Local hero portrait loads with non-zero dimensions
  const portrait = page.getByAltText('Portrait of Tom De Wolf')
  await expect(portrait).toBeVisible()
  await expect
    .poll(() => portrait.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0))
    .toBe(true)

  // Favicon and Apple touch icon assets resolve cleanly
  const iconHrefs = await page
    .locator('head link[rel="icon"], head link[rel="apple-touch-icon"]')
    .evaluateAll((links) => links.map((l) => (l as HTMLLinkElement).href))
  expect(iconHrefs.length).toBeGreaterThanOrEqual(3)
  for (const href of iconHrefs) {
    const res = await page.request.get(href)
    expect(res.status(), `icon ${href}`).toBe(200)
  }

  // Featured exhibition cards (1 lead + 2 secondary + 3 cinema grid)
  await expect(page.locator('#talks-writing article')).toHaveCount(6)

  // Elsewhere section
  await expect(page.getByRole('heading', { level: 2, name: 'Elsewhere' })).toBeVisible()
  await expect(page.getByRole('link', { name: /Bitol/ })).toBeVisible()

  expect(pageErrors).toEqual([])
  expect(localConsoleErrors).toEqual([])
})

test('archive filters, Show all toggle, and local meetup photo work', async ({ page }) => {
  await page.goto('/')

  const rows = page.locator('ul[role="tabpanel"] > li')
  await expect(rows).toHaveCount(12)

  // Meetup #8 local photo loads cleanly
  const meetup8Img = page.locator('img[src*="meetup-8-hasselt.jpg"]').first()
  await meetup8Img.scrollIntoViewIfNeeded()
  await expect
    .poll(() => meetup8Img.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0))
    .toBe(true)

  // Filter: Awards
  await page.getByRole('tab', { name: /Awards/ }).click()
  await expect(rows).toHaveCount(2)
  await expect(page.getByText('Digital Society Award 2025 in Innovation').last()).toBeVisible()

  // Filter: Papers (no PDF placeholder rendered)
  await page.getByRole('tab', { name: /Papers/ }).click()
  await expect(rows).toHaveCount(2)
  await expect(page.locator('ul[role="tabpanel"]').getByText('PDF', { exact: true })).toHaveCount(0)

  // Back to All -> expand all items and verify count matches the All tab badge
  const allTab = page.getByRole('tab', { name: /^All\s*\d+/ })
  const totalCount = Number((await allTab.innerText()).match(/\d+/)?.[0])
  expect(totalCount).toBeGreaterThan(12)

  await allTab.click()
  await page.getByRole('button', { name: new RegExp(`Show all ${totalCount} items`) }).click()
  await expect(rows).toHaveCount(totalCount)
})

test('sketchbook route renders header, Instagram link, and paginated embeds', async ({ page }) => {
  const pageErrors: Error[] = []
  page.on('pageerror', (err) => pageErrors.push(err))

  await page.goto('/#/sketchbook')

  await expect(page.getByRole('heading', { level: 1, name: 'Sketchbook' })).toBeVisible()
  await expect(page.getByRole('link', { name: /@tom_dewolf/ }).first()).toBeVisible()

  const embeds = page.locator('blockquote.instagram-media, iframe.instagram-media')
  await expect(embeds).toHaveCount(9)

  await page.getByRole('button', { name: /Load \d+ more drawings/ }).click()
  await expect(embeds).toHaveCount(18)

  expect(pageErrors).toEqual([])
})

test('prerendered HTML, SEO metadata, llms.txt, and optimized assets are served cleanly', async ({
  request,
}) => {
  // Raw HTML without JS must already contain prerendered content + JSON-LD + Open Graph
  const htmlRes = await request.get('/')
  expect(htmlRes.status()).toBe(200)
  const html = await htmlRes.text()
  expect(html).toContain('Tom De Wolf')
  expect(html).toContain('Data Product Platform Navigator')
  expect(html).toContain('https://www.googletagmanager.com/gtm.js?id=GTM-PZBW94Z5')
  expect(html).toContain('application/ld+json')
  expect(html).toContain('rel="canonical"')
  expect(html).toContain('property="og:image"')
  expect(html).toContain('srcSet="./tom-de-wolf.webp"')
  expect(html).toContain('src="./tom-de-wolf.png"')
  expect(html).toContain('src="./meetup-8-hasselt.jpg"')
  // Ensure no subpath-breaking root-relative asset paths exist in prerendered HTML
  expect(html).not.toMatch(/(?:src|srcSet|href)="\/[^/]/)

  // Machine-readable SEO / Agent SEO files & optimized media
  for (const path of ['/llms.txt', '/robots.txt', '/sitemap.xml', '/og-card.png', '/tom-de-wolf.webp']) {
    const res = await request.get(path)
    expect(res.status(), path).toBe(200)
  }

  const llmsTxt = await (await request.get('/llms.txt')).text()
  expect(llmsTxt).toContain('# Tom De Wolf')
  expect(llmsTxt).toContain('martinFowler.com')
  expect(llmsTxt).toContain('Bitol')
})
