import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  findBookmark,
  getBookmarks,
  subscribeBookmarks,
  toggleBookmark,
} from '@/services/storage/bookmarks'
import { addComment, readComments, removeComment } from '@/services/storage/comments'
import { findOpenedArticle, saveOpenedArticle } from '@/services/storage/openedArticles'
import type { News } from '@/types/news'
import { encodeArticleId } from '@/utils/articleId'

const makeNews = (path: string, extra: Partial<News> = {}): News => {
  const url = `https://www.cnnindonesia.com/${path}`
  return {
    id: encodeArticleId(url),
    title: path,
    description: '',
    url,
    image: null,
    publishedAt: '2026-12-29T00:00:00.000Z',
    source: 'cnn',
    category: 'nasional',
    ...extra,
  }
}

beforeEach(() => localStorage.clear())

describe('opened articles', () => {
  it('finds a saved article even when the link has another query', () => {
    saveOpenedArticle(makeNews('a'))
    expect(findOpenedArticle('https://www.cnnindonesia.com/a?utm=1')?.title).toBe('a')
    expect(findOpenedArticle('https://www.cnnindonesia.com/b')).toBeUndefined()
  })

  it('keeps the 50 most recently opened articles', () => {
    for (let index = 0; index <= 50; index += 1) saveOpenedArticle(makeNews(`n${index}`))
    expect(findOpenedArticle('https://www.cnnindonesia.com/n0')).toBeUndefined()
    expect(findOpenedArticle('https://www.cnnindonesia.com/n50')).toBeDefined()
  })

  it('ignores broken or tampered entries', () => {
    const tampered = [
      { ...makeNews('a'), url: 'javascript:alert(1)' },
      { ...makeNews('b'), source: 'toString' },
      { ...makeNews('c'), publishedAt: 'kemarin' },
      null,
    ]
    localStorage.setItem('beritaindo:opened-articles', JSON.stringify(tampered))
    for (const path of ['a', 'b', 'c']) {
      expect(findOpenedArticle(`https://www.cnnindonesia.com/${path}`)).toBeUndefined()
    }
    localStorage.setItem('beritaindo:opened-articles', '{rusak')
    expect(findOpenedArticle('https://www.cnnindonesia.com/a')).toBeUndefined()
  })
})

describe('bookmarks', () => {
  /** What the browser does when another tab clears the storage. */
  const notifyCleared = () => window.dispatchEvent(new StorageEvent('storage', { key: null }))

  it('saves, removes, and tells subscribers', () => {
    const listener = vi.fn()
    const unsubscribe = subscribeBookmarks(listener)
    notifyCleared()
    listener.mockClear()

    expect(toggleBookmark(makeNews('a'))).toBe('saved')
    expect(toggleBookmark(makeNews('b'))).toBe('saved')
    expect(getBookmarks().map(({ title }) => title)).toEqual(['b', 'a'])
    expect(getBookmarks()).toBe(getBookmarks())
    expect(findBookmark('https://www.cnnindonesia.com/a?utm=1')).toBeDefined()

    expect(toggleBookmark(makeNews('a'))).toBe('removed')
    expect(getBookmarks().map(({ title }) => title)).toEqual(['b'])
    expect(listener).toHaveBeenCalledTimes(3)
    unsubscribe()
  })

  it('picks up and keeps changes made by another tab', () => {
    const unsubscribe = subscribeBookmarks(() => {})
    localStorage.setItem('beritaindo:bookmarks', JSON.stringify([makeNews('lain')]))
    window.dispatchEvent(new StorageEvent('storage', { key: 'beritaindo:bookmarks' }))
    expect(getBookmarks().map(({ title }) => title)).toEqual(['lain'])
    toggleBookmark(makeNews('a'))
    expect(getBookmarks()).toHaveLength(2)
    unsubscribe()
  })

  it('reports when the browser refuses to save', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => null,
      setItem: () => {
        throw new DOMException('full', 'QuotaExceededError')
      },
    })
    expect(toggleBookmark(makeNews('a'))).toBe('failed')
    vi.unstubAllGlobals()
  })
})

describe('comments', () => {
  it('stores comments per article, newest first', () => {
    addComment('x/a', 'satu')
    addComment('x/a', 'dua')
    addComment('x/b', 'lain')
    expect(readComments('x/a').map(({ text }) => text)).toEqual(['dua', 'satu'])
    removeComment('x/a', readComments('x/a')[0].id)
    expect(readComments('x/a').map(({ text }) => text)).toEqual(['satu'])
    expect(readComments('x/b')).toHaveLength(1)
  })

  it('returns null when the browser refuses to save', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => null,
      setItem: () => {
        throw new DOMException('full', 'QuotaExceededError')
      },
    })
    expect(addComment('x/a', 'satu')).toBeNull()
    vi.unstubAllGlobals()
  })
})
