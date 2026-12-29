import { useSearchParams } from 'react-router-dom'
import { Pagination } from '@/components/common/Pagination'
import { NewsListItem, NewsListItemSkeleton } from '@/components/news/NewsListItem'
import type { News } from '@/types/news'
import { parsePage } from '@/utils/pagination'

const PAGE_SIZE = 10
const ANCHOR = 'daftar-berita'

/** A list of articles split into pages by ?page=. `articles` is undefined while loading. */
export function NewsList({ label, articles }: { label: string; articles?: News[] }) {
  const [params] = useSearchParams()
  const total = articles?.length ?? 0
  const page = parsePage(params.get('page'), Math.ceil(total / PAGE_SIZE))

  return (
    <section id={ANCHOR} aria-label={label} className="scroll-mt-24 xl:scroll-mt-36">
      <ul className="divide-y divide-dark-50">
        {articles
          ? articles.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((news) => (
              <li key={news.id} className="py-6 first:pt-0">
                <NewsListItem news={news} />
              </li>
            ))
          : Array.from({ length: PAGE_SIZE }, (_, index) => (
              <li key={index} className="py-6 first:pt-0">
                <NewsListItemSkeleton />
              </li>
            ))}
      </ul>
      <div className="mt-10">
        <Pagination page={page} pageSize={PAGE_SIZE} total={total} anchor={ANCHOR} />
      </div>
    </section>
  )
}
