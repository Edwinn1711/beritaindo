import { BACKUP_API, PRIMARY_API, type Feed } from '@/services/api/feeds'
import { fetchJson } from '@/services/api/http'
import { extractItems, normalizeItem } from '@/services/api/normalize'
import type { News } from '@/types/news'

const CACHE_TTL_MS = 5 * 60 * 1000

interface PendingRequest {
  promise: Promise<News[]>
  controller: AbortController
  waiters: number
}

const cache = new Map<Feed, { articles: News[]; expiresAt: number }>()
const pending = new Map<Feed, PendingRequest>()

/** Every article loaded so far, including feeds that are due for a refresh. */
export function getLoadedArticles(): News[] {
  return [...cache.values()].flatMap(({ articles }) => articles)
}

/** Tries the primary API, then the backup API. */
async function loadFeed(feed: Feed, signal: AbortSignal): Promise<News[]> {
  const urls: string[] = []
  if (feed.primary) urls.push(PRIMARY_API + feed.primary)
  if (feed.backup) urls.push(BACKUP_API + feed.backup)

  const errors: unknown[] = []
  for (const url of urls) {
    try {
      const items = extractItems(await fetchJson(url, signal))
      const articles = items.flatMap((item) => normalizeItem(item, feed) ?? [])
      if (articles.length === 0) throw new Error(`No usable articles from ${url}`)
      return articles
    } catch (error) {
      signal.throwIfAborted()
      errors.push(error)
    }
  }
  throw new AggregateError(errors, `Feed ${feed.source}/${feed.category} failed`)
}

function startRequest(feed: Feed): PendingRequest {
  const controller = new AbortController()
  const promise = loadFeed(feed, controller.signal)
    .then(
      (articles) => {
        cache.set(feed, { articles, expiresAt: Date.now() + CACHE_TTL_MS })
        return articles
      },
      (error: unknown) => {
        // Old news beats an error page when a refresh fails.
        const stale = cache.get(feed)
        if (stale && !controller.signal.aborted) return stale.articles
        throw error
      },
    )
    .finally(() => {
      if (pending.get(feed) === entry) pending.delete(feed)
    })
  const entry: PendingRequest = { promise, controller, waiters: 0 }
  pending.set(feed, entry)
  return entry
}

/** Settles with the promise, or rejects as soon as the signal aborts. */
function withAbort<T>(promise: Promise<T>, signal?: AbortSignal): Promise<T> {
  if (!signal) return promise
  return new Promise((resolve, reject) => {
    const onAbort = () => reject(signal.reason)
    signal.addEventListener('abort', onAbort, { once: true })
    promise.then(resolve, reject).finally(() => signal.removeEventListener('abort', onAbort))
  })
}

/**
 * Returns a feed from the cache or the network. Callers asking for the same feed
 * share one request, which is cancelled only once every caller has aborted.
 */
export async function getFeed(feed: Feed, signal?: AbortSignal): Promise<News[]> {
  signal?.throwIfAborted()
  const cached = cache.get(feed)
  if (cached && cached.expiresAt > Date.now()) return cached.articles

  const request = pending.get(feed) ?? startRequest(feed)
  request.waiters += 1
  try {
    return await withAbort(request.promise, signal)
  } finally {
    request.waiters -= 1
    if (request.waiters === 0 && pending.get(feed) === request) {
      pending.delete(feed)
      request.controller.abort()
    }
  }
}
