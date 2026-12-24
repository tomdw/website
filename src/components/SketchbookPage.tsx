import { useEffect, useMemo, useState } from 'react'
import { SKETCHBOOK } from '../data/content'

declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void
      }
    }
  }
}

interface SketchbookPageProps {
  onBackHome: () => void
}

const PAGE_SIZE = 9

function ExternalIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className={`h-3.5 w-3.5 shrink-0 ${className}`}
    >
      <path
        d="M5.25 3.75H12.25V10.75M12 4L4 12"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  )
}

function BackArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5 shrink-0">
      <path
        d="M10 3.5L5.5 8L10 12.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  )
}

function normalizePermalink(url: string): string {
  return url.endsWith('/') ? url : `${url}/`
}

export function SketchbookPage({ onBackHome }: SketchbookPageProps) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const visiblePosts = useMemo(
    () => SKETCHBOOK.posts.slice(0, visibleCount),
    [visibleCount],
  )

  const remaining = Math.max(0, SKETCHBOOK.posts.length - visibleCount)

  useEffect(() => {
    const processEmbeds = () => {
      window.instgrm?.Embeds.process()
    }

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.instagram.com/embed.js"]',
    )

    if (existing) {
      processEmbeds()
      return
    }

    const script = document.createElement('script')
    script.src = 'https://www.instagram.com/embed.js'
    script.async = true
    script.onload = processEmbeds
    document.body.appendChild(script)
  }, [visibleCount])

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col justify-between bg-gallery">
      <div>
        {/* Editorial intro spread */}
        <section className="pt-10 pb-14 sm:pt-16 sm:pb-16">
          <div className="mx-auto max-w-[1120px] px-6 sm:px-10">
            <a
              href="#intro"
              onClick={(e) => {
                e.preventDefault()
                onBackHome()
              }}
              className="inline-flex items-center gap-1.5 font-sans text-[14px] text-ink-muted transition-colors hover:text-cobalt"
            >
              <BackArrowIcon />
              <span>Back to Tom De Wolf</span>
            </a>

            <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h1 className="hero-stage font-serif text-[3rem] leading-[1.04] font-light tracking-[-0.03em] text-ink sm:text-[4.2rem]">
                  {SKETCHBOOK.title}
                </h1>
                <p className="hero-stage hero-stage-delay-1 mt-6 max-w-[46ch] font-serif text-[1.35rem] leading-[1.4] font-normal tracking-[-0.014em] text-ink sm:text-[1.58rem]">
                  {SKETCHBOOK.tagline}
                </p>
              </div>

              <div className="hero-stage hero-stage-delay-2 flex lg:col-span-4 lg:justify-end">
                <a
                  href={SKETCHBOOK.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 border border-rule bg-white px-5 py-3 font-sans text-[14px] font-medium text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  <span>Follow {SKETCHBOOK.instagramHandle} on Instagram</span>
                  <ExternalIcon className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            <div className="mt-12 flex items-baseline justify-between border-t border-rule pt-4 font-sans text-[13.5px] text-ink-muted">
              <span>Most recent first</span>
              <span className="tabular-nums">
                Showing {visiblePosts.length} of {SKETCHBOOK.posts.length} posts
              </span>
            </div>
          </div>
        </section>

        {/* Official Instagram Embeds Gallery */}
        <section aria-label="Cartoon gallery" className="pb-24">
          <div className="mx-auto max-w-[1120px] px-6 sm:px-10">
            <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:grid-cols-3">
              {visiblePosts.map((post) => {
                const permalink = normalizePermalink(post.url)
                return (
                  <article key={post.code} className="min-w-0">
                    <blockquote
                      className="instagram-media"
                      data-instgrm-permalink={permalink}
                      data-instgrm-version="14"
                      style={{
                        background: '#ffffff',
                        border: '1px solid #e2e7f0',
                        borderRadius: '0px',
                        boxShadow: 'none',
                        margin: 0,
                        maxWidth: '540px',
                        minWidth: '280px',
                        width: '100%',
                      }}
                    >
                      <div className="p-6 font-sans text-[14px] text-ink-muted">
                        <a
                          href={permalink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-cobalt hover:underline"
                        >
                          {post.alt || 'View cartoon on Instagram'}
                        </a>
                      </div>
                    </blockquote>
                  </article>
                )
              })}
            </div>

            {remaining > 0 && (
              <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-rule pt-8 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((curr) => curr + PAGE_SIZE)}
                  className="cursor-pointer border border-rule bg-white px-5 py-2.5 font-sans text-[14px] font-medium text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  Load {Math.min(PAGE_SIZE, remaining)} more drawings
                </button>
                <span className="tabular-nums font-sans text-[13.5px] text-ink-muted">
                  {remaining} remaining
                </span>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Closing Midnight Navy Band matching the main site */}
      <footer className="bg-navy py-16 text-white">
        <div className="mx-auto flex max-w-[1120px] flex-col justify-between gap-6 px-6 sm:flex-row sm:items-end sm:px-10">
          <div>
            <p className="font-serif text-[1.6rem] leading-[1.25] font-light text-white">
              More sketches and cartoons on Instagram
            </p>
            <a
              href={SKETCHBOOK.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-3 inline-flex items-center gap-2 font-sans text-[14.5px] font-medium text-cobalt-light transition-colors hover:text-white"
            >
              <span>instagram.com/tom_dewolf</span>
              <ExternalIcon className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <a
            href="#intro"
            onClick={(e) => {
              e.preventDefault()
              onBackHome()
            }}
            className="font-sans text-[14px] text-navy-muted transition-colors hover:text-white"
          >
            Return to main page
          </a>
        </div>
      </footer>
    </div>
  )
}
