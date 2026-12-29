import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CATEGORIES } from '@/constants/categories'
import { BACKUP_API, CATEGORY_FEEDS, PRIMARY_API } from '@/services/api/feeds'

type Handler = (url: string, signal: AbortSignal) => Response | Promise<Response>

const fetchMock = vi.fn<(url: string, init: { signal: AbortSignal }) => Promise<Response>>()
const respond = (handler: Handler) =>
  fetchMock.mockImplementation(async (url, { signal }) => handler(url, signal))
const calledUrls = () => fetchMock.mock.calls.map(([url]) => url)

const item = (path: string, isoDate: string, title = path) => ({
  title,
  link: `https://www.cnnindonesia.com/${path}`,
  isoDate,
})
const primary = (...items: object[]) => Response.json({ data: items })
const backup = (...items: object[]) => Response.json({ success: true, data: { posts: items } })
/** How the backup API really reports a failure: HTTP 200. */
const backupFailure = () => Response.json({ success: false, message: 'status code 404', data: null })

let service: typeof import('@/services/api/newsService')

beforeEach(async () => {
  vi.useFakeTimers()
  vi.stubGlobal('fetch', fetchMock)
  // The feed cache is module state, so every test loads a fresh copy.
  vi.resetModules()
  service = await import('@/services/api/newsService')
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
  fetchMock.mockReset()
})

/** Runs pending timers (retry delay) while waiting for the result. */
async function settle<T>(promise: Promise<T>): Promise<T> {
  promise.catch(() => {})
  await vi.advanceTimersByTimeAsync(1000)
  return promise
}

describe('CATEGORY_FEEDS', () => {
  it.each(CATEGORIES.map(({ slug }) => slug))('%s has at least two sources', (slug) => {
    const feeds = CATEGORY_FEEDS[slug]
    expect(new Set(feeds.map(({ source }) => source)).size).toBeGreaterThanOrEqual(2)
    expect(feeds.every((feed) => feed.category === slug && (feed.primary || feed.backup))).toBe(true)
  })
})

describe('getCategoryNews', () => {
  it('merges sources newest first and removes repeats', async () => {
    respond((url) =>
      url.startsWith(PRIMARY_API)
        ? primary(item('a', '2026-12-01T00:00:00Z'), item('b', '2026-12-03T00:00:00Z'))
        : backup(item('c', '2026-12-02T00:00:00Z'), item('a?utm=1', '2026-12-01T00:00:00Z')),
    )
    const { articles, failedSources } = await settle(service.getCategoryNews('nasional'))
    expect(articles.map(({ url }) => new URL(url).pathname)).toEqual(['/b', '/c', '/a'])
    expect(failedSources).toEqual([])
  })

  it('uses the backup API when the primary API is down', async () => {
    respond((url) => {
      if (url.startsWith(PRIMARY_API)) throw new TypeError('Failed to fetch')
      return backup(item(url.includes('cnn') ? 'cnn' : 'sindo', '2026-12-01T00:00:00Z'))
    })
    const { articles, failedSources } = await settle(service.getCategoryNews('nasional'))
    expect(articles).toHaveLength(2)
    expect(failedSources).toEqual([])
    expect(calledUrls()).toContain(`${BACKUP_API}cnn/nasional/`)
  })

  it('retries a 5xx once but goes straight to the backup on a 4xx', async () => {
    respond((url) => {
      if (url.includes('cnn-news')) return new Response('', { status: 503 })
      if (url.includes('antara-news')) return new Response('', { status: 400 })
      return backup(item(url, '2026-12-01T00:00:00Z'))
    })
    await settle(service.getCategoryNews('hiburan'))
    expect(calledUrls().filter((url) => url.includes('cnn-news'))).toHaveLength(2)
    expect(calledUrls().filter((url) => url.includes('antara-news'))).toHaveLength(1)
  })

  it('keeps working and reports the source when one source fails', async () => {
    respond((url) =>
      url.includes('sindonews') ? backupFailure() : primary(item('a', '2026-12-01T00:00:00Z')),
    )
    const { articles, failedSources } = await settle(service.getCategoryNews('olahraga'))
    expect(articles).toHaveLength(1)
    expect(failedSources).toEqual(['sindonews'])
  })

  it('throws when every source fails, and can succeed on the next try', async () => {
    respond(backupFailure)
    await expect(settle(service.getCategoryNews('ekonomi'))).rejects.toThrow('No news available')
    respond(() => primary(item('a', '2026-12-01T00:00:00Z')))
    await expect(settle(service.getCategoryNews('ekonomi'))).resolves.toBeDefined()
  })
})

