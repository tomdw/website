import { useEffect, useState } from 'react'

export type PageRoute = 'home' | 'sketchbook'

interface TopNavProps {
  page: PageRoute
  onNavigateHomeSection: (sectionId: string) => void
  onNavigateSketchbook: () => void
}

const HOME_NAV_ITEMS = [
  { id: 'intro', label: 'Intro' },
  { id: 'talks-writing', label: 'Talks & writing' },
  { id: 'links', label: 'Links' },
] as const

function SketchbookIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className="h-3.5 w-3.5 shrink-0"
    >
      <path
        d="M11.75 2.5L13.5 4.25L5.5 12.25L2.75 13.25L3.75 10.5L11.75 2.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function TopNav({
  page,
  onNavigateHomeSection,
  onNavigateSketchbook,
}: TopNavProps) {
  const [scrolled, setScrolled] = useState(false)
  const [showWordmark, setShowWordmark] = useState(page === 'sketchbook')
  const [activeId, setActiveId] = useState<string>('intro')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      if (page === 'sketchbook') {
        setShowWordmark(true)
        return
      }

      setShowWordmark(window.scrollY > 110)

      const scrollPosition = window.scrollY + 180
      let current = 'intro'
      for (const item of HOME_NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (el && el.offsetTop <= scrollPosition) {
          current = item.id
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) {
        current = 'links'
      }

      setActiveId(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [page])

  const isSketchbook = page === 'sketchbook'

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-white/92 backdrop-blur-md border-b border-rule'
          : 'bg-white/95 border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-end gap-4 px-5 sm:justify-between sm:px-10">
        <a
          href="#intro"
          onClick={(e) => {
            e.preventDefault()
            onNavigateHomeSection('intro')
          }}
          aria-hidden={!showWordmark}
          tabIndex={showWordmark ? 0 : -1}
          className={`hidden shrink-0 whitespace-nowrap font-sans text-[15px] font-medium tracking-[-0.01em] text-ink transition-all duration-200 hover:text-cobalt motion-reduce:transition-none sm:inline-block ${
            showWordmark
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none -translate-y-1 opacity-0'
          }`}
        >
          Tom De Wolf
        </a>

        <nav aria-label="Primary" className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end sm:gap-8">
          <div className="flex items-center gap-4 sm:gap-8">
            {HOME_NAV_ITEMS.map((item) => {
              const isActive = !isSketchbook && activeId === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigateHomeSection(item.id)
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative whitespace-nowrap py-1 text-[13.5px] transition-colors sm:text-[14px] ${
                    isActive
                      ? 'font-medium text-cobalt'
                      : 'font-normal text-ink-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-cobalt transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              )
            })}
          </div>

          <span
            aria-hidden="true"
            className="h-3.5 w-px shrink-0 bg-rule"
          />

          <a
            href="#/sketchbook"
            onClick={(e) => {
              e.preventDefault()
              onNavigateSketchbook()
            }}
            aria-current={isSketchbook ? 'page' : undefined}
            className={`relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap py-1 text-[13.5px] transition-colors sm:text-[14px] ${
              isSketchbook
                ? 'font-medium text-cobalt'
                : 'font-normal text-ink-muted hover:text-cobalt'
            }`}
          >
            <SketchbookIcon />
            <span>Sketchbook</span>
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-cobalt transition-transform duration-200 origin-left ${
                isSketchbook ? 'scale-x-100' : 'scale-x-0'
              }`}
            />
          </a>
        </nav>
      </div>
    </header>
  )
}
