import sketchbookPosts from './sketchbook-posts.json'

export type WorkCategory = 'Talk' | 'Writing' | 'Podcast' | 'Community' | 'Award' | 'Paper'
export type MediaKind = 'video' | 'diagram' | 'article' | 'photo' | 'podcast'

export interface WorkItem {
  id: string
  title: string
  venue: string
  year: number
  dateLabel: string
  category: WorkCategory
  url: string
  thumbnail?: string
  mediaKind?: MediaKind
  preserveAspect?: boolean
  summary?: string
  featured?: 'lead' | 'secondary' | 'grid'
}

export interface SocialLink {
  name: string
  context: string
  url: string
}

export interface StewardshipRole {
  role: string
  organization: string
}

export const SITE = {
  /**
   * Canonical site URL (always with trailing slash).
   * When moving to a custom domain (e.g. https://tomdewolf.be/), update this single line
   * and rebuild: canonical URL, Open Graph tags, JSON-LD, sitemap.xml, robots.txt,
   * and llms.txt all derive from this value automatically.
   */
  url: 'https://tomdw.github.io/website/',
  title: 'Tom De Wolf — Systems Architect, Researcher & Author',
  description:
    'Tom De Wolf — Systems architect, PhD in Multi-Agent Systems, martinFowler.com author, Bitol TSC member, and speaker on data product platforms, Agentic AI, Data Mesh, Platform Engineering, and open data standards.',
  locale: 'en_US',
  themeColor: '#141D2F',
  ogImagePath: 'og-card.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Tom De Wolf — Systems Architect, Researcher & Author',
  knowsAbout: [
    'Data Mesh',
    'Data Product Platforms',
    'Platform Engineering',
    'Agentic AI',
    'Multi-Agent Systems',
    'Domain-Driven Design',
    'Data Contracts',
    'Open Data Contract Standard (ODCS)',
    'Open Data Product Standard (ODPS)',
    'Evolutionary Architecture',
  ],
} as const

export const PROFILE = {
  name: 'Tom De Wolf',
  headline:
    'Architecting self-service data product platforms, agentic systems, and evolutionary software.',
  bio: [
    'I hold a PhD in Computer Science from KU Leuven, where I researched emergence and self-organization in decentralized multi-agent systems. Today I engineer and architect systems at the intersection of Agentic AI, Platform Engineering, Domain-Driven Design, Data Mesh, Data Products and Data Contracts.',
    'My writing appears on martinFowler.com and I speak regularly at international software, platform and data conferences. Outside my day role as Architect and Innovation Lead at ACA Group, I serve on the Bitol Technical Steering Committee, co-organize Data Mesh Live, and host the Data Mesh Belgium community.',
  ],
  stewardship: [
    { role: 'Technical Steering Committee', organization: 'Bitol (ODCS & ODPS)' },
    { role: 'Host & Program Lead', organization: 'Data Mesh Live' },
    { role: 'Founder & Host', organization: 'Data Mesh Belgium' },
    { role: 'Data Mesh Learning MVP', organization: 'Recognized 2024' },
    { role: 'Speaker', organization: 'Software, Platform & Data' },
  ] satisfies StewardshipRole[],
}

