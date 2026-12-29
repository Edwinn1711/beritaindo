import { describe, expect, it } from 'vitest'
import type { Feed } from '@/services/api/feeds'
import { extractItems, normalizeItem } from '@/services/api/normalize'

const feed: Feed = { source: 'cnn', category: 'nasional', primary: 'x' }
const link = 'https://www.cnnindonesia.com/ekonomi/1/judul'

describe('extractItems', () => {
  it('reads both API shapes', () => {
    expect(extractItems({ data: [1] })).toEqual([1])
    expect(extractItems({ success: true, data: { posts: [2] } })).toEqual([2])
  })

  it.each([
    { success: false, message: 'Request failed with status code 404', data: null },
    { message: 'Something error' },
    { data: [] },
    { success: true, data: { posts: [] } },
    null,
    '<html>',
  ])('throws on unusable response %j', (body) => {
    expect(() => extractItems(body)).toThrow('Unusable API response')
  })
})

describe('normalizeItem', () => {
  it('maps the primary API shape', () => {
    const news = normalizeItem(
      {
        title: ' Judul ',
        link: `${link}#top`,
        contentSnippet: 'Ringkasan',
        isoDate: '2026-12-29T10:00:00.000Z',
        image: {
          small: 'https://akcdn.detik.net.id/a.jpeg?w=360&q=90',
          large: 'https://akcdn.detik.net.id/a.jpeg?w=360&q=100',
        },
      },
      feed,
    )
    expect(news).toMatchObject({
      title: 'Judul',
      description: 'Ringkasan',
      url: link,
      image: 'https://akcdn.detik.net.id/a.jpeg?w=800&q=80',
      publishedAt: '2026-12-29T10:00:00.000Z',
      source: 'cnn',
      category: 'nasional',
    })
  })

  it('maps the backup API shape and gives the same id', () => {
    const backup = normalizeItem(
      { title: 'A', link, description: 'B', pubDate: '2026-12-29T10:00:00Z', thumbnail: 'https://img.antaranews.com/a.jpg' },
      feed,
    )
    expect(backup).toMatchObject({ image: 'https://img.antaranews.com/a.jpg', description: 'B' })
    expect(backup?.id).toBe(normalizeItem({ title: 'A', link }, feed)?.id)
  })

  it('decodes entities and drops markup', () => {
    const news = normalizeItem(
      { title: 'Alc&aacute;zar &quot;juara&quot;', link, description: '<b>ANTARA</b> -&nbsp;Isi <script>x()</script>' },
      feed,
    )
    expect(news?.title).toBe('Alcázar "juara"')
    expect(news?.description).toContain('ANTARA - Isi')
    expect(news?.description).not.toContain('<')
  })

  it('uses null for missing or invalid optional fields', () => {
    expect(normalizeItem({ title: 'A', link, pubDate: 'kemarin', image: 'x' }, feed)).toMatchObject({
      description: '',
      image: null,
      publishedAt: null,
    })
  })

  it('takes the real section for items in the latest feed', () => {
    const latest: Feed = { ...feed, category: 'terbaru' }
    expect(normalizeItem({ title: 'A', link }, latest)?.category).toBe('ekonomi')
    expect(
      normalizeItem({ title: 'A', link: 'https://www.cnnindonesia.com/tv/1/a' }, latest)?.category,
    ).toBe('terbaru')
  })

  it.each([
    ['market', 'ekonomi'],
    ['tech', 'teknologi'],
    ['lifestyle', 'gaya-hidup'],
    ['news', 'terbaru'],
  ])('maps the CNBC section %s to %s', (section, category) => {
    const latest: Feed = { ...feed, source: 'cnbc', category: 'terbaru' }
    const item = { title: 'A', link: `https://www.cnbcindonesia.com/${section}/1/a` }
    expect(normalizeItem(item, latest)?.category).toBe(category)
  })

  it.each([
    { link },
    { title: 'A' },
    { title: 'A', link: 'javascript:alert(1)' },
    { title: 'A', link: 'https://evil.example/a' },
    null,
  ])('skips unusable item %j', (item) => {
    expect(normalizeItem(item, feed)).toBeNull()
  })
})
