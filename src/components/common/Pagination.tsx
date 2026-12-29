import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { getPageItems } from '@/utils/pagination'

interface PaginationProps {
  page: number
  pageSize: number
  total: number
  /** Id of the list section, so a page change scrolls back to its top. */
  anchor: string
}

export function Pagination({ page, pageSize, total, anchor }: PaginationProps) {
  const { search } = useLocation()
  const pageCount = Math.ceil(total / pageSize)
  if (pageCount <= 1) return null

  const linkTo = (target: number) => {
    const params = new URLSearchParams(search)
    params.set('page', String(target))
    return { search: params.toString(), hash: anchor }
  }
  const step = (target: number, content: ReactNode) => {
    const className = 'flex h-10 items-center gap-2'
    return target < 1 || target > pageCount ? (
      <span role="link" aria-disabled="true" className={`${className} text-gray-4`}>
        {content}
      </span>
    ) : (
      <Link to={linkTo(target)} className={`${className} text-dark-400 hover:text-primary-700`}>
        {content}
      </Link>
    )
  }

  return (
    <div className="flex flex-col items-center gap-6 lg:flex-row lg:justify-between lg:px-4">
      <p className="text-gray-2">
        Menampilkan {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} dari {total}{' '}
        berita
      </p>
      <nav aria-label="Halaman berita" className="flex items-center gap-1 sm:gap-5">
        {step(
          page - 1,
          <>
            <ArrowLeft aria-hidden="true" className="size-4" />
            <span className="max-sm:sr-only">Sebelumnya</span>
          </>,
        )}
        <ul className="flex items-center gap-1 sm:gap-5">
          {getPageItems(page, pageCount).map((item, index) => (
            <li key={item === 'gap' ? `gap-${index}` : item}>
              {item === 'gap' ? (
                <span className="grid size-10 place-items-center text-dark-400">…</span>
              ) : (
                <Link
                  to={linkTo(item)}
                  aria-label={`Halaman ${item}`}
                  aria-current={item === page ? 'page' : undefined}
                  className={`grid size-10 place-items-center rounded-lg transition-colors ${
                    item === page
                      ? 'bg-primary-700 font-semibold text-white'
                      : 'text-dark-400 hover:bg-primary-50'
                  }`}
                >
                  {item}
                </Link>
              )}
            </li>
          ))}
        </ul>
        {step(
          page + 1,
          <>
            <span className="max-sm:sr-only">Berikutnya</span>
            <ArrowRight aria-hidden="true" className="size-4" />
          </>,
        )}
      </nav>
    </div>
  )
}
