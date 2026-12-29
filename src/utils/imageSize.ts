/** `thumb` for small list photos and previews, `card` for cards, `large` for lead photos. */
export type ImageSize = 'thumb' | 'card' | 'large'

/*
 * ANTARA's image server sends only about 20 KB per second, so a photo that is
 * larger than its box costs seconds. It refuses sizes that it does not know.
 */
const ANTARA_SIZES: Record<ImageSize, string> = {
  thumb: '270x180',
  card: '350x233',
  large: '800x533',
}
const WIDTHS: Record<ImageSize, number> = { thumb: 300, card: 480, large: 800 }

/** Asks the publisher for a photo that fits its box. Unknown servers keep their link. */
export function getSizedImage(src: string, size: ImageSize): string {
  if (!URL.canParse(src)) return src
  const url = new URL(src)
  if (url.hostname === 'img.antaranews.com') {
    url.pathname = url.pathname.replace(/^\/cache\/\d+x\d+\//, `/cache/${ANTARA_SIZES[size]}/`)
  } else if (url.hostname.endsWith('.detik.net.id')) {
    url.searchParams.set('w', String(WIDTHS[size]))
  } else if (url.hostname === 'pict.sindonews.com') {
    url.pathname = url.pathname.replace(/^\/dyn\/\d+\//, `/dyn/${WIDTHS[size]}/`)
  }
  return url.href
}
