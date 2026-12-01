import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { EventBanner } from '../components/EventBanner'
import { SiteContentProvider } from '../content/live'

/*
 * The frame around every page: header on top, footer at the bottom,
 * and <Outlet /> in the middle where the current page is rendered.
 */
export function MainLayout() {
  const { pathname } = useLocation()

  // Start each new page at the top, like a normal website would.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    // SiteContentProvider loads the latest admin edits for every page inside it.
    <SiteContentProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <EventBanner />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </SiteContentProvider>
  )
}