export const WORKS: WorkItem[] = [
  {
    id: 'fowler-platform-navigator',
    title:
      'The Data Product Platform Navigator: Guiding Your Data Mesh Journey using the Platform Engineering Maturity Model',
    venue: 'martinFowler.com',
    year: 2026,
    dateLabel: 'November 2026',
    category: 'Writing',
    url: 'https://www.martinfowler.com/articles/data-product-platform-nav.html',
    thumbnail:
      'https://www.martinfowler.com/articles/data-product-platform-nav/card.png',
    mediaKind: 'article',
    summary:
      'A structured compass for building self-service data product platforms. Maps CNCF platform engineering maturity onto concrete Data Mesh capabilities so teams evolve incrementally without over-engineering.',
    featured: 'lead',
  },
  {
    id: 'dmb-meetup-8',
    title: 'Data Mesh Belgium Meetup #8 - AI Guardrails and Computational Governance',
    venue: 'Data Mesh Belgium, Hasselt',
    year: 2026,
    dateLabel: 'October 2026',
    category: 'Community',
    url: 'https://www.meetup.com/data-mesh-belgium/events/315988742/',
    thumbnail: `${import.meta.env.BASE_URL}meetup-8-hasselt.jpg`,
    mediaKind: 'photo',
    preserveAspect: true,
  },
  {
    id: 'poa-summit-2026-split-merge',
    title: 'Split or Merge? Scoping Data Products with Domain Driven Design',
    venue: 'POA Summit, Antwerp Management School',
    year: 2026,
    dateLabel: 'September 2026',
    category: 'Talk',
    url: 'https://acagroup.be/en/news/split-or-merge-tom-de-wolf-on-scoping-data-products-at-the-poa-summit-1',
    thumbnail:
      'https://acagroup.be/hs-fs/hubfs/news/poa-summit-2026/POA-Summit-2026-Tom-De-Wolf-Split-or-Merge.jpeg?width=900&name=POA-Summit-2026-Tom-De-Wolf-Split-or-Merge.jpeg',
    mediaKind: 'photo',
    featured: 'secondary',
  },
  {
    id: 'dml-2026-recap',
    title: 'Data Mesh Live 2026: from principles to practice',
    venue: 'Data Mesh Live, Antwerp',
    year: 2026,
    dateLabel: 'July 2026',
    category: 'Community',
    url: 'https://acagroup.be/en/news/data-mesh-live-2026',
    thumbnail: 'https://acagroup.be/hs-fs/hubfs/hubspot%20covers%20(5).png?width=640',
    mediaKind: 'photo',
  },
  {
    id: 'dml-2026-platform-navigator',
    title:
      'The Platform Navigator: Guiding your Data Mesh Journey using the Platform Engineering Maturity Model',
    venue: 'Data Mesh Live, Antwerp',
    year: 2026,
    dateLabel: 'June 2026',
    category: 'Talk',
    url: 'https://www.youtube.com/watch?v=fOjWN1jU9R0',
    thumbnail: 'https://img.youtube.com/vi/fOjWN1jU9R0/maxresdefault.jpg',
    mediaKind: 'video',
  },
  {
    id: 'dmb-meetup-7',
    title: 'Data Mesh Belgium Meetup #7 - From Open Standards to Practical Data Products',
    venue: 'Data Mesh Belgium, Leuven',
    year: 2026,
    dateLabel: 'April 2026',
    category: 'Community',
    url: 'https://acagroup.be/en/news/data-mesh-belgium-meetup-7-from-open-standards-to-practical-data-products',
    thumbnail: 'https://acagroup.be/hs-fs/hubfs/DataMeshMeetup%20%237_4.jpg?width=640',
    mediaKind: 'photo',
  },
  {
    id: 'digital-society-award-2025',
    title: 'Digital Society Award 2025 in Innovation',
    venue: 'Agoria Digital Society Awards (Data Mesh Platform for Cultural Sector)',
    year: 2025,
    dateLabel: 'December 2025',
    category: 'Award',
    url: 'https://acagroup.be/en/news/a-digital-society-award-2025-in-innovation-for-the-data-driven-uitwisselingsplatform',
    thumbnail:
      'https://acagroup.be/hs-fs/hubfs/digital%20society%20award%202025.jpg?width=900&name=digital%20society%20award%202025.jpg',
    mediaKind: 'photo',
    featured: 'secondary',
  },
  {
    id: 'dmb-meetup-6',
    title: 'Data Mesh Belgium Meetup #6 - From Bottlenecks to Data Products',
    venue: 'Data Mesh Belgium',
    year: 2025,
    dateLabel: 'November 2025',
    category: 'Community',
    url: 'https://acagroup.be/en/news/from-bottlenecks-to-data-products-highlights-from-the-6th-data-mesh-belgium-meetup',
    thumbnail: 'https://acagroup.be/hs-fs/hubfs/data%20mesh%20live%202025.jpg?width=640',
    mediaKind: 'photo',
  },
  {
    id: 'dml-2025-reflections',
    title: 'Data Mesh Live 2025: reflections & takeaways on real Data Mesh conversations',
    venue: 'Data Mesh Live, Antwerp',
    year: 2025,
    dateLabel: 'June 2025',
    category: 'Community',
    url: 'https://acagroup.be/en/news/data-mesh-live-meetup-reflections-takeaways-on-real-data-mesh-conversations',
    thumbnail: 'https://acagroup.be/hs-fs/hubfs/data%20mesh%20live%202025.png?width=640',
    mediaKind: 'photo',
  },
  {
    id: 'dml-2025-opening',
    title: 'Opening remarks with Zhamak Dehghani',
    venue: 'Data Mesh Live, Antwerp',
    year: 2025,
    dateLabel: 'June 2025',
    category: 'Talk',
    url: 'https://www.youtube.com/watch?v=507_SnaLiBs',
    thumbnail: 'https://img.youtube.com/vi/507_SnaLiBs/maxresdefault.jpg',
    mediaKind: 'video',
    featured: 'grid',
  },
  {
    id: 'dmb-meetup-5',
    title: 'Data Mesh Belgium Meetup #5 - Inter-Organizational Sharing and Strategy First',
    venue: 'Data Mesh Belgium, Antwerp',
    year: 2025,
    dateLabel: 'June 2025',
    category: 'Community',
    url: 'https://acagroup.be/en/news/data-mesh-live-meetup-reflections-takeaways-on-real-data-mesh-conversations',
    thumbnail: 'https://acagroup.be/hs-fs/hubfs/data%20mesh%20live.png?width=640',
    mediaKind: 'photo',
    preserveAspect: true,
  },
  {
    id: 'dip-9-data-mesh-ddd',
    title:
      'Data Mesh meets Domain Driven Design: gathering the community at Data Mesh Live to go beyond the hype',
    venue: 'The Digital Innovation Podcast, Ep. 9 (with Mathias Verraes)',
    year: 2025,
    dateLabel: 'March 2025',
    category: 'Podcast',
    url: 'https://www.youtube.com/watch?v=kjQw4_VlqEY',
    thumbnail: 'https://img.youtube.com/vi/kjQw4_VlqEY/maxresdefault.jpg',
    mediaKind: 'video',
  },
  {
    id: 'dpm-podcast-future-data-mesh',
    title: 'The Future of Data Mesh',
    venue: 'Data Product Management in Action, Ep. 34',
    year: 2025,
    dateLabel: 'February 2025',
    category: 'Podcast',
    url: 'https://www.youtube.com/watch?v=OHqBfQmXF6A',
    thumbnail: 'https://img.youtube.com/vi/OHqBfQmXF6A/maxresdefault.jpg',
    mediaKind: 'video',
    featured: 'grid',
  },
  {
    id: 'aca-composability-data-mesh',
    title: 'Embracing Composability in Data Mesh Platforms',
    venue: 'ACA Group Blog',
    year: 2024,
    dateLabel: 'December 2024',
    category: 'Writing',
    url: 'https://www.acagroup.be/en/blog/embracing-composability-in-data-mesh-platforms',
    thumbnail: 'https://acagroup.be/hs-fs/hubfs/shutterstock_1763508338.jpg?width=640',
    mediaKind: 'article',
  },
  {
    id: 'dmb-meetup-4',
    title: 'Data Mesh Belgium Meetup #4 - Data Reliability and Confidential Computing',
    venue: 'Data Mesh Belgium',
    year: 2024,
    dateLabel: 'November 2024',
    category: 'Community',
    url: 'https://acagroup.be/en/news/recap-of-our-4th-data-mesh-belgium-meetup',
    thumbnail:
      'https://acagroup.be/hs-fs/hubfs/Imported_Blog_Media/1732005985-scherm-afbeelding-2024-11-19-om-09-46-12.png?width=640',
    mediaKind: 'photo',
  },
  {
    id: 'data-mesh-learning-mvp-2024',
    title: 'Recognized as a Data Mesh Learning MVP',
    venue: 'Data Mesh Learning Community',
    year: 2024,
    dateLabel: 'July 2024',
    category: 'Community',
    url: 'https://acagroup.be/en/news/expert-tom-de-wolf-recognized-as-data-mesh-learning-mvp',
    thumbnail:
      'https://acagroup.be/hs-fs/hubfs/imported/png/1720526472-data-mesh-socials.png?width=640',
    mediaKind: 'photo',
  },
  {
    id: 'platformcon-2024-k8s-operators',
    title:
      'Raise the level of abstraction: engineering a platform using Kubernetes Operators',
    venue: 'PlatformCon',
    year: 2024,
    dateLabel: 'June 2024',
    category: 'Talk',
    url: 'https://www.youtube.com/watch?v=InokwRK6XwY',
    thumbnail: 'https://img.youtube.com/vi/InokwRK6XwY/maxresdefault.jpg',
    mediaKind: 'video',
  },
  {
    id: 'dmb-ecosystem-platform',
    title: 'Engineering a Data Mesh Platform for an Ecosystem Across Organisations',
    venue: 'Data Mesh Belgium & Data Mesh Learning',
    year: 2024,
    dateLabel: 'June 2024',
    category: 'Talk',
    url: 'https://www.youtube.com/watch?v=BjulOIR9op8',
    thumbnail: 'https://img.youtube.com/vi/BjulOIR9op8/hqdefault.jpg',
    mediaKind: 'video',
  },
  {
    id: 'dmb-meetup-3',
    title: 'Data Mesh Belgium Meetup #3 - Cloud Platforms, Ecosystems, and Data Contracts',
    venue: 'Data Mesh Belgium, Brussels',
    year: 2024,
    dateLabel: 'June 2024',
    category: 'Community',
    url: 'https://acagroup.be/en/news/data-mesh-belgium-meetup-3-key-takeaways',
    thumbnail:
      'https://acagroup.be/hs-fs/hubfs/Imported_Blog_Media/1718024304-scherm-afbeelding-2024-06-10-om-14-12-41.png?width=640',
    mediaKind: 'photo',
  },
  {
    id: 'voxxed-brussels-2024-operators',
    title: 'Platform Engineering: Raise the Level of Abstraction using Kubernetes Operators',
    venue: 'Voxxed Days Brussels',
    year: 2024,
    dateLabel: 'May 2024',
    category: 'Talk',
    url: 'https://www.youtube.com/watch?v=XDRAukTJMWo',
    thumbnail: 'https://img.youtube.com/vi/XDRAukTJMWo/maxresdefault.jpg',
    mediaKind: 'video',
  },
  {
    id: 'dml-panel-operating-model',
    title: 'Next Generation Data Mesh Operating Model',
    venue: 'Data Mesh Learning Community Panel',
    year: 2024,
    dateLabel: 'May 2024',
    category: 'Talk',
    url: 'https://www.youtube.com/watch?v=AT8Uw8UMHmo',
    thumbnail: 'https://img.youtube.com/vi/AT8Uw8UMHmo/maxresdefault.jpg',
    mediaKind: 'video',
  },
  {
    id: 'zeenea-data-democracy-podcast',
    title: 'Data by Design: A Journey from Software Architecture to Data Mesh Mastery',
    venue: 'The Data Democracy Podcast, Ep. 32',
    year: 2024,
    dateLabel: 'May 2024',
    category: 'Podcast',
    url: 'https://podcast.zeenea.com/episode-32-w-tom-de-wolf-data-by-design-a-journey-from-software-architecture-to-data-mesh-mastery',
    thumbnail:
      'https://image.ausha.co/SGiaL7MquGuuUSsXAwkKYOLJG0jxyHGIhY34R6QH_400x400.jpeg',
    mediaKind: 'podcast',
  },
  {
    id: 'data-mesh-radio-platform-engineering',
    title: 'Platform Engineering for Data Mesh',
    venue: 'Data Mesh Radio',
    year: 2024,
    dateLabel: 'February 2024',
    category: 'Podcast',
    url: 'https://acagroup.be/en/news/data-mesh-radio-platform-engineering-for-data-mesh-by-tom-de-wolf',
    thumbnail:
      'https://acagroup.be/hs-fs/hubfs/Imported_Blog_Media/1707895570-tom-dw-data-mesh-radio.jpg?width=640',
    mediaKind: 'photo',
  },
  {
    id: 'aca-getting-started-data-mesh',
    title: 'How to get started with Data Mesh',
    venue: 'ACA Group Blog',
    year: 2023,
    dateLabel: 'December 2023',
    category: 'Writing',
    url: 'https://www.acagroup.be/en/blog/how-to-get-started-with-data-mesh',
    thumbnail:
      'https://acagroup.be/hs-fs/hubfs/Imported_Blog_Media/1701848381-scherm-afbeelding-2023-12-06-om-08-36-50-1.png?width=640',
    mediaKind: 'diagram',
  },
  {
    id: 'flanders-digital-award-2023',
    title: 'Flanders Digital Award 2023 for Best Digital Transformation Project',
    venue: 'Flanders Digital Awards (Data Mesh Platform for Cultural Sector)',
    year: 2023,
    dateLabel: 'October 2023',
    category: 'Award',
    url: 'https://acagroup.be/en/news/digitaalvlaanderenaward',
    thumbnail:
      'https://acagroup.be/hs-fs/hubfs/Imported_Blog_Media/1698265843-photo-styn-be-for-act-events-29.jpg?width=640',
    mediaKind: 'photo',
  },
  {
    id: 'dmb-meetup-2',
    title: 'Data Mesh Belgium Meetup #2 - Precision Medicine and Enterprise Self-Service',
    venue: 'Data Mesh Belgium, Hasselt',
    year: 2023,
    dateLabel: 'September 2023',
    category: 'Community',
    url: 'https://acagroup.be/en/news/throwback-to-the-second-data-mesh-belgium-meetup-in-hasselt',
    thumbnail:
      'https://acagroup.be/hs-fs/hubfs/Imported_Blog_Media/1695221250-71b143ab-9fbd-47a3-8082-8b77f48af897.jpg?width=640',
    mediaKind: 'photo',
  },
  {
    id: 'cionet-round-table-2023',
    title: 'CIONET Round Table: Data Mesh or Data Mess?',
    venue: 'CIONET Belgium',
    year: 2023,
    dateLabel: 'June 2023',
    category: 'Community',
    url: 'https://acagroup.be/en/news/cionet-round-table-june-22-data-mesh-or-data-mess',
    thumbnail:
      'https://acagroup.be/hs-fs/hubfs/Imported_Blog_Media/1687939531-cionet1-1.jpg?width=640',
    mediaKind: 'photo',
  },
  {
    id: 'voxxed-brussels-2023-platform-building',
    title: 'Platform Building for Data Mesh — Show me how it is done!',
    venue: 'Voxxed Days Brussels',
    year: 2023,
    dateLabel: 'May 2023',
    category: 'Talk',
    url: 'https://www.youtube.com/watch?v=wG2g67RHYyo',
    thumbnail: 'https://img.youtube.com/vi/wG2g67RHYyo/maxresdefault.jpg',
    mediaKind: 'video',
    featured: 'grid',
  },
  {
    id: 'aca-data-lake-vs-data-mesh',
    title: 'Is it Data Lake vs. Data Mesh? Or can they complement each other?',
    venue: 'ACA Group Blog',
    year: 2023,
    dateLabel: 'April 2023',
    category: 'Writing',
    url: 'https://www.acagroup.be/en/blog/is-it-data-lake-vs-data-mesh-or-can-they-complement-each-other',
    thumbnail:
      'https://acagroup.be/hs-fs/hubfs/Imported_Blog_Media/1680510462-blog-data-lake-vs-data-mesh-1.png?width=640',
    mediaKind: 'article',
  },
  {
    id: 'dmb-meetup-1',
    title: 'Data Mesh Belgium Meetup #1 - Demystifying Data Mesh and Technical Foundations',
    venue: 'Data Mesh Belgium, Hasselt',
    year: 2023,
    dateLabel: 'March 2023',
    category: 'Community',
    url: 'https://acagroup.be/en/news/aca-organizes-the-first-successful-data-mesh-belgium-meetup',
    thumbnail:
      'https://acagroup.be/hs-fs/hubfs/Imported_Blog_Media/1678974628-89f72422-4431-44e1-85ad-11254e7e92b5.jpg?width=640',
    mediaKind: 'photo',
  },
  {
    id: 'aca-iot-data-mesh',
    title: 'Applying Data Mesh principles to an IoT data architecture',
    venue: 'ACA Group Blog',
    year: 2022,
    dateLabel: 'April 2022',
    category: 'Writing',
    url: 'https://www.acagroup.be/en/blog/applying-data-mesh-principles-to-an-iot-data-architecture',
    thumbnail:
      'https://acagroup.be/hs-fs/hubfs/Imported_Blog_Media/1649422578-screenshot-2022-04-08-at-14-56-04.png?width=640',
    mediaKind: 'diagram',
  },
  {
    id: 'kuleuven-emergence-vs-self-org',
    title:
      'Emergence Versus Self-Organisation: Different Concepts but Promising When Combined',
    venue: 'Springer LNCS, KU Leuven (with Tom Holvoet, 800+ citations)',
    year: 2005,
    dateLabel: '2005',
    category: 'Paper',
    url: 'https://lirias.kuleuven.be/retrieve/ac5e2275-36ef-44c8-81ec-1a85b158bd2d',
  },
  {
    id: 'kuleuven-simulation-analysis',
    title:
      'Engineering Self-Organising Emergent Systems with Simulation-based Scientific Analysis',
    venue: 'ESOA, KU Leuven (with Tom Holvoet & Giovanni Samaey)',
    year: 2005,
    dateLabel: '2005',
    category: 'Paper',
    url: 'https://lirias.kuleuven.be/retrieve/5b695dd6-479a-470a-91a5-ff2a8d537fcd',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'LinkedIn',
    context: 'linkedin.com/in/tomdw',
    url: 'https://www.linkedin.com/in/tomdw/',
  },
  {
    name: 'GitHub',
    context: 'github.com/tomdw',
    url: 'https://github.com/tomdw',
  },
  {
    name: 'Bitol',
    context: 'Open Data Contract & Product Standards',
    url: 'https://bitol.io/',
  },
  {
    name: 'Data Mesh Live',
    context: 'datameshlive.com',
    url: 'https://datameshlive.com/',
  },
  {
    name: 'Data Mesh Belgium',
    context: 'Meetup community in Belgium',
    url: 'https://www.meetup.com/data-mesh-belgium/',
  },
  {
    name: 'Google Scholar',
    context: 'Multi-agent systems publications',
    url: 'https://scholar.google.com/citations?user=u8h8sxMAAAAJ',
  },
  {
    name: 'Devoxx Speaker Profile',
    context: 'Conference bio and sessions',
    url: 'https://www.devoxx.com/speaker/tom-de-wolf',
  },
]

export interface SketchbookPost {
  code: string
  url: string
  date?: string
  alt?: string
}

export const SKETCHBOOK = {
  title: 'Sketchbook',
  tagline:
    'Away from architecture, agents and platforms, I am passionate about drawing cartoons and character sketches — with more to be found on Instagram.',
  instagramHandle: '@tom_dewolf',
  instagramUrl: 'https://www.instagram.com/tom_dewolf/',
  /**
   * Synced in reverse-chronological order (most recent first) via `npm run sync:sketchbook`.
   */
  posts: sketchbookPosts as SketchbookPost[],
}

