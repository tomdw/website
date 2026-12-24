import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { WORKS, type WorkCategory } from '../data/content'

type FilterValue = 'All' | WorkCategory

const INITIAL_ALL_COUNT = 12

const MONTH_PREFIX =
  /^(January|February|March|April|May|June|July|August|September|October|November|December)\b/

function getShortMonth(dateLabel: string): string | null {
  const match = dateLabel.match(MONTH_PREFIX)
  return match ? match[1].slice(0, 3) : null
}

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'All', label: 'All' },
  { value: 'Talk', label: 'Talks' },
  { value: 'Writing', label: 'Writing' },
  { value: 'Podcast', label: 'Podcasts' },
  { value: 'Community', label: 'Community' },
  { value: 'Award', label: 'Awards' },
  { value: 'Paper', label: 'Papers' },
]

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

function PlayBadge({ small = false }: { small?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute inline-flex items-center justify-center bg-navy/88 text-white backdrop-blur-xs transition-colors duration-200 group-hover:bg-cobalt ${
        small ? 'right-1.5 top-1.5 h-5 w-5' : 'right-3 top-3 h-8 w-8'
      }`}
    >
      <svg
        viewBox="0 0 16 16"
        fill="currentColor"
        className={small ? 'ml-0.5 h-2.5 w-2.5' : 'ml-0.5 h-3.5 w-3.5'}
      >
        <path d="M4.5 3.2L12.5 8L4.5 12.8V3.2Z" />
      </svg>
    </span>
  )
}

export function TalksAndWriting() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('All')
  const [showAllArchive, setShowAllArchive] = useState(false)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const tabListRef = useRef<HTMLDivElement | null>(null)
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false })
  const [failedThumbIds, setFailedThumbIds] = useState<Record<string, boolean>>({})

  const leadWork = useMemo(() => WORKS.find((w) => w.featured === 'lead'), [])
  const secondaryWorks = useMemo(
    () => WORKS.filter((w) => w.featured === 'secondary'),
    [],
  )
  const gridWorks = useMemo(() => WORKS.filter((w) => w.featured === 'grid'), [])

  const counts = useMemo(() => {
    const map: Record<FilterValue, number> = {
      All: WORKS.length,
      Talk: 0,
      Writing: 0,
      Podcast: 0,
      Community: 0,
      Award: 0,
      Paper: 0,
    }
    for (const item of WORKS) {
      map[item.category] += 1
    }
    return map
  }, [])

  const filteredArchive = useMemo(() => {
    if (activeFilter === 'All') return WORKS
    return WORKS.filter((item) => item.category === activeFilter)
  }, [activeFilter])

  const canToggleArchive =
    activeFilter === 'All' && filteredArchive.length > INITIAL_ALL_COUNT

  const visibleArchive = useMemo(() => {
    if (canToggleArchive && !showAllArchive) {
      return filteredArchive.slice(0, INITIAL_ALL_COUNT)
    }
    return filteredArchive
  }, [canToggleArchive, filteredArchive, showAllArchive])

  const hasThumbnailsInView = useMemo(
    () => visibleArchive.some((item) => Boolean(item.thumbnail) && !failedThumbIds[item.id]),
    [visibleArchive, failedThumbIds],
  )

  const updateIndicator = () => {
    const activeBtn = tabRefs.current[activeFilter]
    const container = tabListRef.current
    if (!activeBtn || !container) return
    const btnRect = activeBtn.getBoundingClientRect()
    const containerRect = container.getBoundingClientRect()
    setIndicator({
      left: btnRect.left - containerRect.left,
      width: btnRect.width,
      ready: true,
    })
  }

  useLayoutEffect(() => {
    updateIndicator()
  }, [activeFilter])

  useEffect(() => {
    window.addEventListener('resize', updateIndicator)
    return () => window.removeEventListener('resize', updateIndicator)
  }, [activeFilter])

  useEffect(() => {
    setShowAllArchive(false)
  }, [activeFilter])

  const markThumbFailed = (id: string) => {
    setFailedThumbIds((prev) => ({ ...prev, [id]: true }))
  }

  return (
    <section id="talks-writing" className="scroll-mt-20">
      {/* Section header on pure gallery white */}
      <div className="mx-auto max-w-[1120px] px-6 pt-20 pb-12 sm:px-10 sm:pt-28">
        <div className="max-w-[60ch]">
          <h2 className="font-serif text-[2.25rem] leading-[1.12] font-light tracking-[-0.025em] text-ink sm:text-[2.85rem]">
            Talks and writing
          </h2>
          <p className="mt-3 font-sans text-[16px] leading-[1.6] text-ink-muted">
            Selected essays, conference talks, podcast conversations, awards, community highlights,
            and peer-reviewed research on data product platforms, Agentic AI, and self-organizing
            systems.
          </p>
        </div>
      </div>

      {/* Full-bleed midnight-navy exhibition: Asymmetric 1 + 2 spread & 3-column cinema strip */}
      <div className="bg-navy py-14 text-white sm:py-16">
        <div className="mx-auto max-w-[1120px] px-6 sm:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
            {leadWork && (
              <article className="lg:col-span-7">
                <a
                  href={leadWork.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex h-full flex-col justify-between bg-navy-hover/65 transition-colors duration-200 hover:bg-navy-hover"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 z-10 w-[3px] bg-cobalt-light transition-colors duration-200 group-hover:bg-white"
                  />

                  <div>
                    {leadWork.thumbnail && !failedThumbIds[leadWork.id] && (
                      <div className="overflow-hidden border-b border-navy-rule bg-navy">
                        <img
                          src={leadWork.thumbnail}
                          alt="The Data Product Platform Navigator on martinFowler.com"
                          loading="eager"
                          onError={() => markThumbFailed(leadWork.id)}
                          className="block aspect-[1200/630] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                        />
                      </div>
                    )}

                    <div className="p-7 pb-0 sm:p-9 sm:pb-0">
                      <div className="flex items-baseline justify-between gap-4 font-sans text-[13.5px] text-navy-muted">
                        <span className="font-medium text-cobalt-light">{leadWork.venue}</span>
                        <span className="tabular-nums">{leadWork.dateLabel}</span>
                      </div>

                      <h3 className="mt-4 font-serif text-[1.75rem] leading-[1.2] font-light tracking-[-0.018em] text-white transition-colors duration-200 group-hover:text-cobalt-light sm:text-[2.05rem]">
                        {leadWork.title}
                      </h3>

                      {leadWork.summary && (
                        <p className="mt-4 max-w-[54ch] font-sans text-[15.5px] leading-[1.66] text-navy-muted">
                          {leadWork.summary}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="p-7 pt-8 sm:p-9 sm:pt-8">
                    <div className="flex items-center justify-between border-t border-navy-rule pt-4 font-sans text-[14px] font-medium text-white transition-colors group-hover:text-cobalt-light">
                      <span>Read article on martinFowler.com</span>
                      <ExternalIcon className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </a>
              </article>
            )}

            <div className="flex flex-col justify-between gap-8 lg:col-span-5">
              {secondaryWorks.map((work, index) => (
                <article
                  key={work.id}
                  className={index > 0 ? 'border-t border-navy-rule pt-8' : ''}
                >
                  <a
                    href={work.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    {work.thumbnail && !failedThumbIds[work.id] && (
                      <div className="relative overflow-hidden border border-navy-rule bg-navy-hover">
                        <img
                          src={work.thumbnail}
                          alt={work.title}
                          loading="eager"
                          decoding="async"
                          onError={() => markThumbFailed(work.id)}
                          className="block aspect-video w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                        />
                        {work.mediaKind === 'video' && <PlayBadge />}
                      </div>
                    )}

                    <div className="mt-4 flex items-baseline justify-between gap-4 font-sans text-[13px] text-navy-muted">
                      <span className="font-medium text-white/90">{work.venue}</span>
                      <span className="tabular-nums shrink-0">{work.dateLabel}</span>
                    </div>

                    <h3 className="mt-2 font-serif text-[1.28rem] leading-[1.28] font-normal tracking-[-0.014em] text-white transition-colors duration-200 group-hover:text-cobalt-light sm:text-[1.36rem]">
                      {work.title}
                    </h3>
                  </a>
                </article>
              ))}
            </div>
          </div>

          {/* Second Featured Row: 3-column cinema strip inside midnight navy */}
          {gridWorks.length > 0 && (
            <div className="mt-12 grid grid-cols-1 gap-8 border-t border-navy-rule pt-10 md:grid-cols-3 lg:gap-10">
              {gridWorks.map((work) => (
                <article key={work.id} className="flex flex-col">
                  <a
                    href={work.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    {work.thumbnail && !failedThumbIds[work.id] && (
                      <div className="relative overflow-hidden border border-navy-rule bg-navy-hover">
                        <img
                          src={work.thumbnail}
                          alt={work.title}
                          loading="eager"
                          decoding="async"
                          onError={() => markThumbFailed(work.id)}
                          className="block aspect-video w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                        />
                        {work.mediaKind === 'video' && <PlayBadge />}
                      </div>
                    )}

                    <div className="mt-4 flex items-baseline justify-between gap-3 font-sans text-[13px] text-navy-muted">
                      <span className="font-medium text-white/90">{work.venue}</span>
                      <span className="tabular-nums shrink-0">{work.dateLabel}</span>
                    </div>

                    <h3 className="mt-2 font-serif text-[1.18rem] leading-[1.3] font-normal tracking-[-0.012em] text-white transition-colors duration-200 group-hover:text-cobalt-light">
                      {work.title}
                    </h3>
                  </a>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Complete Filterable Archive with Inline Visual Micro-Thumbnails */}
      <div className="mx-auto max-w-[1120px] px-6 py-20 sm:px-10 sm:py-24">
        <div className="flex flex-col gap-5 border-b border-rule pb-4 sm:flex-row sm:items-end sm:justify-between">
          <h3 className="font-serif text-[1.5rem] leading-[1.2] font-normal tracking-[-0.015em] text-ink">
            Complete archive
          </h3>

          <div
            ref={tabListRef}
            role="tablist"
            aria-label="Filter archive by category"
            className="relative flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.value
              return (
                <button
                  key={filter.value}
                  ref={(el) => {
                    tabRefs.current[filter.value] = el
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`cursor-pointer border-b-2 pb-2 font-sans text-[14px] transition-colors sm:border-b-0 ${
                    isSelected
                      ? 'border-cobalt font-medium text-cobalt'
                      : 'border-transparent font-normal text-ink-muted hover:text-ink'
                  }`}
                >
                  <span>{filter.label}</span>
                  <span className="tabular-nums ml-1.5 text-[12.5px] text-ink-muted/80">
                    {counts[filter.value]}
                  </span>
                </button>
              )
            })}

            {/* Sliding cobalt underline indicator on desktop */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[17px] hidden h-[2px] bg-cobalt transition-all duration-250 ease-out sm:block"
              style={{
                transform: `translateX(${indicator.left}px)`,
                width: `${indicator.width}px`,
                opacity: indicator.ready ? 1 : 0,
              }}
            />
          </div>
        </div>

        <ul
          key={`${activeFilter}-${showAllArchive}`}
          role="tabpanel"
          className="archive-panel divide-y divide-rule"
        >
          {visibleArchive.map((item, idx) => {
            const showYear = idx === 0 || visibleArchive[idx - 1].year !== item.year
            const shortMonth = getShortMonth(item.dateLabel)
            const hasWorkingThumb = Boolean(item.thumbnail) && !failedThumbIds[item.id]

            return (
              <li key={item.id} className="relative hover:z-20 focus-within:z-20">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group grid items-start gap-x-4 gap-y-2 py-4 transition-colors sm:items-center sm:gap-x-6 ${
                    hasThumbnailsInView
                      ? hasWorkingThumb
                        ? 'grid-cols-[88px_minmax(0,1fr)] sm:grid-cols-[3.5rem_108px_minmax(0,1fr)_auto]'
                        : 'grid-cols-1 sm:grid-cols-[3.5rem_108px_minmax(0,1fr)_auto]'
                      : 'grid-cols-1 sm:grid-cols-[3.5rem_minmax(0,1fr)_auto]'
                  }`}
                >
                  {/* Stacked year + subtle 3-letter month */}
                  {showYear ? (
                    <span
                      className={`tabular-nums flex items-baseline gap-2 font-sans text-[14px] text-ink-muted sm:col-span-1 sm:block sm:self-start sm:pt-1 ${
                        hasThumbnailsInView && hasWorkingThumb ? 'col-span-2' : ''
                      }`}
                    >
                      <span className="font-medium text-ink">{item.year}</span>
                      {shortMonth && (
                        <span className="text-[12.5px] text-ink-muted/85 sm:mt-0.5 sm:block">
                          {shortMonth}
                        </span>
                      )}
                    </span>
                  ) : shortMonth ? (
                    <span
                      className={`tabular-nums font-sans text-[12.5px] text-ink-muted/85 sm:col-span-1 sm:self-start sm:pt-1 ${
                        hasThumbnailsInView && hasWorkingThumb ? 'col-span-2' : ''
                      }`}
                    >
                      <span className="sr-only">{item.year} </span>
                      <span>{shortMonth}</span>
                    </span>
                  ) : (
                    <span className="sr-only sm:not-sr-only sm:col-span-1">
                      <span className="sr-only">{item.year}</span>
                    </span>
                  )}

                  {/* Always-visible inline 16:9 micro-thumbnail with 2x pop-out on desktop hover/focus */}
                  {hasThumbnailsInView &&
                    (hasWorkingThumb ? (
                      <div className="relative mt-0.5 sm:mt-0">
                        <div className="relative overflow-hidden border border-rule bg-plinth">
                          <img
                            src={item.thumbnail}
                            alt=""
                            loading={idx < INITIAL_ALL_COUNT ? 'eager' : 'lazy'}
                            decoding="async"
                            onError={() => markThumbFailed(item.id)}
                            className={`block aspect-video w-full ${
                              item.preserveAspect ||
                              item.mediaKind === 'diagram' ||
                              item.mediaKind === 'podcast'
                                ? 'bg-white object-contain p-0.5'
                                : 'object-cover'
                            }`}
                          />
                          {item.mediaKind === 'video' && <PlayBadge small />}
                        </div>

                        {/* 2x popped-out exhibition plate anchored to right edge so titles stay completely clear */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute right-0 top-1/2 z-30 hidden w-[216px] origin-right -translate-y-1/2 scale-50 border border-rule bg-white p-1 opacity-0 shadow-[0_16px_36px_-12px_rgba(20,29,47,0.34)] transition-all duration-200 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 motion-reduce:transition-none sm:block"
                        >
                          <div className="relative overflow-hidden bg-plinth">
                            <img
                              src={item.thumbnail}
                              alt=""
                              loading="lazy"
                              decoding="async"
                              className={
                                item.preserveAspect
                                  ? 'block max-h-[208px] w-full bg-white object-contain'
                                  : `block aspect-video w-full ${
                                      item.mediaKind === 'diagram' ||
                                      item.mediaKind === 'podcast'
                                        ? 'bg-white object-contain p-1'
                                        : 'object-cover'
                                    }`
                              }
                            />
                            {item.mediaKind === 'video' && (
                              <span className="absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center bg-navy/88 text-white">
                                <svg
                                  viewBox="0 0 16 16"
                                  fill="currentColor"
                                  className="ml-0.5 h-3 w-3"
                                >
                                  <path d="M4.5 3.2L12.5 8L4.5 12.8V3.2Z" />
                                </svg>
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <span aria-hidden="true" className="hidden sm:block" />
                    ))}

                  {/* Title & venue */}
                  <div>
                    <span className="font-serif text-[1.12rem] leading-[1.32] font-normal text-ink transition-colors duration-150 group-hover:text-cobalt sm:text-[1.2rem]">
                      {item.title}
                    </span>
                    <span className="mt-1 block font-sans text-[13.5px] text-ink-muted">
                      {item.venue}
                    </span>
                  </div>

                  {/* Category & external arrow */}
                  <div
                    className={`flex items-center justify-between gap-4 font-sans text-[13px] text-ink-muted sm:col-span-1 sm:justify-end ${
                      hasThumbnailsInView && hasWorkingThumb ? 'col-span-2' : ''
                    }`}
                  >
                    <span>{item.category}</span>
                    <ExternalIcon className="text-ink-muted/70 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cobalt" />
                  </div>
                </a>
              </li>
            )
          })}
        </ul>

        {canToggleArchive && (
          <div className="mt-8 border-t border-rule pt-7">
            <button
              type="button"
              onClick={() => setShowAllArchive((prev) => !prev)}
              className="cursor-pointer border border-rule bg-white px-5 py-2.5 font-sans text-[14px] font-medium text-ink transition-colors hover:border-cobalt hover:text-cobalt"
            >
              {showAllArchive
                ? `Show latest ${INITIAL_ALL_COUNT} items`
                : `Show all ${filteredArchive.length} items`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
