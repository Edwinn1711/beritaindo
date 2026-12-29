import { ErrorState } from '@/components/common/ErrorState'
import { PageTitle } from '@/components/common/PageTitle'
import { Reveal } from '@/components/common/Reveal'
import { CategorySection } from '@/components/home/CategorySection'
import { CategoryShortcuts } from '@/components/home/CategoryShortcuts'
import { HeroCarousel, HeroSkeleton } from '@/components/home/HeroCarousel'
import { PopularNews } from '@/components/home/PopularNews'
import { RecommendedNews } from '@/components/home/RecommendedNews'
import { SocialBanner } from '@/components/home/SocialBanner'
import type { CategorySlug } from '@/constants/categories'
import { SITE_NAME, SITE_TAGLINE } from '@/constants/site'
import { useCategoryNews, useTopNews } from '@/hooks/useNews'
import type { News } from '@/types/news'
import { mixSources } from '@/utils/mixSources'

const HERO_COUNT = 5
const POPULAR_COUNT = 3
const SECTIONS: CategorySlug[] = ['nasional', 'ekonomi', 'olahraga', 'teknologi']

/** One article with a photo for each category, newest first. */
function pickPhotos(articles: News[]): News[] {
  const byCategory = new Map<string, News>()
  for (const news of articles) {
    if (news.image && news.category !== 'terbaru' && !byCategory.has(news.category)) {
      byCategory.set(news.category, news)
    }
  }
  return [...byCategory.values()]
}

export function HomePage() {
  const { state: latest, retry } = useCategoryNews('terbaru')
  const { state: top } = useTopNews()

  const articles = latest.status === 'success' ? latest.data.articles : undefined
  const hero = articles && mixSources(articles.filter(({ image }) => image), HERO_COUNT)
  const heroIds = new Set(hero?.map(({ id }) => id))
  const rest = articles?.filter(({ id }) => !heroIds.has(id))

  // The top feed has no backup API, so fall back to the latest news.
  const topNews = top.status === 'success' ? top.data : undefined
  const isPopularLoading = top.status === 'loading' || latest.status === 'loading'
  const popular = (topNews ?? rest ?? []).filter(({ id }) => !heroIds.has(id))

  return (
    <div className="container-page space-y-20 py-8 lg:space-y-32 lg:pt-18 lg:pb-32 xl:space-y-37 xl:pb-45">
      <PageTitle />
      <h1 className="sr-only">
        {SITE_NAME}: {SITE_TAGLINE}
      </h1>

      {latest.status === 'error' ? (
        <ErrorState onRetry={retry} />
      ) : hero ? (
        <HeroCarousel articles={hero} />
      ) : (
        <HeroSkeleton />
      )}

      {(isPopularLoading || popular.length > 0) && (
        <PopularNews
          title={top.status === 'error' ? 'Berita Terbaru' : 'Berita Terpopuler'}
          note={
            top.status === 'error'
              ? undefined
              : 'Pilihan redaksi ANTARA News, bukan berdasarkan jumlah pembaca'
          }
          articles={isPopularLoading ? undefined : popular.slice(0, POPULAR_COUNT)}
        />
      )}

      <Reveal>
        <CategoryShortcuts />
      </Reveal>

      {latest.status !== 'error' && <RecommendedNews articles={rest} />}

      {SECTIONS.map((slug, index) => (
        <Reveal key={slug}>
          <CategorySection slug={slug} excludeIds={heroIds} isReversed={index % 2 === 1} />
        </Reveal>
      ))}

      <Reveal>
        <SocialBanner photos={pickPhotos(rest ?? [])} />
      </Reveal>
    </div>
  )
}
