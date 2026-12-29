import { getStoreName, writeStore } from '@/services/storage/localStore'
import { readNewsList } from '@/services/storage/newsStore'
import type { News } from '@/types/news'
import { getArticleKey } from '@/utils/articleId'

const STORE_KEY = 'bookmarks'

// Kept between reads so React sees the same array until something changes.
let bookmarks: News[] | undefined
const listeners = new Set<() => void>()

function refresh() {
  bookmarks = undefined
  listeners.forEach((listener) => listener())
}

/** Another tab changed the storage. The key is null when all of it was cleared. */
function onStorage({ key }: StorageEvent) {
  if (key === null || key === getStoreName(STORE_KEY)) refresh()
}

export function subscribeBookmarks(listener: () => void): () => void {
  if (listeners.size === 0) window.addEventListener('storage', onStorage)
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) window.removeEventListener('storage', onStorage)
  }
}

/** Saved articles, most recently saved first. */
export function getBookmarks(): News[] {
  bookmarks ??= readNewsList(STORE_KEY)
  return bookmarks
}

export function findBookmark(url: string): News | undefined {
  const key = getArticleKey(url)
  return getBookmarks().find((news) => getArticleKey(news.url) === key)
}

/** Saves or removes an article. 'failed' means the browser refused to store it. */
export function toggleBookmark(article: News): 'saved' | 'removed' | 'failed' {
  const key = getArticleKey(article.url)
  const current = readNewsList(STORE_KEY)
  const others = current.filter((news) => getArticleKey(news.url) !== key)
  const isSaved = others.length < current.length

  if (!writeStore(STORE_KEY, isSaved ? others : [article, ...others])) return 'failed'
  refresh()
  return isSaved ? 'removed' : 'saved'
}
