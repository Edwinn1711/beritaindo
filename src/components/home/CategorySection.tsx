import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { SectionTitle } from '@/components/common/SectionTitle'
import { Skeleton } from '@/components/common/Skeleton'
import { NewsImage } from '@/components/news/NewsImage'
import { NewsMeta } from '@/components/news/NewsMeta'
import { type CategorySlug, findCategory } from '@/constants/categories'
import { SOURCES } from '@/constants/sources'
import { useCategoryNews } from '@/hooks/useNews'
import { useNearViewport } from '@/hooks/useNearViewport'
import type { News } from '@/types/news'
import { formatDate } from '@/utils/date'

const ROW_COUNT = 3
const LEAD = 'min-h-80 rounded-[1.25rem] lg:min-h-[27rem]'
const THUMBNAIL = 'aspect-[4/3] w-28 shrink-0 rounded-xl sm:w-40'

interface CategorySectionProps {
  slug: CategorySlug
  /** Articles already shown at the top of the page. */
  excludeIds: ReadonlySet<string>
  /** Puts the large story on the right, so that sections in a row differ. */
  isReversed?: boolean
}

/** One large story with three smaller ones. It loads only when scrolled close to. */
export function CategorySection({ slug, ...props }: CategorySectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isNear = useNearViewport(ref)

  return (
    <div ref={ref}>
      {isNear ? (
        <LoadedSection slug={slug} {...props} />
      ) : (
        <SectionLayout slug={slug} isReversed={props.isReversed} />
      )}
    </div>
  )
}

function LoadedSection({ slug, excludeIds, isReversed }: CategorySectionProps) {
  const { state } = useCategoryNews(slug)
  // The rest of the homepage still works, so a failed section is left out.
  if (state.status === 'error') return null

  const articles =
    state.status === 'success' ? state.data.articles.filter(({ id }) => !excludeIds.has(id)) : undefined
  // The large story needs a photo.
  const lead = articles?.find(({ image }) => image) ?? articles?.[0]
  const rows = articles?.filter((news) => news !== lead).slice(0, ROW_COUNT)

  return <SectionLayout slug={slug} isReversed={isReversed} lead={lead} rows={rows} />
}

interface SectionLayoutProps {
  slug: CategorySlug
  isReversed?: boolean
  /** Undefined while loading. */
  lead?: News
  rows?: News[]
}

function SectionLayout({ slug, isReversed, lead, rows }: SectionLayoutProps) {
  const label = findCategory(slug)?.label ?? ''

  return (
    <section>
      <div className="flex items-center justify-between gap-4">
        <SectionTitle title={label} />
        <Link
          to={`/category/${slug}`}
          aria-label={`Lihat semua berita ${label}`}
          className="group/link flex h-10 shrink-0 items-center gap-2 font-medium text-link hover:underline"
        >
          Lihat Semua
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover/link:translate-x-1"
          />
        </Link>
      </div>
      <div className="mt-8 grid gap-8 lg:mt-11 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12 xl:gap-16">
        <div className={isReversed ? 'lg:order-last' : ''}>
          {lead ? <LeadStory news={lead} /> : <Skeleton className={LEAD} />}
        </div>
        <ul className="flex flex-col justify-between gap-6">
          {rows
            ? rows.map((news) => (
                <li key={news.id}>
                  <RowStory news={news} />
                </li>
              ))
            : Array.from({ length: ROW_COUNT }, (_, index) => (
                <li key={index} className="flex gap-4 sm:gap-6">
                  <Skeleton className={THUMBNAIL} />
                  <Skeleton className="h-20 flex-1" />
                </li>
              ))}
        </ul>
      </div>
    </section>
  )
}

function LeadStory({ news }: { news: News }) {
  return (
    <article className={`group relative isolate flex items-end overflow-hidden bg-dark-700 ${LEAD}`}>
      <NewsImage src={news.image} size="large" className="absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/55 via-45% to-transparent" />
      <div className="p-6 text-white sm:p-8">
        <h3 className="line-clamp-3 text-[1.375rem] leading-[1.35] sm:text-[1.75rem]">
          <Link
            to={`/news/${news.id}`}
            className="outline-offset-[-4px] after:absolute after:inset-0 focus-visible:outline-white"
          >
            {news.title}
          </Link>
        </h3>
        <p className="mt-3 flex flex-wrap gap-x-3 text-sm font-medium">
          <span>{SOURCES[news.source].name}</span>
          {news.publishedAt && (
            <time dateTime={news.publishedAt}>{formatDate(news.publishedAt, 'long')}</time>
          )}
        </p>
      </div>
    </article>
  )
}

function RowStory({ news }: { news: News }) {
  return (
    <article className="group relative flex items-center gap-4 sm:gap-6">
      <NewsImage src={news.image} size="thumb" className={THUMBNAIL} />
      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:gap-3">
        <h3 className="line-clamp-3 font-sans leading-[1.5] font-semibold text-ink group-hover:text-link sm:text-lg">
          <Link to={`/news/${news.id}`} className="after:absolute after:inset-0">
            {news.title}
          </Link>
        </h3>
        <NewsMeta label={SOURCES[news.source].name} publishedAt={news.publishedAt} />
      </div>
    </article>
  )
}
