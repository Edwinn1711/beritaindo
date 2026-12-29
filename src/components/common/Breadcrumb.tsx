import { ChevronRight, House } from 'lucide-react'
import { Link } from 'react-router-dom'

/** The last item is the current page and has no link. */
export function Breadcrumb({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-3 text-gray-1 xl:gap-x-4 xl:text-lg">
        {[{ label: 'Beranda', to: '/' }, ...items].map(({ label, to }, index) => (
          <li key={label} className="flex items-center gap-x-3 xl:gap-x-4">
            {index > 0 && <ChevronRight aria-hidden="true" className="size-4 text-dark-400" />}
            {to ? (
              <Link to={to} className="flex items-center gap-3 hover:text-primary-700">
                {index === 0 && <House aria-hidden="true" className="size-4" />}
                {label}
              </Link>
            ) : (
              <span aria-current="page">{label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
