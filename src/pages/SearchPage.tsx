import { Search, SearchX } from 'lucide-react'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Breadcrumb } from '@/components/common/Breadcrumb'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { PageTitle } from '@/components/common/PageTitle'
import { TwoColumns } from '@/components/layout/TwoColumns'
import { FailedSourcesNote } from '@/components/news/FailedSourcesNote'
import { NewsList } from '@/components/news/NewsList'
import { PopularSidebar } from '@/components/news/PopularSidebar'
import { SearchBox } from '@/components/search/SearchBox'
import { useAllNews } from '@/hooks/useNews'
import { MIN_QUERY_LENGTH, searchNews } from '@/utils/searchNews'

export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  const query = (params.get('q') ?? '').trim()
  const hasQuery = query.length >= MIN_QUERY_LENGTH

  const { state, retry } = useAllNews()
  const data = state.status === 'success' ? state.data : undefined
  const total = data?.articles.length.toLocaleString('id-ID')
  const results = useMemo(() => data && searchNews(data.articles, query), [data, query])

  // A new search starts on page 1 and replaces the entry, so Back leaves the search.
  const handleSearch = (next: string) =>
    setParams(next ? { q: next } : {}, { replace: true, preventScrollReset: true })

  const renderResults = () => {
    if (!hasQuery) {
      return (
        <EmptyState
          icon={Search}
          title="Cari Berita"
          text={`Ketik minimal ${MIN_QUERY_LENGTH} huruf untuk mulai mencari.`}
        />
      )
    }
    if (state.status === 'error') return <ErrorState onRetry={retry} />
    if (results?.length === 0) {
      return (
        <EmptyState
          icon={SearchX}
          title="Tidak Ada Hasil"
          text="Tidak ada berita yang cocok. Coba kata kunci lain."
        />
      )
    }
    return <NewsList label="Hasil pencarian" articles={results} />
  }

  return (
    <div className="container-page py-8 lg:pb-32 xl:pt-17">
      <PageTitle title={hasQuery ? `Pencarian: ${query}` : 'Pencarian'} />
      <Breadcrumb items={[{ label: 'Pencarian' }]} />
      <h1 className="mt-6 text-[1.75rem] leading-[1.3] break-words text-ink sm:text-hero lg:mt-10">
        {hasQuery ? `Hasil Pencarian untuk “${query}”` : 'Pencarian'}
      </h1>
      <div className="mt-6 lg:max-w-[53.375rem]">
        <SearchBox query={query} onSearch={handleSearch} />
      </div>
      <p role="status" className="mt-3 mb-12 min-h-6 text-muted">
        {hasQuery && state.status === 'loading' && 'Memuat berita...'}
        {data &&
          (hasQuery
            ? `${results?.length} hasil dari ${total} berita terbaru yang tersedia`
            : `Pencarian mencakup ${total} berita terbaru yang tersedia`)}
      </p>
      <TwoColumns side={<PopularSidebar />}>
        <FailedSourcesNote sources={data?.failedSources ?? []} />
        {renderResults()}
      </TwoColumns>
    </div>
  )
}
