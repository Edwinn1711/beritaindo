import { Link } from 'react-router-dom'
import { SectionTitle } from '@/components/common/SectionTitle'
import { Skeleton } from '@/components/common/Skeleton'
import { NewsImage } from '@/components/news/NewsImage'
import { NewsMeta } from '@/components/news/NewsMeta'
import { SOURCES } from '@/constants/sources'
import type { News } from '@/types/news'

interface PopularNewsProps {
  title: string
  note?: string
  /** Undefined while loading. */
  articles?: News[]
}

const ITEM =
  'relative flex gap-4 lg:pl-4 lg:not-first:before:absolute lg:not-first:before:top-3 lg:not-first:before:-left-6 lg:not-first:before:h-25 lg:not-first:before:w-px lg:not-first:before:bg-gray-5 dark:lg:not-first:before:bg-line'
const THUMBNAIL = 'h-[6.5rem] w-[7.5rem] shrink-0 rounded-xl xl:h-[8.0625rem] xl:w-[9.1875rem]'

export function PopularNews({ title, note, articles }: PopularNewsProps) {
  return (
    <section>
      <SectionTitle title={title} note={note} />
      <ol className="mt-12 grid gap-10 lg:mt-14 lg:grid-cols-3 lg:gap-12">
        {articles
          ? articles.map((news, index) => (
              <li key={news.id} className={ITEM}>
                <div className="group relative flex flex-1 gap-4">
                  <span className="absolute -top-4 -left-3 z-10 grid size-9 place-items-center rounded-full bg-dark-700 dark:bg-primary-700 font-semibold text-white max-lg:-left-2">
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
                </div>
              </li>
            ))
          : [1, 2, 3].map((key) => (
              <li key={key} className={ITEM}>
                <Skeleton className={THUMBNAIL} />
                <Skeleton className="h-16 flex-1" />
              </li>
            ))}
      </ol>
    </section>
  )
}
