import { Bookmark, Menu, Search, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Logo } from '@/components/common/Logo'
import { CATEGORIES } from '@/constants/categories'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { SITE_NAME } from '@/constants/site'
import { useScrolled } from '@/hooks/useScrolled'

const NAV_ITEMS = [
  { to: '/', label: 'Beranda' },
  ...CATEGORIES.map(({ slug, label }) => ({ to: `/category/${slug}`, label })),
]
// No color transition here: the header already animates the inherited color, and
// a second one would only start after it.
const ICON_BUTTON = 'grid size-10 place-items-center rounded-lg transition-[background-color]'

/** White at the top of the page, blue once scrolled, as in the two Figma frames. */
export function Header() {
  const isScrolled = useScrolled()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeMenu = () => setIsMenuOpen(false)

  useEffect(() => {
    if (!isMenuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsMenuOpen(false)
      menuButtonRef.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isMenuOpen])

  const iconColor = isScrolled ? 'hover:bg-white/15' : 'hover:bg-tint hover:text-link'

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        isScrolled
          ? 'border-primary-500 bg-primary-500 text-white contrast-more:bg-primary-700 dark:border-line dark:bg-raised [--logo-text:var(--color-white)] [&_:focus-visible]:outline-white'
          : 'border-gray-6 bg-surface text-muted [--logo-text:var(--color-dark-700)] dark:border-line dark:[--logo-text:var(--color-white)]'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between xl:h-26">
        <Link
          to="/"
          onClick={closeMenu}
          aria-label={`${SITE_NAME}, ke beranda`}
          className={isScrolled ? 'text-white' : 'text-primary-500'}
        >
          <Logo />
        </Link>

        <div className="flex items-center gap-1 xl:gap-5 min-[1400px]:gap-8">
          <nav aria-label="Navigasi utama" className="max-xl:hidden">
            <ul className="flex gap-5 min-[1400px]:gap-7">
              {NAV_ITEMS.map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end
                    className={({ isActive }) => {
                      if (isScrolled) {
                        return isActive ? 'font-bold' : 'font-medium hover:underline'
                      }
                      return isActive
                        ? 'font-semibold text-link'
                        : 'font-medium hover:text-link'
                    }}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex">
            <Link
              to="/search"
              onClick={closeMenu}
              aria-label="Cari berita"
              className={`${ICON_BUTTON} ${iconColor}`}
            >
              <Search aria-hidden="true" className="size-5" />
            </Link>
            <Link
              to="/bookmarks"
              onClick={closeMenu}
              aria-label="Berita tersimpan"
              className={`${ICON_BUTTON} ${iconColor} max-md:hidden`}
            >
              <Bookmark aria-hidden="true" className="size-5" />
            </Link>
            <ThemeToggle className={`${ICON_BUTTON} ${iconColor}`} />
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={isMenuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
              className={`${ICON_BUTTON} ${iconColor} xl:hidden`}
            >
              {isMenuOpen ? (
                <X aria-hidden="true" className="size-6" />
              ) : (
                <Menu aria-hidden="true" className="size-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Navigasi seluler"
        hidden={!isMenuOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-gray-6 bg-raised text-muted dark:border-line shadow-lg xl:hidden"
      >
        <ul className="container-page grid py-3 sm:grid-cols-2">
          {NAV_ITEMS.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-3 outline-offset-[-2px] focus-visible:outline-link! ${
                    isActive ? 'bg-tint font-semibold text-primary-800 dark:text-link' : 'font-medium'
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
