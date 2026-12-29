import { Link } from 'react-router-dom'
import { Logo } from '@/components/common/Logo'
import { SocialLinks } from '@/components/common/SocialLinks'
import { SearchForm } from '@/components/search/SearchForm'
import { CATEGORIES } from '@/constants/categories'
import { SITE_NAME, SITE_TAGLINE } from '@/constants/site'

const EXPLORE_LINKS = [
  { to: '/', label: 'Beranda' },
  ...CATEGORIES.map(({ slug, label }) => ({ to: `/category/${slug}`, label })),
]
const HELP_LINKS = [
  { to: '/bookmarks', label: 'Berita Tersimpan' },
  { to: '/privacy', label: 'Kebijakan Privasi' },
  { to: '/terms', label: 'Syarat & Ketentuan' },
]
const CURRENT_YEAR = new Date().getFullYear()
const HEADING = 'text-xl font-semibold'

function LinkColumn({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className={HEADING}>{title}</h2>
      <ul className="mt-3">
        {links.map(({ to, label }) => (
          <li key={to}>
            <Link to={to} className="inline-block py-2 hover:underline">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function Footer() {
  return (
    <footer className="bg-dark-600 text-white dark:border-t dark:border-line dark:bg-dark-800 [&_:focus-visible]:outline-white">
      <div className="container-page grid gap-x-6 gap-y-12 py-12 sm:grid-cols-2 xl:grid-cols-[26.5rem_10.9rem_minmax(0,1fr)_21.2rem] xl:py-16">
        <div>
          <Logo size="lg" />
          <p className="mt-6">{SITE_TAGLINE}</p>
          <p className="mt-2 font-heading">
            © {CURRENT_YEAR} {SITE_NAME}. Semua Hak Dilindungi.
          </p>
          <h2 className={`${HEADING} mt-10 mb-5`}>Ikuti Kami</h2>
          <SocialLinks />
        </div>
        <LinkColumn title="Telusuri" links={EXPLORE_LINKS} />
        <LinkColumn title="Bantuan" links={HELP_LINKS} />
        <div>
          <h2 className={`${HEADING} mb-5`}>Cari Berita</h2>
          <SearchForm variant="solid" />
        </div>
      </div>
    </footer>
  )
}