describe('cache and cancellation', () => {
  const FIVE_MINUTES = 5 * 60 * 1000
  const ok = () => primary(item('a', '2026-12-01T00:00:00Z'))

  it('shares one request between callers and reuses the result for five minutes', async () => {
    respond(ok)
    await settle(Promise.all([service.getTopNews(), service.getTopNews()]))
    await settle(service.getTopNews())
    expect(fetchMock).toHaveBeenCalledTimes(1)
    vi.advanceTimersByTime(FIVE_MINUTES)
    await settle(service.getTopNews())
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('returns the old articles when a refresh fails', async () => {
    respond(ok)
    const first = await settle(service.getTopNews())
    vi.advanceTimersByTime(FIVE_MINUTES)
    respond(() => new Response('', { status: 400 }))
    await expect(settle(service.getTopNews())).resolves.toEqual(first)
  })

  it('cancels the network request only after every caller has aborted', async () => {
    let network: AbortSignal | undefined
    respond((_url, signal) => {
      network = signal
      return new Promise((_resolve, reject) => {
        signal.addEventListener('abort', () => reject(signal.reason))
      })
    })
    const [first, second] = [new AbortController(), new AbortController()]
    const results = Promise.allSettled([
      service.getTopNews(first.signal),
      service.getTopNews(second.signal),
    ])
    await vi.advanceTimersByTimeAsync(0)
    first.abort()
    await vi.advanceTimersByTimeAsync(0)
    expect(network?.aborted).toBe(false)
    second.abort()
    await vi.advanceTimersByTimeAsync(0)
    expect(network?.aborted).toBe(true)
    for (const result of await results) {
      expect(result).toMatchObject({ status: 'rejected', reason: { name: 'AbortError' } })
    }
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })
})

describe('getArticle', () => {
  const url = 'https://www.cnnindonesia.com/ekonomi/1/judul'
  const article = item('ekonomi/1/judul', '2026-12-01T00:00:00Z', 'Judul')

  beforeEach(() => localStorage.clear())

  it('uses an article that is already loaded without a new request', async () => {
    respond(() => primary(article))
    await settle(service.getCategoryNews('terbaru'))
    fetchMock.mockClear()
    expect((await settle(service.getArticle(`${url}?utm=1`)))?.title).toBe('Judul')
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('searches only the feeds of the publisher and prefers the real category', async () => {
    respond((requested) => {
      const inFeed = requested.endsWith('cnn-news/ekonomi') || requested.endsWith('cnn-news')
      return primary(inFeed ? article : item('lain', '2026-12-01T00:00:00Z'))
    })
    expect((await settle(service.getArticle(url)))?.category).toBe('ekonomi')
    expect(calledUrls().every((requested) => requested.includes('cnn'))).toBe(true)
  })

  it('still finds an opened article after a reload when every API is down', async () => {
    respond(() => primary(article))
    await settle(service.getArticle(url))
    vi.resetModules()
    service = await import('@/services/api/newsService')
    respond(() => Promise.reject(new TypeError('Failed to fetch')))
    expect((await settle(service.getArticle(url)))?.title).toBe('Judul')
  })

  it('returns null when no feed has it and throws when no feed loads', async () => {
    respond(() => primary(item('lain', '2026-12-01T00:00:00Z')))
    expect(await settle(service.getArticle(url))).toBeNull()

    vi.resetModules()
    service = await import('@/services/api/newsService')
    respond(() => Promise.reject(new TypeError('Failed to fetch')))
    await expect(settle(service.getArticle(url))).rejects.toThrow('No feed of cnn')
  })
})

describe('getAllNews', () => {
  it('keeps a repeated story once, in its own category, and survives a dead source', async () => {
    respond((url) => {
      if (url.includes('sindonews')) return backupFailure()
      const inFeed = url.endsWith('cnn-news') || url.endsWith('cnn-news/olahraga')
      return primary(
        inFeed ? item('sama', '2026-12-05T00:00:00Z') : item(url, '2026-12-01T00:00:00Z'),
      )
    })
    const { articles, failedSources } = await settle(service.getAllNews())
    expect(articles.filter(({ title }) => title === 'sama')).toHaveLength(1)
    expect(articles[0]).toMatchObject({ title: 'sama', category: 'olahraga' })
    expect(failedSources).toEqual(['sindonews'])
  })

  it('throws when every category fails', async () => {
    respond(() => Promise.reject(new TypeError('Failed to fetch')))
    await expect(settle(service.getAllNews())).rejects.toThrow('any category')
  })
})
