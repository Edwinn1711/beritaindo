import { Link } from 'react-router-dom'
import { BookmarkButton } from '@/components/bookmarks/BookmarkButton'
import { Skeleton } from '@/components/common/Skeleton'
import { NewsImage } from '@/components/news/NewsImage'
import { NewsMeta } from '@/components/news/NewsMeta'
import { SOURCES } from '@/constants/sources'
import type { News } from '@/types/news'
import { getSummary } from '@/utils/summary'

const THUMBNAIL = 'aspect-[4/3] w-28 shrink-0 self-start rounded-xl sm:aspect-[3/2] sm:w-60'

/** One row of a news list: photo on the left, headline and summary on the right. */
export function NewsListItem({ news }: { news: News }) {
  const summary = getSummary(news)

  return (
    <article className="group relative flex gap-4 sm:gap-6">
      <NewsImage src={news.image} className={THUMBNAIL} />
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 sm:gap-3">
        <h2 className="line-clamp-3 font-sans leading-[1.5] font-semibold text-gray-1 group-hover:text-primary-700 sm:text-lg">
          {/* The link covers the whole row. */}
          <Link to={`/news/${news.id}`} className="after:absolute after:inset-0">
            {news.title}
          </Link>
        </h2>
        {summary && <p className="line-clamp-2 text-dark-400 max-sm:hidden">{summary}</p>}
        <NewsMeta label={SOURCES[news.source].name} publishedAt={news.publishedAt} />
      </div>
      <BookmarkButton
        news={news}
        className="relative z-10 -mr-2 grid size-10 shrink-0 place-items-center self-start rounded-lg transition-colors hover:bg-primary-50 max-sm:-ml-3"
      />
    </article>
  )
}

export function NewsListItemSkeleton() {
  return (
    <div className="flex gap-4 sm:gap-6">
      <Skeleton className={THUMBNAIL} />
      <div className="flex flex-1 flex-col justify-center gap-3">
        <Skeleton className="h-12" />
        <Skeleton className="h-12 max-sm:hidden" />
        <Skeleton className="h-5 w-1/2" />
      </div>
    </div>
  )
}
