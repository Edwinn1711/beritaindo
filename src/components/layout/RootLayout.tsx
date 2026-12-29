import { Suspense, useLayoutEffect, useRef } from 'react'
import { type Location, Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { Toaster } from '@/components/common/Toaster'
import { BottomNav } from '@/components/layout/BottomNav'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { prefersReducedMotion } from '@/hooks/useReducedMotion'

/**
 * Every address opened directly has the key "default", so by default a new page
 * would start at the scroll position of the previous one. Use the address instead.
 */
function getScrollKey({ key, pathname, search }: Location): string {
  return key === 'default' ? pathname + search : key
}

export function RootLayout() {
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const lastPathname = useRef(pathname)

  // The browser moves focus to the top of a new page; a client-side route change
  // does not, which leaves keyboard and screen reader users on the old link.
  // It runs before the paint, so the fade never shows the page at full strength first.
  useLayoutEffect(() => {
    if (lastPathname.current === pathname) return
    lastPathname.current = pathname
    mainRef.current?.focus({ preventScroll: true })
    if (!prefersReducedMotion()) {
      mainRef.current?.animate({ opacity: [0, 1] }, { duration: 250, easing: 'ease-out' })
    }
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col max-md:pb-[calc(4rem+env(safe-area-inset-bottom))]">
      <a
        href="#content"
        className="fixed top-2 left-2 z-50 -translate-y-20 rounded-lg bg-raised px-4 py-2 text-link shadow-lg focus:translate-y-0"
      >
        Lewati ke konten
      </a>
      <Header />
      <main
        ref={mainRef}
        id="content"
        tabIndex={-1}
        className="flex-1 scroll-mt-16 outline-none xl:scroll-mt-26"
      >
        {/* The first page of a visit. Later ones keep the old page until they are ready. */}
        <Suspense fallback={<div className="min-h-dvh" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <BottomNav />
      <Toaster />
      <ScrollRestoration getKey={getScrollKey} />
    </div>
  )
}
