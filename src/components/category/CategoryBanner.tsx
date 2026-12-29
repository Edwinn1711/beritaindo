import { NewsImage } from '@/components/news/NewsImage'
import type { Category } from '@/constants/categories'

/** `image` comes from the newest article and is only decoration. */
export function CategoryBanner({ category, image }: { category: Category; image?: string | null }) {
  return (
    <div className="relative isolate overflow-hidden rounded-[1.25rem] bg-primary-800 text-white">
      {image && (
        <NewsImage
          src={image}
          size="large"
          priority
          className="absolute inset-y-0 right-0 -z-20 h-full w-full [&>img]:object-[50%_20%] sm:w-3/5"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary-800 from-40% to-primary-800/30 max-sm:from-primary-800/85 max-sm:to-primary-800/85" />
      <div className="flex min-h-44 flex-col justify-center px-6 py-10 sm:min-h-60 sm:w-1/2 sm:px-12">
        <h1 className="text-hero">{category.label}</h1>
        <p className="mt-2 text-lg">{category.description}</p>
      </div>
    </div>
  )
}
