import { Link } from 'react-router-dom'
import { SectionTitle } from '@/components/common/SectionTitle'
import { Skeleton } from '@/components/common/Skeleton'
import { NewsImage } from '@/components/news/NewsImage'
import { NewsMeta } from '@/components/news/NewsMeta'
import { SOURCES } from '@/constants/sources'
import { useTopNews } from '@/hooks/useNews'

const COUNT = 3
const ITEM = 'py-8 first:pt-0 xl:py-10 xl:pl-4'
const THUMBNAIL = 'h-[6.5rem] w-[7.5rem] shrink-0 rounded-xl xl:h-[8.0625rem] xl:w-[9.1875rem]'

/**
 * The numbered list next to an article or a category. It is a side column, so it
 * disappears when ANTARA's selection, which has no backup, cannot be loaded.
 */
export function PopularSidebar({ excludeId }: { excludeId?: string }) {
  const { state } = useTopNews()
  if (state.status === 'error') return null

  const articles =
    state.status === 'success'
      ? state.data.filter(({ id }) => id !== excludeId).slice(0, COUNT)
      : undefined

  return (
    <aside>
      <SectionTitle
        title="Berita Terpopuler"
        note="Pilihan redaksi ANTARA News, bukan berdasarkan jumlah pembaca"
      />
      <ol className="mt-12 divide-y divide-line">
        {articles
          ? articles.map((news, index) => (
              <li key={news.id} className={ITEM}>
                <article className="group relative flex gap-4">
                  <span className="absolute -top-4 -left-2 z-10 grid size-9 place-items-center rounded-full bg-dark-700 dark:bg-primary-700 font-semibold text-white xl:-left-3">
                    {index + 1}
                  </span>
                  <NewsImage src={news.image} size="thumb" className={THUMBNAIL} />
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 xl:pb-3">
                    <h3 className="line-clamp-3 leading-[1.375] text-ink group-hover:text-link">
                      <Link to={`/news/${news.id}`} className="after:absolute after:inset-0">
                        {news.title}
                      </Link>
                    </h3>
                    <NewsMeta label={SOURCES[news.source].name} publishedAt={news.publishedAt} />
                  </div>
                </article>
              </li>
            ))
          : Array.from({ length: COUNT }, (_, index) => (
              <li key={index} className={`${ITEM} flex gap-4`}>
                <Skeleton className={THUMBNAIL} />
                <Skeleton className="h-16 flex-1" />
              </li>
            ))}
      </ol>
    </aside>
  )
}
