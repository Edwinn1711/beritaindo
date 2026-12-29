import { isPublisherUrl } from '@/constants/sources'

/*
 * The APIs have no article id, so the id is the publisher link in base64url.
 * That keeps /news/:id useful after an article has dropped out of the feeds:
 * the original link can still be recovered from the address alone.
 */

/** Identifies the page behind a link. Feeds add different tracking queries to it. */
export function getArticleKey(url: string): string {
  const { hostname, pathname } = new URL(url)
  return hostname + pathname
}

export function encodeArticleId(url: string): string {
  // URL#href is always ASCII, which is what btoa needs.
  return btoa(new URL(url).href).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

/** Returns the publisher link, or null if the id is broken or points anywhere else. */
export function decodeArticleId(id: string): string | null {
  try {
    const url = new URL(atob(id.replace(/-/g, '+').replace(/_/g, '/')))
    return isPublisherUrl(url) ? url.href : null
  } catch {
    return null
  }
}
