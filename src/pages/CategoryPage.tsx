import { useParams } from 'react-router-dom'
import { CategoryBanner } from '@/components/category/CategoryBanner'
import { Breadcrumb } from '@/components/common/Breadcrumb'
import { ErrorState } from '@/components/common/ErrorState'
import { PageTitle } from '@/components/common/PageTitle'
import { TwoColumns } from '@/components/layout/TwoColumns'
import { FailedSourcesNote } from '@/components/news/FailedSourcesNote'
import { NewsList } from '@/components/news/NewsList'
import { PopularSidebar } from '@/components/news/PopularSidebar'
import { type Category, findCategory } from '@/constants/categories'
import { useCategoryNews } from '@/hooks/useNews'
import { NotFoundPage } from '@/pages/NotFoundPage'

export default function CategoryPage() {
  const category = findCategory(useParams().slug)
  return category ? <CategoryNewsList category={category} /> : <NotFoundPage />
}

function CategoryNewsList({ category }: { category: Category }) {
  const { state, retry } = useCategoryNews(category.slug)
  const data = state.status === 'success' ? state.data : undefined

  return (
    <div className="container-page py-8 lg:pb-32 xl:pt-17">
      <PageTitle title={category.label} />
      <Breadcrumb items={[{ label: category.label }]} />
      <div className="mt-6 mb-12 lg:mt-10 lg:mb-16">
        <CategoryBanner
          category={category}
          image={data?.articles.find(({ image }) => image)?.image}
        />
      </div>

      <TwoColumns side={<PopularSidebar />}>
        {state.status === 'error' ? (
          <ErrorState onRetry={retry} />
        ) : (
          <>
            <FailedSourcesNote sources={data?.failedSources ?? []} />
            <NewsList label={`Daftar berita ${category.label}`} articles={data?.articles} />
          </>
        )}
      </TwoColumns>
    </div>
  )
}
