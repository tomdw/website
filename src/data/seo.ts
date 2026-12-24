import { PROFILE, SITE, SKETCHBOOK, SOCIAL_LINKS, WORKS, type WorkCategory } from './content'

function escapeHtmlAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function escapeXml(value: string): string {
  return escapeHtmlAttr(value).replaceAll("'", '&apos;')
}

function absoluteUrl(path: string): string {
  return new URL(path.replace(/^\.?\//, ''), SITE.url).href
}

export function buildJsonLd() {
  const personId = `${SITE.url}#person`
  const websiteId = `${SITE.url}#website`
  const pageId = `${SITE.url}#profile-page`
  const portraitUrl = absoluteUrl('tom-de-wolf.png')

  const personalProfileHosts = new Set([
    'www.linkedin.com',
    'github.com',
    'scholar.google.com',
    'www.devoxx.com',
  ])
  const sameAs = [
    ...SOCIAL_LINKS.filter((link) => personalProfileHosts.has(new URL(link.url).hostname)).map(
      (link) => link.url,
    ),
    SKETCHBOOK.instagramUrl,
  ]

  const featuredWorks = WORKS.filter((work) => work.featured).map((work) => ({
    '@type': work.category === 'Writing' || work.category === 'Paper' ? 'Article' : 'CreativeWork',
    name: work.title,
    url: work.url,
    datePublished: String(work.year),
    publisher: {
      '@type': 'Organization',
      name: work.venue,
    },
  }))

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: SITE.url,
        name: SITE.title,
        description: SITE.description,
        inLanguage: 'en',
        author: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': pageId,
        url: SITE.url,
        name: SITE.title,
        description: SITE.description,
        inLanguage: 'en',
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: PROFILE.name,
        url: SITE.url,
        image: portraitUrl,
        description: PROFILE.headline,
        jobTitle: 'Systems Architect, Researcher & Author',
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'KU Leuven',
          sameAs: 'https://www.kuleuven.be/',
        },
        worksFor: {
          '@type': 'Organization',
          name: 'ACA Group',
          url: 'https://www.acagroup.be/',
        },
        memberOf: [
          {
            '@type': 'Organization',
            name: 'Bitol Technical Steering Committee',
            url: 'https://bitol.io/',
          },
          {
            '@type': 'Organization',
            name: 'Data Mesh Live',
            url: 'https://datameshlive.com/',
          },
          {
            '@type': 'Organization',
            name: 'Data Mesh Belgium',
            url: 'https://www.meetup.com/data-mesh-belgium/',
          },
        ],
        award: [
          ...WORKS.filter((work) => work.category === 'Award').map((work) => work.title),
          'Data Mesh Learning MVP (2024)',
        ],
        knowsAbout: [...SITE.knowsAbout],
        sameAs,
        mainEntityOfPage: { '@id': pageId },
        subjectOf: featuredWorks,
      },
    ],
  }
}

export function buildSeoHeadTags(): string {
  const ogImageUrl = absoluteUrl(SITE.ogImagePath)
  const jsonLd = JSON.stringify(buildJsonLd()).replaceAll('<', '\\u003c')

  return [
    `<link rel="canonical" href="${escapeHtmlAttr(SITE.url)}" />`,
    `<link rel="alternate" type="text/markdown" href="./llms.txt" title="LLM-friendly profile of ${escapeHtmlAttr(PROFILE.name)}" />`,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:locale" content="${escapeHtmlAttr(SITE.locale)}" />`,
    `<meta property="og:site_name" content="${escapeHtmlAttr(PROFILE.name)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(SITE.url)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(SITE.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(SITE.description)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
    `<meta property="og:image:width" content="${SITE.ogImageWidth}" />`,
    `<meta property="og:image:height" content="${SITE.ogImageHeight}" />`,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(SITE.ogImageAlt)}" />`,
    `<meta property="profile:first_name" content="Tom" />`,
    `<meta property="profile:last_name" content="De Wolf" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(SITE.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(SITE.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtmlAttr(SITE.ogImageAlt)}" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ')
}

export function buildLlmsTxt(): string {
  const categoryOrder: WorkCategory[] = [
    'Writing',
    'Talk',
    'Podcast',
    'Award',
    'Community',
    'Paper',
  ]
  const categoryHeadings: Record<WorkCategory, string> = {
    Writing: 'Writing',
    Talk: 'Talks',
    Podcast: 'Podcasts',
    Award: 'Awards & Recognition',
    Community: 'Community & Events',
    Paper: 'Academic Papers',
  }

  const lines: string[] = [
    `# ${PROFILE.name}`,
    '',
    `> ${PROFILE.headline}`,
    '',
    `Canonical website: ${SITE.url}`,
    '',
    '## About',
    '',
    ...PROFILE.bio.flatMap((paragraph) => [paragraph, '']),
    '## Roles & Community Stewardship',
    '',
    ...PROFILE.stewardship.map((item) => `- **${item.role}** — ${item.organization}`),
    '',
    '## Areas of Expertise',
    '',
    `- ${SITE.knowsAbout.join(', ')}`,
    '',
    '## Featured Work',
    '',
    ...WORKS.filter((work) => work.featured).map(
      (work) =>
        `- [${work.title}](${work.url}) — ${work.venue} (${work.dateLabel}, ${work.category})${
          work.summary ? ` — ${work.summary}` : ''
        }`,
    ),
    '',
    '## Complete Talks, Writing & Publications Archive',
    '',
  ]

  for (const category of categoryOrder) {
    const items = WORKS.filter((work) => work.category === category)
    if (items.length === 0) continue
    lines.push(`### ${categoryHeadings[category]}`, '')
    for (const item of items) {
      lines.push(`- [${item.title}](${item.url}) — ${item.venue} (${item.dateLabel})`)
    }
    lines.push('')
  }

  lines.push(
    '## Elsewhere',
    '',
    ...SOCIAL_LINKS.map((link) => `- [${link.name}](${link.url}) — ${link.context}`),
    '',
    '## Sketchbook',
    '',
    `${SKETCHBOOK.tagline}`,
    '',
    `- Gallery: ${SITE.url}#/sketchbook (${SKETCHBOOK.posts.length} archived cartoons)`,
    `- Instagram (${SKETCHBOOK.instagramHandle}): ${SKETCHBOOK.instagramUrl}`,
    '',
  )

  return lines.join('\n')
}

export function buildRobotsTxt(): string {
  return [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${absoluteUrl('sitemap.xml')}`,
    `# LLM-friendly Markdown profile: ${absoluteUrl('llms.txt')}`,
    '',
  ].join('\n')
}

export function buildSitemapXml(lastModDate = new Date().toISOString().slice(0, 10)): string {
  const urls = [
    { loc: SITE.url, priority: '1.0' },
    { loc: absoluteUrl('llms.txt'), priority: '0.6' },
  ]

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      (entry) =>
        `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${escapeXml(
          lastModDate,
        )}</lastmod>\n    <priority>${entry.priority}</priority>\n  </url>`,
    ),
    '</urlset>',
    '',
  ].join('\n')
}
