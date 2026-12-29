import { useSyncExternalStore } from 'react'
import { findBookmark, getBookmarks, subscribeBookmarks } from '@/services/storage/bookmarks'

export function useBookmarks() {
  return useSyncExternalStore(subscribeBookmarks, getBookmarks)
}

export function useIsBookmarked(url: string): boolean {
  return useSyncExternalStore(subscribeBookmarks, () => findBookmark(url) !== undefined)
}
