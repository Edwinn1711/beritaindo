import { findCategory } from '@/constants/categories'
import { SOURCES } from '@/constants/sources'
import { readStore } from '@/services/storage/localStore'
import type { News } from '@/types/news'
import { decodeArticleId } from '@/utils/articleId'

/** Storage can hold data from an older version of the site, so check it. */
function isNews(value: unknown): value is News {
  if (typeof value !== 'object' || value === null) return false
  const news = value as Partial<Record<keyof News, unknown>>
  return (
    typeof news.id === 'string' &&
    decodeArticleId(news.id) === news.url &&
    typeof news.title === 'string' &&
    typeof news.description === 'string' &&
    (news.image === null || typeof news.image === 'string') &&
    (news.publishedAt === null ||
      (typeof news.publishedAt === 'string' && !Number.isNaN(Date.parse(news.publishedAt)))) &&
    typeof news.source === 'string' &&
    Object.hasOwn(SOURCES, news.source) &&
    typeof news.category === 'string' &&
    findCategory(news.category) !== undefined
  )
}

/** Reads a stored list of articles and skips entries that are not usable. */
export function readNewsList(key: string): News[] {
  const stored = readStore(key)
  return Array.isArray(stored) ? stored.filter(isNews) : []
}
