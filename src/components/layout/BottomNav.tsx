import { Bookmark, House, Search } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const ITEMS = [
  { to: '/', label: 'Beranda', icon: House },
  { to: '/search', label: 'Cari', icon: Search },
  { to: '/bookmarks', label: 'Tersimpan', icon: Bookmark },
]

/** Thumb-reach navigation on phones. Categories stay in the header menu. */
export function BottomNav() {
  return (
    <nav
      aria-label="Navigasi bawah"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-dark-50 bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid h-16 grid-cols-3">
        {ITEMS.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end
              className={({ isActive }) =>
                `flex h-full flex-col items-center justify-center gap-1 text-xs outline-offset-[-2px] ${
                  isActive ? 'font-semibold text-primary-700' : 'font-medium text-dark-400'
                }`
              }
            >
              <Icon aria-hidden="true" className="size-5" />
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
