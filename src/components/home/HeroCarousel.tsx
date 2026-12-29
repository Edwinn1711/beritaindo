import { ArrowUpRight, Calendar, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Skeleton } from '@/components/common/Skeleton'
import { NewsImage } from '@/components/news/NewsImage'
import { findCategory } from '@/constants/categories'
import { SOURCES } from '@/constants/sources'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { News } from '@/types/news'
import { formatDate } from '@/utils/date'
import { getSummary } from '@/utils/summary'

const GRID = 'grid gap-6 lg:grid-cols-[minmax(0,1fr)_49.2%] lg:gap-16'
const IMAGE_BOX = 'relative lg:order-last'
const IMAGE = 'aspect-[637/417] w-full rounded-[1.25rem]'
const BUTTON =
  'grid size-10 place-items-center rounded-lg transition-colors hover:bg-tint hover:text-link'

export function HeroCarousel({ articles }: { articles: News[] }) {
  const [index, setIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [settledIds, setSettledIds] = useState<ReadonlySet<string>>(new Set())
  const isReduced = useReducedMotion()
  if (articles.length === 0) return null

  const canPlay = articles.length > 1 && !isReduced
  const isPlaying = canPlay && !isPaused
  // Only the photo on screen loads at first. The next one follows when it is done,
  // so hidden slides never slow down the visible one.
  const nextIndex = (index + 1) % articles.length
  const isPhotoNeeded = (position: number) =>
    position === index ||
    settledIds.has(articles[position].id) ||
    (position === nextIndex && settledIds.has(articles[index].id))

  const move = (step: number) =>
    setIndex((current) => (current + step + articles.length) % articles.length)

  return (
    <section aria-label="Berita utama" aria-roledescription="carousel" className="group/hero">
      {/* All slides share one grid cell, so the page below never moves. Slides that
          change by themselves are not announced. */}
      <div aria-live={isPlaying ? 'off' : 'polite'} className="grid">
        {articles.map((news, position) => (
          <HeroSlide
            key={news.id}
            news={news}
            isActive={position === index}
            hasPhoto={isPhotoNeeded(position)}
            onPhotoSettled={() => setSettledIds((ids) => new Set(ids).add(news.id))}
            label={`${position + 1} dari ${articles.length}`}
          />
        ))}
      </div>

      {articles.length > 1 && (
        <div className="mt-8 flex items-center justify-center gap-4 text-sm font-medium text-muted lg:mt-12">
          <button
            type="button"
            aria-label="Berita utama sebelumnya"
            onClick={() => move(-1)}
            className={BUTTON}
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <div className="relative">
            <p className="flex gap-7">
              <span>{index + 1}</span> <span>dari</span> <span>{articles.length}</span>
            </p>
            {canPlay && (
              <div
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-2.5 h-0.5 overflow-hidden rounded-full bg-line"
              >
                {/* The bar is also the timer: the next story comes when it is full. */}
                <div
                  key={index}
                  onAnimationEnd={() => move(1)}
                  className={`h-full origin-left animate-timer bg-primary-500 group-has-[[role=group]_a:focus-visible]/hero:[animation-play-state:paused] group-has-[[role=group]:hover]/hero:[animation-play-state:paused] ${
                    isPaused ? '[animation-play-state:paused]' : ''
                  }`}
                />
              </div>
            )}
          </div>
          <button
            type="button"
            aria-label="Berita utama berikutnya"
            onClick={() => move(1)}
            className={BUTTON}
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
          {canPlay && (
            <button
              type="button"
              aria-label={isPaused ? 'Putar otomatis' : 'Hentikan putar otomatis'}
              onClick={() => setIsPaused(!isPaused)}
              className={BUTTON}
            >
              {isPaused ? (
                <Play aria-hidden="true" className="size-4" />
              ) : (
                <Pause aria-hidden="true" className="size-4" />
              )}
            </button>
          )}
        </div>
      )}
    </section>
  )
}

interface HeroSlideProps {
  news: News
  isActive: boolean
  /** False keeps the space of the photo without loading it. */
  hasPhoto: boolean
  onPhotoSettled: () => void
  label: string
}

function HeroSlide({ news, isActive, hasPhoto, onPhotoSettled, label }: HeroSlideProps) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={label}
      // `invisible` also keeps hidden slides away from the keyboard and screen readers.
      className={`${GRID} col-start-1 row-start-1 content-start transition-[opacity,visibility] duration-500 ${
        isActive ? '' : 'invisible opacity-0'
      }`}
    >
      <div className={IMAGE_BOX}>
        {hasPhoto ? (
          <NewsImage
            src={news.image}
            alt={news.title}
            size="large"
            priority={isActive}
            onSettled={onPhotoSettled}
            className={IMAGE}
          />
        ) : (
          <div className={`bg-line ${IMAGE}`} />
        )}
        <span className="absolute top-4 left-4 rounded-full bg-primary-700 px-3.5 py-1.5 text-sm font-semibold text-white shadow-sm">
          {findCategory(news.category)?.label}
        </span>
      </div>
      <div
        className={`transition-transform duration-500 ease-out lg:max-w-[33rem] ${
          isActive ? '' : 'translate-y-3'
        }`}
      >
        <p className="font-medium text-muted">Headline</p>
        <h2 className="mt-3 line-clamp-4 text-[1.75rem] leading-[1.3] text-ink lg:mt-4 lg:text-[2rem] xl:text-hero">
          <Link to={`/news/${news.id}`} className="hover:text-link">
            {news.title}
          </Link>
        </h2>
        <p className="mt-4 line-clamp-3 leading-[1.625] text-body">{getSummary(news)}</p>
        <p className="mt-3 flex flex-wrap items-center gap-x-3 text-sm font-medium text-muted">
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
          className="group/link mt-5 inline-flex items-center gap-2 text-link hover:underline xl:mt-7"
        >
          Baca Selengkapnya
          <ArrowUpRight
            aria-hidden="true"
            className="size-5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
          />
        </Link>
      </div>
    </div>
  )
}

export function HeroSkeleton() {
  return (
    <div>
      <div className={GRID}>
        <Skeleton className={`${IMAGE} lg:order-last`} />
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
