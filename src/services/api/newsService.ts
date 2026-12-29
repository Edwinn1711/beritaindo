import { CATEGORIES, type CategorySlug } from '@/constants/categories'
import { findSource } from '@/constants/sources'
import { getFeed, getLoadedArticles } from '@/services/api/feedClient'
import { CATEGORY_FEEDS, TOP_NEWS_FEED } from '@/services/api/feeds'
import { findBookmark } from '@/services/storage/bookmarks'
import { findOpenedArticle, saveOpenedArticle } from '@/services/storage/openedArticles'
import type { CategoryNews, News, SourceId } from '@/types/news'
import { getArticleKey } from '@/utils/articleId'

/** Newest first. Articles without a date go last. */
function byNewest(a: News, b: News): number {
  return (b.publishedAt ?? '').localeCompare(a.publishedAt ?? '')
}

/** Drops repeats: the same page, or the same headline republished by one source. */
function dedupe(articles: News[]): News[] {
  const seen = new Set<string>()
  return articles.filter(({ url, title, source }) => {
    const keys = [getArticleKey(url), `${source}:${title.toLowerCase()}`]
    const isRepeat = keys.some((key) => seen.has(key))
    keys.forEach((key) => seen.add(key))
    return !isRepeat
  })
}

/**
 * Loads every source of a category and merges them. One failing source is
 * reported in failedSources; it throws only when all of them fail.
 */
export async function getCategoryNews(
  category: CategorySlug,
  signal?: AbortSignal,
): Promise<CategoryNews> {
  const feeds = CATEGORY_FEEDS[category]
  const results = await Promise.allSettled(feeds.map((feed) => getFeed(feed, signal)))
  signal?.throwIfAborted()

  const articles: News[] = []
  const failedSources: SourceId[] = []
  const errors: unknown[] = []
  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      articles.push(...result.value)
    } else {
      failedSources.push(feeds[index].source)
      errors.push(result.reason)
    }
  })
  if (articles.length === 0) throw new AggregateError(errors, `No news available for ${category}`)

  return { articles: dedupe(articles.sort(byNewest)), failedSources }
}

/**
 * Loads every category, for search. A story that is in "terbaru" and in its own
 * category is kept once, in its own category.
 */
export async function getAllNews(signal?: AbortSignal): Promise<CategoryNews> {
  const slugs = CATEGORIES.map(({ slug }) => slug)
  const results = await Promise.allSettled(slugs.map((slug) => getCategoryNews(slug, signal)))
  signal?.throwIfAborted()

  const articles: News[] = []
  const failedSources = new Set<SourceId>()
  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      articles.push(...result.value.articles)
      result.value.failedSources.forEach((source) => failedSources.add(source))
    } else {
      CATEGORY_FEEDS[slugs[index]].forEach(({ source }) => failedSources.add(source))
    }
  })
  if (articles.length === 0) throw new Error('No news available in any category')

  const isLatest = ({ category }: News) => Number(category === 'terbaru')
  const unique = dedupe(articles.sort((a, b) => isLatest(a) - isLatest(b)))
  return { articles: unique.sort(byNewest), failedSources: [...failedSources] }
}

/** Stories picked by ANTARA's editors, in their order. This is not a popularity ranking. */
export async function getTopNews(signal?: AbortSignal): Promise<News[]> {
  return dedupe(await getFeed(TOP_NEWS_FEED, signal))
}

/** Loads every feed of one publisher. Throws only when all of them fail. */
async function getSourceArticles(source: SourceId, signal?: AbortSignal): Promise<News[]> {
  const feeds = [...Object.values(CATEGORY_FEEDS).flat(), TOP_NEWS_FEED].filter(
    (feed) => feed.source === source,
  )
  const results = await Promise.allSettled(feeds.map((feed) => getFeed(feed, signal)))
  signal?.throwIfAborted()

  const loaded = results.filter((result) => result.status === 'fulfilled')
  if (loaded.length === 0) {
    const errors = results.map((result) => result.status === 'rejected' && result.reason)
    throw new AggregateError(errors, `No feed of ${source} is available`)
  }
  return loaded.flatMap(({ value }) => value)
}

/**
 * Finds an article by its publisher link. The APIs cannot look up one article,
 * so this checks what is already loaded, then articles opened or saved in this
 * browser, then every feed of the publisher. Returns null when none has it.
 */
export async function getArticle(url: string, signal?: AbortSignal): Promise<News | null> {
  const key = getArticleKey(url)
  const find = (articles: News[]): News | undefined => {
    const matches = articles.filter((news) => getArticleKey(news.url) === key)
    // The same story can be in "terbaru" and in its own category.
    return matches.find(({ category }) => category !== 'terbaru') ?? matches[0]
  }

  let article = find(getLoadedArticles()) ?? findOpenedArticle(url) ?? findBookmark(url)
  if (!article) {
    const source = findSource(new URL(url))
    article = source && find(await getSourceArticles(source, signal))
  }
  if (!article) return null
  saveOpenedArticle(article)
  return article
}
