import { Bookmark } from 'lucide-react'
import { useIsBookmarked } from '@/hooks/useBookmarks'
import { toggleBookmark } from '@/services/storage/bookmarks'
import type { News } from '@/types/news'
import { showToast } from '@/utils/toast'

const MESSAGES = {
  saved: 'Berita disimpan',
  removed: 'Berita dihapus dari simpanan',
  failed: 'Berita tidak dapat disimpan. Penyimpanan browser penuh atau diblokir.',
}

interface BookmarkButtonProps {
  news: News
  className: string
  /** Shows text next to the icon. Without it the button is icon only. */
  hasLabel?: boolean
}

export function BookmarkButton({ news, className, hasLabel = false }: BookmarkButtonProps) {
  const isSaved = useIsBookmarked(news.url)

  return (
    <button
      type="button"
      // The state is in aria-pressed, so the name stays the same.
      aria-pressed={isSaved}
      aria-label={hasLabel ? undefined : `Simpan berita: ${news.title}`}
      onClick={() => showToast(MESSAGES[toggleBookmark(news)])}
      className={`${className} ${isSaved ? 'text-primary-700' : 'text-gray-1 hover:text-primary-700'}`}
    >
      <Bookmark aria-hidden="true" className={`size-5 ${isSaved ? 'fill-current' : ''}`} />
      {hasLabel && 'Simpan'}
    </button>
  )
}
