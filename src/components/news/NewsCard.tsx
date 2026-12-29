import { Link } from 'react-router-dom'
import { BookmarkButton } from '@/components/bookmarks/BookmarkButton'
import { Skeleton } from '@/components/common/Skeleton'
import { NewsImage } from '@/components/news/NewsImage'
import { NewsMeta } from '@/components/news/NewsMeta'
import { findCategory } from '@/constants/categories'
import { SOURCES } from '@/constants/sources'
import type { News } from '@/types/news'

export function NewsCard({ news }: { news: News }) {
  return (
    <article className="group relative">
      <NewsImage src={news.image} className="aspect-[276/197] w-full rounded-xl" />
      <BookmarkButton
        news={news}
        className="absolute top-3 right-3 z-10 grid size-10 place-items-center rounded-lg bg-white/95 shadow-sm transition-colors"
      />
      <div className="px-2">
        <h3 className="mt-4 line-clamp-3 min-h-[4.875rem] font-sans leading-[1.625] font-semibold text-gray-1 group-hover:text-primary-700">
          {/* The link covers the whole card. */}
          <Link to={`/news/${news.id}`} className="after:absolute after:inset-0">
            {news.title}
          </Link>
        </h3>
        <div className="mt-3">
          <NewsMeta
            label={findCategory(news.category)?.label ?? ''}
            publishedAt={news.publishedAt}
          />
          <p className="mt-1 text-sm text-dark-400">{SOURCES[news.source].name}</p>
        </div>
      </div>
    </article>
  )
}

export function NewsCardSkeleton() {
  return (
    <div>
      <Skeleton className="aspect-[276/197] w-full" />
      <Skeleton className="mt-4 h-[4.875rem]" />
      <Skeleton className="mt-3 h-11 w-2/3" />
    </div>
  )
}
