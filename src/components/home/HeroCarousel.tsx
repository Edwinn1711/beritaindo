import { ArrowUpRight, Calendar, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Skeleton } from '@/components/common/Skeleton'
import { NewsImage } from '@/components/news/NewsImage'
import { SOURCES } from '@/constants/sources'
import type { News } from '@/types/news'
import { formatDate } from '@/utils/date'
import { getSummary } from '@/utils/summary'

const GRID = 'grid gap-6 lg:grid-cols-[minmax(0,1fr)_49.2%] lg:gap-16'
const IMAGE = 'aspect-[637/417] w-full rounded-[1.25rem] lg:order-last'

export function HeroCarousel({ articles }: { articles: News[] }) {
  const [index, setIndex] = useState(0)
  const news = articles[index]
  if (!news) return null

  const move = (step: number) =>
    setIndex((current) => (current + step + articles.length) % articles.length)

  return (
    <section aria-label="Berita utama" aria-roledescription="carousel">
      <div aria-live="polite" className={GRID}>
        <NewsImage src={news.image} alt={news.title} priority className={IMAGE} />
        <div className="lg:max-w-[33rem]">
          <p className="font-medium text-dark-400">Headline</p>
          <h2 className="mt-3 line-clamp-4 text-[1.75rem] leading-[1.3] text-gray-1 lg:mt-4 lg:text-[2rem] xl:text-hero">
            <Link to={`/news/${news.id}`} className="hover:text-primary-700">
              {news.title}
            </Link>
          </h2>
          <p className="mt-4 line-clamp-3 leading-[1.625] text-gray-2">{getSummary(news)}</p>
          <p className="mt-3 flex flex-wrap items-center gap-x-3 text-sm font-medium text-dark-400">
            {news.publishedAt && (
              <span className="flex items-center gap-2">
                <Calendar aria-hidden="true" className="size-4" />
                <time dateTime={news.publishedAt}>{formatDate(news.publishedAt, 'long')}</time>
              </span>
            )}
            <span>{SOURCES[news.source].name}</span>
          </p>
          <Link
            to={`/news/${news.id}`}
            className="mt-5 inline-flex items-center gap-2 text-primary-700 hover:underline xl:mt-7"
          >
            Baca Selengkapnya
            <ArrowUpRight aria-hidden="true" className="size-5" />
          </Link>
        </div>
      </div>

      {articles.length > 1 && (
        <div className="mt-8 flex items-center justify-center gap-4 text-sm font-medium text-dark-400 lg:mt-12">
          <button
            type="button"
            aria-label="Berita utama sebelumnya"
            onClick={() => move(-1)}
            className="grid size-10 place-items-center rounded-lg transition-colors hover:bg-primary-50 hover:text-primary-700"
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <p className="flex gap-7">
            <span>{index + 1}</span> <span>dari</span> <span>{articles.length}</span>
          </p>
          <button
            type="button"
            aria-label="Berita utama berikutnya"
            onClick={() => move(1)}
            className="grid size-10 place-items-center rounded-lg transition-colors hover:bg-primary-50 hover:text-primary-700"
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      )}
    </section>
  )
}

export function HeroSkeleton() {
  return (
    <div>
      <div className={GRID}>
        <Skeleton className={IMAGE} />
        <div className="lg:max-w-[33rem]">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="mt-4 h-36" />
          <Skeleton className="mt-4 h-20" />
          <Skeleton className="mt-3 h-5 w-48" />
          <Skeleton className="mt-7 h-6 w-40" />
        </div>
      </div>
      <Skeleton className="mx-auto mt-8 h-10 w-52 lg:mt-12" />
    </div>
  )
}
