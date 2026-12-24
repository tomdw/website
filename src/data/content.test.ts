import { describe, expect, it } from 'vitest'
import { PROFILE, SKETCHBOOK, SOCIAL_LINKS, WORKS } from './content'

const MONTHS: Record<string, number> = {
  January: 1,
  February: 2,
  March: 3,
  April: 4,
  May: 5,
  June: 6,
  July: 7,
  August: 8,
  September: 9,
  October: 10,
  November: 11,
  December: 12,
}

describe('PROFILE & brand casing', () => {
  it('uses canonical martinFowler.com and Bitol casing across copy', () => {
    const allCopy = [
      PROFILE.headline,
      ...PROFILE.bio,
      ...PROFILE.stewardship.flatMap((s) => [s.role, s.organization]),
      ...WORKS.flatMap((w) => [w.title, w.venue, w.summary ?? '']),
      ...SOCIAL_LINKS.flatMap((l) => [l.name, l.context]),
      SKETCHBOOK.tagline,
    ].join('\n')

    expect(allCopy).toContain('martinFowler.com')
    expect(allCopy).not.toContain('martinfowler.com')
    expect(allCopy).toContain('Bitol')
    expect(allCopy.replace(/bitol\.io/g, '')).not.toMatch(/\bbitol\b/)
  })

  it('keeps Elsewhere free of email addresses and X/Twitter', () => {
    for (const link of SOCIAL_LINKS) {
      expect(link.url).toMatch(/^https:\/\//)
      const { hostname } = new URL(link.url)
      expect(hostname).not.toMatch(/(^|\.)(twitter\.com|x\.com)$/i)
      expect(link.url).not.toMatch(/^mailto:/i)
      expect(link.name).not.toMatch(/^(x|twitter|email)$/i)
    }
  })
})

describe('WORKS archive integrity', () => {
  it('has unique IDs and valid external URLs', () => {
    const ids = new Set<string>()
    for (const item of WORKS) {
      expect(ids.has(item.id), `duplicate id: ${item.id}`).toBe(false)
      ids.add(item.id)
      expect(item.url).toMatch(/^https:\/\//)
      expect(item.dateLabel).toContain(String(item.year))
    }
  })

  it('is ordered strictly reverse-chronologically by year and month', () => {
    let prevKey = Infinity
    let prevLabel = ''

    for (const item of WORKS) {
      const monthName = item.dateLabel.split(' ')[0]
      const month = MONTHS[monthName] ?? 0
      const sortKey = item.year * 100 + month

      expect(
        sortKey,
        `${item.id} (${item.dateLabel}) should not appear after ${prevLabel}`,
      ).toBeLessThanOrEqual(prevKey)

      prevKey = sortKey
      prevLabel = `${item.id} (${item.dateLabel})`
    }
  })

  it('defines 1 lead, 2 secondary, and 3 grid featured items', () => {
    expect(WORKS.filter((w) => w.featured === 'lead')).toHaveLength(1)
    expect(WORKS.filter((w) => w.featured === 'secondary')).toHaveLength(2)
    expect(WORKS.filter((w) => w.featured === 'grid')).toHaveLength(3)
  })
})

describe('SKETCHBOOK posts data', () => {
  it('contains unique Instagram posts in reverse-chronological order', () => {
    expect(SKETCHBOOK.posts.length).toBeGreaterThan(0)

    const codes = new Set<string>()
    let prevDate: string | null = null

    for (const post of SKETCHBOOK.posts) {
      expect(post.code.length).toBeGreaterThan(0)
      expect(codes.has(post.code), `duplicate post code: ${post.code}`).toBe(false)
      codes.add(post.code)
      expect(post.url).toMatch(/^https:\/\/www\.instagram\.com\/(p|reel)\//)

      if (post.date) {
        expect(post.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
        if (prevDate) {
          expect(post.date <= prevDate, `${post.code} (${post.date}) after ${prevDate}`).toBe(true)
        }
        prevDate = post.date
      }
    }
  })
})
