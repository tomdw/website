#!/usr/bin/env node
/**
 * Syncs public Instagram posts from @tom_dewolf (most recent first) into
 * src/data/sketchbook-posts.json using the local Chrome binary via CDP.
 *
 * Usage:
 *   npm run sync:sketchbook
 *   node scripts/sync-instagram.mjs [username]
 */

import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')
const OUTPUT_PATH = join(ROOT, 'src', 'data', 'sketchbook-posts.json')
const USERNAME = (process.argv[2] || 'tom_dewolf').replace(/^@/, '')
const PROFILE_URL = `https://www.instagram.com/${USERNAME}/`

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean)

function findChrome() {
  for (const candidate of CHROME_CANDIDATES) {
    if (existsSync(candidate)) return candidate
  }
  throw new Error(
    'Could not find Chrome/Chromium. Set CHROME_PATH=/path/to/chrome and re-run.',
  )
}

function parseDateFromAlt(alt) {
  if (!alt) return null
  const match = alt.match(
    /\bon\s+([A-Z][a-z]+\s+\d{1,2},\s+\d{4})\b/,
  )
  if (!match) return null
  const parsed = Date.parse(`${match[1]} UTC`)
  if (Number.isNaN(parsed)) return null
  return new Date(parsed).toISOString().slice(0, 10)
}

