import { useCallback, useEffect, useState } from 'react'
import { ContactLinks } from './components/ContactLinks'
import { Hero } from './components/Hero'
import { SketchbookPage } from './components/SketchbookPage'
import { TalksAndWriting } from './components/TalksAndWriting'
import { TopNav, type PageRoute } from './components/TopNav'

function getPageFromHash(): PageRoute {
  if (typeof window === 'undefined') return 'home'
  return window.location.hash.startsWith('#/sketchbook') ? 'sketchbook' : 'home'
}

export function App() {
  const [page, setPage] = useState<PageRoute>(getPageFromHash)

  useEffect(() => {
    const onHashChange = () => {
      const next = getPageFromHash()
      setPage(next)
      if (next === 'sketchbook') {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    document.title =
      page === 'sketchbook'
        ? 'Sketchbook — Tom De Wolf'
        : 'Tom De Wolf — Systems Architect, Researcher & Author'
  }, [page])

  const navigateHomeSection = useCallback(
    (sectionId: string) => {
      const scrollToTarget = () => {
        if (sectionId === 'intro') {
          window.scrollTo({ top: 0, behavior: 'smooth' })
          return
        }
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      }

      if (page === 'sketchbook') {
        window.history.pushState(null, '', `#${sectionId}`)
        setPage('home')
        requestAnimationFrame(() => {
          requestAnimationFrame(scrollToTarget)
        })
      } else {
        window.history.replaceState(null, '', `#${sectionId}`)
        scrollToTarget()
      }
    },
    [page],
  )

  const navigateSketchbook = useCallback(() => {
    if (page !== 'sketchbook') {
      window.history.pushState(null, '', '#/sketchbook')
      setPage('sketchbook')
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [page])

  return (
    <div className="min-h-screen bg-gallery text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-cobalt focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <TopNav
        page={page}
        onNavigateHomeSection={navigateHomeSection}
        onNavigateSketchbook={navigateSketchbook}
      />

      <main id="main-content">
        {page === 'sketchbook' ? (
          <SketchbookPage onBackHome={() => navigateHomeSection('intro')} />
        ) : (
          <>
            <Hero />
            <TalksAndWriting />
            <ContactLinks />
          </>
        )}
      </main>
    </div>
  )
}

export default App
