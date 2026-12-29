import { Link2, Share2 } from 'lucide-react'
import { BookmarkButton } from '@/components/bookmarks/BookmarkButton'
import type { News } from '@/types/news'
import { showToast } from '@/utils/toast'

const BUTTON =
  'inline-flex h-11 items-center gap-2 rounded-lg border border-dark-50 px-4 font-medium transition-colors hover:bg-primary-50'

async function copyLink(url: string) {
  try {
    await navigator.clipboard.writeText(url)
    showToast('Tautan disalin')
  } catch {
    showToast('Tautan tidak dapat disalin. Salin dari bilah alamat browser.')
  }
}

async function share(title: string, url: string) {
  try {
    await navigator.share({ title, url })
  } catch (error) {
    // The reader closed the share sheet.
    if (error instanceof DOMException && error.name === 'AbortError') return
    await copyLink(url)
  }
}

export function ArticleActions({ news }: { news: News }) {
  const url = new URL(`/news/${news.id}`, window.location.origin).href

  return (
    <div className="flex flex-wrap gap-3">
      {/* Not every browser has a share sheet. Copying always stays available. */}
      {'share' in navigator && (
        <button
          type="button"
          onClick={() => share(news.title, url)}
          className={`${BUTTON} text-gray-1 hover:text-primary-700`}
        >
          <Share2 aria-hidden="true" className="size-5" />
          Bagikan
        </button>
      )}
      <button
        type="button"
        onClick={() => copyLink(url)}
        className={`${BUTTON} text-gray-1 hover:text-primary-700`}
      >
        <Link2 aria-hidden="true" className="size-5" />
        Salin Tautan
      </button>
      <BookmarkButton news={news} hasLabel className={BUTTON} />
    </div>
  )
}
