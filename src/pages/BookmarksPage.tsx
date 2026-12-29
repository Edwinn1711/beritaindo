import { Bookmark } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Breadcrumb } from '@/components/common/Breadcrumb'
import { EmptyState } from '@/components/common/EmptyState'
import { PageTitle } from '@/components/common/PageTitle'
import { TwoColumns } from '@/components/layout/TwoColumns'
import { NewsList } from '@/components/news/NewsList'
import { PopularSidebar } from '@/components/news/PopularSidebar'
import { useBookmarks } from '@/hooks/useBookmarks'

export default function BookmarksPage() {
  const bookmarks = useBookmarks()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const lastCount = useRef(bookmarks.length)

  // Removing an article also removes the focused button. Without this, keyboard
  // users would start again from the top of the page.
  useEffect(() => {
    const hasRemoved = bookmarks.length < lastCount.current
    lastCount.current = bookmarks.length
    if (hasRemoved && document.activeElement === document.body) {
      headingRef.current?.focus({ preventScroll: true })
    }
  }, [bookmarks])

  return (
    <div className="container-page py-8 lg:pb-32 xl:pt-17">
      <PageTitle title="Berita Tersimpan" />
      <Breadcrumb items={[{ label: 'Berita Tersimpan' }]} />
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="mt-6 text-hero text-ink outline-none lg:mt-10"
      >
        Berita Tersimpan
      </h1>
      <p className="mt-2 mb-12 text-muted">
        {bookmarks.length > 0 && `${bookmarks.length} berita. `}
        Tersimpan hanya di browser ini.
      </p>
      <TwoColumns side={<PopularSidebar />}>
        {bookmarks.length > 0 ? (
          <NewsList label="Daftar berita tersimpan" articles={bookmarks} />
        ) : (
          <EmptyState
            icon={Bookmark}
            title="Belum Ada Berita Tersimpan"
            text="Tekan ikon simpan pada berita untuk membacanya lagi nanti."
          />
        )}
      </TwoColumns>
    </div>
  )
}
