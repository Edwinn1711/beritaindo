import { describe, expect, it } from 'vitest'
import { decodeArticleId, encodeArticleId } from '@/utils/articleId'

describe('articleId', () => {
  it.each([
    'https://www.cnnindonesia.com/nasional/20261229163314-12-1444148/judul-berita',
    'https://nasional.sindonews.com/read/1788303/13/judul?x=1&y=a%20b',
    'https://www.antaranews.com/berita/1/béda-é',
  ])('round-trips %s in a URL-safe form', (url) => {
    const id = encodeArticleId(url)
    expect(id).toMatch(/^[\w-]+$/)
    expect(decodeArticleId(id)).toBe(new URL(url).href)
  })

  it('rejects broken ids and links outside the known publishers', () => {
    expect(decodeArticleId('***')).toBeNull()
    expect(decodeArticleId('abc')).toBeNull()
    expect(decodeArticleId(encodeArticleId('https://evil.example/a'))).toBeNull()
    expect(decodeArticleId(encodeArticleId('https://fakecnnindonesia.com/a'))).toBeNull()
    expect(decodeArticleId(btoa('javascript:alert(1)//cnnindonesia.com'))).toBeNull()
  })
})
