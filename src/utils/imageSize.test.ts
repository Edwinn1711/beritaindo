import { describe, expect, it } from 'vitest'
import { getSizedImage } from '@/utils/imageSize'

describe('getSizedImage', () => {
  it.each([
    ['https://img.antaranews.com/cache/800x533/2026/12/a.jpg', 'thumb', '/cache/270x180/2026/12/a.jpg'],
    ['https://img.antaranews.com/cache/800x533/2026/12/a.jpg', 'card', '/cache/350x233/2026/12/a.jpg'],
    ['https://akcdn.detik.net.id/visual/a.jpeg?w=800&q=80', 'card', '/visual/a.jpeg?w=480&q=80'],
    ['https://pict.sindonews.com/dyn/850/pena/a.jpg', 'thumb', '/dyn/300/pena/a.jpg'],
  ] as const)('resizes %s to %s', (src, size, expected) => {
    expect(getSizedImage(src, size)).toBe(new URL(expected, src).href)
  })

  it.each(['https://cdn.republika.co.id/uploads/a.png', 'https://img.antaranews.com/other/a.jpg', 'a.jpg'])(
    'keeps %s',
    (src) => {
      expect(getSizedImage(src, 'thumb')).toBe(src)
    },
  )
})
