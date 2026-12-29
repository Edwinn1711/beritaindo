import { SocialLinks } from '@/components/common/SocialLinks'
import { NewsImage } from '@/components/news/NewsImage'
import { findCategory } from '@/constants/categories'
import type { News } from '@/types/news'

/** Position, size and tilt of each photo, as in the Figma banner. */
const PHOTOS = [
  'top-[7.4rem] left-0 h-37 w-49 rotate-5',
  'top-[11.6rem] left-[9.4rem] z-10 h-37 w-48',
  'top-[3.6rem] left-[18.2rem] h-44 w-55 -rotate-7',
]

/** `photos` are recent articles, used only as decoration. */
export function SocialBanner({ photos }: { photos: News[] }) {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-linear-to-r from-banner-dark from-35% to-banner to-75% px-6 py-12 text-white sm:px-12 xl:h-[25.375rem] xl:px-23 xl:py-14">
      <div className="max-w-lg">
        <h2 className="text-[1.75rem] leading-[1.3] sm:text-[2.5rem]">
          Dapatkan berita terbaru langsung di perangkat Anda!
        </h2>
        <p className="mt-4 mb-8 text-lg">Ikuti kami di media sosial untuk update lebih cepat.</p>
        <SocialLinks />
      </div>

      <div aria-hidden="true" className="absolute top-0 right-12 h-full w-[33rem] max-xl:hidden">
        <svg
          viewBox="0 0 528 406"
          className="absolute inset-0 size-full"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.6"
          strokeDasharray="7 7"
        >
          <path d="M10 130C-30 60 40 20 100 45s90 70 170 45M500 230c20 90-20 150-130 135" />
        </svg>
        <span className="absolute top-15 right-0 size-5 rotate-12 rounded-md bg-white/90" />
        <span className="absolute bottom-17 left-14 size-4 rotate-12 rounded bg-white/90" />
        {photos.slice(0, PHOTOS.length).map((news, index) => (
          <div key={news.id} className={`absolute ${PHOTOS[index]}`}>
            <NewsImage
              src={news.image}
              className="size-full rounded-lg border-6 border-white shadow-lg"
            />
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-md bg-white px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-gray-1 shadow">
              {findCategory(news.category)?.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
