import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ArticleActions } from '@/components/detail/ArticleActions'
import { NewsImage } from '@/components/news/NewsImage'
import { findCategory } from '@/constants/categories'
import { SOURCES } from '@/constants/sources'
import type { News } from '@/types/news'
import { formatDate } from '@/utils/date'
import { getSummary } from '@/utils/summary'

const DOT = <span aria-hidden="true" className="size-1 rounded-full bg-gray-4" />

export function PublisherLink({ url, children }: { url: string; children: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-lg bg-primary-700 px-6 py-3.5 font-medium text-white transition-colors hover:bg-primary-800"
    >
      {children}
      <ArrowUpRight aria-hidden="true" className="size-5 shrink-0" />
      <span className="sr-only">(tab baru)</span>
    </a>
  )
}

/** Shows only what the API gives: headline, photo and summary, never invented text. */
export function ArticleContent({ news }: { news: News }) {
  const category = findCategory(news.category)
  const source = SOURCES[news.source].name
  const summary = getSummary(news)

  return (
    <article>
      <h1 className="font-title text-[1.625rem] leading-[1.3] font-semibold text-ink sm:text-[2.25rem] sm:leading-[1.25]">
        {news.title}
      </h1>
      <p className="mt-4 flex flex-wrap items-center gap-x-3 text-sm text-muted sm:mt-6 sm:gap-x-4 sm:text-base">
        {category && (
          <Link
            to={`/category/${category.slug}`}
            className="font-semibold text-link hover:underline"
          >
            {category.label}
          </Link>
        )}
        {news.publishedAt && (
          <>
            {DOT}
            <time dateTime={news.publishedAt}>{formatDate(news.publishedAt)}</time>
          </>
        )}
        {DOT}
        <span>{source}</span>
      </p>

      <div className="mt-5">
        <ArticleActions news={news} />
      </div>

      <figure className="mt-6 sm:mt-9">
        <NewsImage
          src={news.image}
          alt={news.title}
          size="large"
          priority
          className="aspect-[854/534] w-full rounded-[1.25rem]"
        />
        {news.image && <figcaption className="mt-3 text-muted">Gambar: {source}</figcaption>}
      </figure>

      <div className="mt-10 leading-[1.625] text-dark-500 dark:text-body xl:mt-18">
        {summary && <p className="mb-6 text-lg">{summary}</p>}
        <p className="mb-5">
          {summary
            ? `Ini adalah ringkasan dari ${source}. Artikel lengkapnya tersedia di situs penerbit.`
            : `${source} tidak menyertakan ringkasan. Artikel lengkapnya tersedia di situs penerbit.`}
        </p>
        <PublisherLink url={news.url}>{`Baca di ${source}`}</PublisherLink>
      </div>
    </article>
  )
}
