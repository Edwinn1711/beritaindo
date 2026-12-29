import { SOURCES } from '@/constants/sources'
import type { SourceId } from '@/types/news'

const listFormat = new Intl.ListFormat('id', { type: 'conjunction' })

/** Tells the reader which publishers are missing from the list below it. */
export function FailedSourcesNote({ sources }: { sources: SourceId[] }) {
  if (sources.length === 0) return null
  return (
    <p className="mb-8 rounded-lg bg-primary-50 px-4 py-3 text-gray-1">
      Sebagian berita dari {listFormat.format(sources.map((id) => SOURCES[id].name))} sedang tidak
      dapat dimuat.
    </p>
  )
}
