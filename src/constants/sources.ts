import type { SourceId } from '@/types/news'

export const SOURCES: Record<SourceId, { name: string; domain: string }> = {
  cnn: { name: 'CNN Indonesia', domain: 'cnnindonesia.com' },
  cnbc: { name: 'CNBC Indonesia', domain: 'cnbcindonesia.com' },
  antara: { name: 'ANTARA News', domain: 'antaranews.com' },
  republika: { name: 'Republika', domain: 'republika.co.id' },
  sindonews: { name: 'SINDOnews', domain: 'sindonews.com' },
}

/** The publisher of an http(s) link, matched by domain or subdomain. */
export function findSource(url: URL): SourceId | undefined {
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return undefined
  return (Object.keys(SOURCES) as SourceId[]).find((id) => {
    const { domain } = SOURCES[id]
    return url.hostname === domain || url.hostname.endsWith(`.${domain}`)
  })
}

export function isPublisherUrl(url: URL): boolean {
  return findSource(url) !== undefined
}