function launchChrome(chromePath, userDataDir) {
  return new Promise((resolveLaunch, rejectLaunch) => {
    const args = [
      '--headless=new',
      '--remote-debugging-port=0',
      `--user-data-dir=${userDataDir}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-gpu',
      '--window-size=1440,1200',
    ]

    if (process.env.CI) {
      args.push('--no-sandbox', '--disable-dev-shm-usage')
    }

    args.push('about:blank')

    const proc = spawn(chromePath, args, { stdio: ['ignore', 'ignore', 'pipe'] })

    let stderr = ''
    const timeout = setTimeout(() => {
      proc.kill('SIGKILL')
      rejectLaunch(new Error(`Timed out starting Chrome.\n${stderr}`))
    }, 15000)

    proc.stderr.on('data', (chunk) => {
      stderr += chunk.toString()
      const match = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/)
      if (match) {
        clearTimeout(timeout)
        resolveLaunch({ proc, browserWsUrl: match[1] })
      }
    })

    proc.on('error', (err) => {
      clearTimeout(timeout)
      rejectLaunch(err)
    })

    proc.on('exit', (code) => {
      clearTimeout(timeout)
      rejectLaunch(new Error(`Chrome exited early (${code}).\n${stderr}`))
    })
  })
}

class CDPClient {
  constructor(ws) {
    this.ws = ws
    this.nextId = 1
    this.pending = new Map()
    ws.addEventListener('message', (event) => {
      const msg = JSON.parse(event.data)
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id)
        this.pending.delete(msg.id)
        if (msg.error) reject(new Error(msg.error.message))
        else resolve(msg.result)
      }
    })
  }

  static connect(wsUrl) {
    return new Promise((resolveConnect, rejectConnect) => {
      const ws = new WebSocket(wsUrl)
      ws.addEventListener('open', () => resolveConnect(new CDPClient(ws)))
      ws.addEventListener('error', (err) => rejectConnect(err))
    })
  }

  send(method, params = {}, sessionId) {
    return new Promise((resolveCmd, rejectCmd) => {
      const id = this.nextId++
      this.pending.set(id, { resolve: resolveCmd, reject: rejectCmd })
      const payload = sessionId ? { id, method, params, sessionId } : { id, method, params }
      this.ws.send(JSON.stringify(payload))
    })
  }

  async evalInPage(sessionId, expression) {
    const res = await this.send(
      'Runtime.evaluate',
      { expression, awaitPromise: true, returnByValue: true },
      sessionId,
    )
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.text || 'Evaluation failed')
    }
    return res.result?.value
  }

  close() {
    this.ws.close()
  }
}

async function scrapeInstagramPosts(browserWsUrl) {
  const cdp = await CDPClient.connect(browserWsUrl)
  try {
    const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' })
    const { sessionId } = await cdp.send('Target.attachToTarget', {
      targetId,
      flatten: true,
    })

    await cdp.send('Page.enable', {}, sessionId)
    await cdp.send(
      'Network.setUserAgentOverride',
      {
        userAgent:
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      },
      sessionId,
    )

    await cdp.send('Page.navigate', { url: PROFILE_URL }, sessionId)

    // Wait for initial posts to appear
    const start = Date.now()
    while (Date.now() - start < 20000) {
      const ready = await cdp.evalInPage(
        sessionId,
        `(() => {
          // Dismiss EU cookie banner if present
          const buttons = [...document.querySelectorAll('button')];
          const decline = buttons.find(b => /decline optional cookies|allow essential|only allow essential/i.test(b.textContent || ''));
          if (decline) decline.click();
          return document.querySelectorAll('a[href*="/p/"], a[href*="/reel/"]').length;
        })()`,
      )
      if (ready > 0) break
      await new Promise((r) => setTimeout(r, 600))
    }

    // Collect posts across scrolls and "Show more posts" clicks
    const collected = new Map()
    let staleRounds = 0

    for (let round = 0; round < 100; round++) {
      const batch = await cdp.evalInPage(
        sessionId,
        `(() => {
          const items = [];
          for (const a of document.querySelectorAll('a[href*="/p/"], a[href*="/reel/"]')) {
            const href = a.getAttribute('href') || '';
            const m = href.match(/\\/(p|reel)\\/([A-Za-z0-9_-]+)/);
            if (!m) continue;
            const img = a.querySelector('img');
            items.push({
              code: m[2],
              kind: m[1],
              url: 'https://www.instagram.com/' + m[1] + '/' + m[2] + '/',
              alt: img?.getAttribute('alt') || '',
            });
          }

          // Click "Show more posts" button if present
          const clickables = [...document.querySelectorAll('a, button, span, div[role="button"]')];
          const showMore = clickables.find(el =>
            /^Show more posts/i.test((el.textContent || '').trim())
          );
          let clickedMore = false;
          if (showMore) {
            showMore.click();
            clickedMore = true;
          }

          // Close login dialog if it pops up while scrolling
          const closeBtn = document.querySelector('div[role="dialog"] svg[aria-label="Close"]')?.closest('button, div[role="button"]');
          if (closeBtn) closeBtn.click();

          window.scrollTo(0, document.body.scrollHeight);
          return { items, clickedMore };
        })()`,
      )

      const beforeSize = collected.size
      for (const item of batch.items) {
        if (!collected.has(item.code)) {
          collected.set(item.code, {
            code: item.code,
            url: item.url,
            date: parseDateFromAlt(item.alt),
            alt: item.alt || undefined,
            order: collected.size,
          })
        } else if (!collected.get(item.code).date && item.alt) {
          const existing = collected.get(item.code)
          existing.date = parseDateFromAlt(item.alt)
          existing.alt = item.alt
        }
      }

      if (collected.size === beforeSize) {
        staleRounds += 1
        if (staleRounds >= 3) break
      } else {
        staleRounds = 0
      }

      await new Promise((r) => setTimeout(r, batch.clickedMore ? 2200 : 1400))
    }

    return [...collected.values()]
  } finally {
    cdp.close()
  }
}

function loadExistingPosts() {
  if (!existsSync(OUTPUT_PATH)) return []
  try {
    const raw = JSON.parse(readFileSync(OUTPUT_PATH, 'utf8'))
    return Array.isArray(raw) ? raw : []
  } catch {
    return []
  }
}

function mergeAndSort(freshPosts, existingPosts) {
  const byCode = new Map()

  for (const post of freshPosts) {
    byCode.set(post.code, post)
  }

  for (const post of existingPosts) {
    const code =
      post.code || post.url?.match(/\/(?:p|reel)\/([A-Za-z0-9_-]+)/)?.[1]
    if (!code) continue
    if (!byCode.has(code)) {
      byCode.set(code, {
        code,
        url: post.url,
        date: post.date || null,
        alt: post.alt,
        order: 10000 + byCode.size,
      })
    } else {
      const current = byCode.get(code)
      if (!current.date && post.date) current.date = post.date
    }
  }

  const merged = [...byCode.values()]
  merged.sort((a, b) => {
    if (a.date && b.date && a.date !== b.date) {
      return b.date.localeCompare(a.date)
    }
    return (a.order ?? 99999) - (b.order ?? 99999)
  })

  return merged.map(({ code, url, date, alt }) => {
    const entry = { code, url }
    if (date) entry.date = date
    if (alt) entry.alt = alt
    return entry
  })
}

async function main() {
  const chromePath = findChrome()
  const tempProfile = mkdtempSync(join(tmpdir(), 'ig-sync-'))
  let chromeProc = null

  console.log(`Fetching public posts from ${PROFILE_URL} ...`)

  try {
    const launched = await launchChrome(chromePath, tempProfile)
    chromeProc = launched.proc

    const freshPosts = await scrapeInstagramPosts(launched.browserWsUrl)
    if (freshPosts.length === 0) {
      throw new Error(
        `No posts could be read from ${PROFILE_URL}. Instagram may have shown a login gate or rate-limited this IP.`,
      )
    }

    const existingPosts = loadExistingPosts()
    const merged = mergeAndSort(freshPosts, existingPosts)
    const addedCount = merged.length - existingPosts.length

    mkdirSync(dirname(OUTPUT_PATH), { recursive: true })
    writeFileSync(OUTPUT_PATH, `${JSON.stringify(merged, null, 2)}\n`, 'utf8')

    console.log(
      `Synced ${freshPosts.length} live posts from @${USERNAME} (${
        addedCount >= 0 ? `+${addedCount} new` : `${addedCount} removed`
      }, ${merged.length} total) -> src/data/sketchbook-posts.json`,
    )
  } finally {
    if (chromeProc && !chromeProc.killed) {
      await new Promise((resolveExit) => {
        const timer = setTimeout(() => {
          chromeProc.kill('SIGKILL')
          resolveExit()
        }, 3000)
        chromeProc.once('exit', () => {
          clearTimeout(timer)
          resolveExit()
        })
        chromeProc.kill('SIGTERM')
      })
    }
    try {
      rmSync(tempProfile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 })
    } catch {
      // Ignore transient OS cleanup locks in tmpdir
    }
  }
}

main().catch((err) => {
  console.error(err.message || err)
  process.exit(1)
})
