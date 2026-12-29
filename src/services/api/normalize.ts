import { type CategorySlug, findCategory } from '@/constants/categories'
import { isPublisherUrl } from '@/constants/sources'
import type { Feed } from '@/services/api/feeds'
import type { News } from '@/types/news'
import { encodeArticleId } from '@/utils/articleId'

type RawItem = Record<string, unknown>

const isObject = (value: unknown): value is RawItem => typeof value === 'object' && value !== null

/**
 * Finds the article list in a response from either API.
 * Primary: { data: [...] }. Backup: { success, data: { posts: [...] } }.
 * Throws when there is none, because the backup API reports failures as
 * HTTP 200 with success: false.
 */
export function extractItems(body: unknown): unknown[] {
  if (isObject(body) && body.success !== false) {
    const items = isObject(body.data) && 'posts' in body.data ? body.data.posts : body.data
    if (Array.isArray(items) && items.length > 0) return items
  }
  const message = isObject(body) && typeof body.message === 'string' ? body.message : 'no articles'
  throw new Error(`Unusable API response: ${message}`)
}

/** Turns feed text into plain text: decodes entities, drops tags, collapses spaces. */
function toPlainText(value: unknown): string {
  if (typeof value !== 'string') return ''
  const text = /[&<]/.test(value)
    ? (new DOMParser().parseFromString(value, 'text/html').body.textContent ?? '')
    : value
  return text.replace(/\s+/g, ' ').trim()
}

function parseUrl(value: unknown): URL | null {
  return typeof value === 'string' && URL.canParse(value) ? new URL(value) : null
}

function toImage(item: RawItem): string | null {
  const { image } = item
  const url = parseUrl(isObject(image) ? (image.large ?? image.small) : (image ?? item.thumbnail))
  if (!url) return null
  // CNN and CNBC images are resized by query string. Ask for one size that is
  // sharp enough for the hero without the full-quality file the feeds link to.
  if (url.hostname.endsWith('.detik.net.id')) {
    url.searchParams.set('w', '800')
    url.searchParams.set('q', '80')
  }
  return url.href
}

function toIsoDate(value: unknown): string | null {
  const date = typeof value === 'string' ? new Date(value) : null
  return date && !Number.isNaN(date.getTime()) ? date.toISOString() : null
}

// CNBC's own section names, matching the feeds that each category uses.
const CNBC_SECTIONS: Partial<Record<string, CategorySlug>> = {
  market: 'ekonomi',
  tech: 'teknologi',
  lifestyle: 'gaya-hidup',
}

/** CNN and CNBC links start with the section, which says more than "terbaru". */
function findSection(url: URL, feed: Feed): CategorySlug | undefined {
  if (feed.category !== 'terbaru') return undefined
  const section = url.pathname.split('/')[1]
  return feed.source === 'cnbc' ? CNBC_SECTIONS[section] : findCategory(section)?.slug
}

/** Returns null for items without a title or a link to a known publisher. */
export function normalizeItem(item: unknown, feed: Feed): News | null {
  if (!isObject(item)) return null
  const title = toPlainText(item.title)
  const url = parseUrl(item.link)
  if (!title || !url || !isPublisherUrl(url)) return null
  url.hash = ''

  return {
    id: encodeArticleId(url.href),
    title,
    description: toPlainText(item.contentSnippet ?? item.description ?? item.content),
    url: url.href,
    image: toImage(item),
    publishedAt: toIsoDate(item.isoDate ?? item.pubDate),
    source: feed.source,
    category: findSection(url, feed) ?? feed.category,
  }
}
