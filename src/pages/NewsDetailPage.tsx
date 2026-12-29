import { Newspaper } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Breadcrumb } from '@/components/common/Breadcrumb'
import { ErrorState } from '@/components/common/ErrorState'
import { PageTitle } from '@/components/common/PageTitle'
import { Skeleton } from '@/components/common/Skeleton'
import { ArticleContent, PublisherLink } from '@/components/detail/ArticleContent'
import { Comments } from '@/components/detail/Comments'
import { RelatedNews } from '@/components/detail/RelatedNews'
import { TwoColumns } from '@/components/layout/TwoColumns'
import { PopularSidebar } from '@/components/news/PopularSidebar'
import { findCategory } from '@/constants/categories'
import { findSource, SOURCES } from '@/constants/sources'
import { useArticle } from '@/hooks/useNews'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { decodeArticleId, getArticleKey } from '@/utils/articleId'

export function NewsDetailPage() {
  const { id = '' } = useParams()
  const url = decodeArticleId(id)
  return url ? <NewsDetail url={url} /> : <NotFoundPage />
}

function NewsDetail({ url }: { url: string }) {
  const { state, retry } = useArticle(url)
  const news = state.status === 'success' ? state.data : undefined
  const category = findCategory(news?.category)
  const source = findSource(new URL(url))
  const publisherLink = source && (
    <PublisherLink url={url}>{`Buka di ${SOURCES[source].name}`}</PublisherLink>
  )

  return (
    <div className="container-page py-8 lg:pb-32 xl:pt-17">
      <PageTitle title={news?.title ?? 'Detail Berita'} />
      <Breadcrumb
        items={[
          ...(category ? [{ label: category.label, to: `/category/${category.slug}` }] : []),
          { label: 'Detail' },
        ]}
      />
      {/* The article and the "not available" message bring their own heading. */}
      {state.status !== 'success' && <h1 className="sr-only">Detail Berita</h1>}
      <div className="mt-8 lg:mt-16 xl:mt-31">
        <TwoColumns side={<PopularSidebar excludeId={news?.id} />}>
          {state.status === 'loading' && <ArticleSkeleton />}
          {state.status === 'error' && (
            <div className="text-center">
              <ErrorState onRetry={retry} />
              {publisherLink}
            </div>
          )}
          {news === null && (
            <div className="flex flex-col items-center py-16 text-center">
              <Newspaper aria-hidden="true" className="size-14 text-dark-300" />
              <h1 className="mt-4 text-section text-gray-1">Berita Tidak Lagi Tersedia</h1>
              <p className="mt-2 mb-6 max-w-md text-dark-400">
                Berita ini sudah tidak ada di daftar berita terbaru. Artikel aslinya mungkin masih
                dapat dibuka di situs penerbit.
              </p>
              {publisherLink}
              <Link to="/" className="mt-5 text-primary-700 hover:underline">
                Kembali ke Beranda
              </Link>
            </div>
          )}
          {news && (
            <div className="space-y-20 xl:space-y-37">
              <ArticleContent news={news} />
              <Comments key={getArticleKey(url)} articleKey={getArticleKey(url)} />
              <RelatedNews news={news} />
            </div>
          )}
        </TwoColumns>
      </div>
    </div>
  )
}

function ArticleSkeleton() {
  return (
    <div>
      <Skeleton className="h-24" />
      <Skeleton className="mt-6 h-6 w-64" />
      <Skeleton className="mt-9 aspect-[854/534] w-full" />
      <Skeleton className="mt-10 h-24 xl:mt-18" />
    </div>
  )
}
