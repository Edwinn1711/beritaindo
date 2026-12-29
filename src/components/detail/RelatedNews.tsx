import { Link } from 'react-router-dom'
import { SectionTitle } from '@/components/common/SectionTitle'
import { NewsCard, NewsCardSkeleton } from '@/components/news/NewsCard'
import { useCategoryNews } from '@/hooks/useNews'
import type { News } from '@/types/news'
import { getArticleKey } from '@/utils/articleId'

const COUNT = 3

/** The newest articles of the same category. Hidden when there are none. */
export function RelatedNews({ news }: { news: News }) {
  const { state } = useCategoryNews(news.category)
  const key = getArticleKey(news.url)
  const related =
    state.status === 'success'
      ? state.data.articles.filter(({ url }) => getArticleKey(url) !== key).slice(0, COUNT)
      : undefined

  if (state.status === 'error' || related?.length === 0) return null

  return (
    <section>
      <div className="flex items-center justify-between gap-4">
        <SectionTitle title="Berita Terkait" />
        <Link
          to={`/category/${news.category}`}
          className="grid h-13 shrink-0 place-items-center rounded-lg border border-primary-500 bg-tint px-5 text-primary-800 transition-colors hover:bg-primary-100 dark:text-link dark:hover:bg-line"
        >
          Lihat Semua
        </Link>
      </div>
      <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-3 xl:gap-x-9">
        {related
          ? related.map((item) => (
              <li key={item.id}>
                <NewsCard news={item} />
              </li>
            ))
          : Array.from({ length: COUNT }, (_, index) => (
              <li key={index}>
                <NewsCardSkeleton />
              </li>
            ))}
      </ul>
    </section>
  )
}
