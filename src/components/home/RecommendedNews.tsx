import { useSearchParams } from 'react-router-dom'
import { Pagination } from '@/components/common/Pagination'
import { SectionTitle } from '@/components/common/SectionTitle'
import { NewsCard, NewsCardSkeleton } from '@/components/news/NewsCard'
import { SearchForm } from '@/components/search/SearchForm'
import type { News } from '@/types/news'
import { parsePage } from '@/utils/pagination'

const PAGE_SIZE = 8
const ANCHOR = 'rekomendasi'

/** `articles` is undefined while loading. */
export function RecommendedNews({ articles }: { articles?: News[] }) {
  const [params] = useSearchParams()
  const total = articles?.length ?? 0
  const page = parsePage(params.get('page'), Math.ceil(total / PAGE_SIZE))

  return (
    <section id={ANCHOR} className="scroll-mt-24 xl:scroll-mt-36">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <SectionTitle title="Rekomendasi Untuk Anda" />
        <div className="md:w-80 xl:w-[30.75rem]">
          <SearchForm variant="outline" />
        </div>
      </div>
      <ul className="mt-11 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-19 xl:gap-x-16">
        {articles
          ? articles.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((news) => (
              <li key={news.id}>
                <NewsCard news={news} />
              </li>
            ))
          : Array.from({ length: PAGE_SIZE }, (_, index) => (
              <li key={index}>
                <NewsCardSkeleton />
              </li>
            ))}
      </ul>
      <div className="mt-14 lg:mt-22">
        <Pagination page={page} pageSize={PAGE_SIZE} total={total} anchor={ANCHOR} />
      </div>
    </section>
  )
}
