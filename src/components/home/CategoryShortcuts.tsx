import {
  Clapperboard,
  Clock,
  Coffee,
  Cpu,
  Globe,
  Landmark,
  type LucideIcon,
  TrendingUp,
  Trophy,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionTitle } from '@/components/common/SectionTitle'
import { CATEGORIES, type CategorySlug } from '@/constants/categories'

const ICONS: Record<CategorySlug, LucideIcon> = {
  terbaru: Clock,
  nasional: Landmark,
  internasional: Globe,
  ekonomi: TrendingUp,
  olahraga: Trophy,
  teknologi: Cpu,
  hiburan: Clapperboard,
  'gaya-hidup': Coffee,
}

export function CategoryShortcuts() {
  return (
    <section>
      <SectionTitle title="Jelajahi Kategori" />
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:mt-11 xl:grid-cols-8">
        {CATEGORIES.map(({ slug, label }) => {
          const Icon = ICONS[slug]
          return (
            <li key={slug}>
              <Link
                to={`/category/${slug}`}
                className="group flex h-full items-center gap-3 rounded-2xl border border-line bg-raised p-3 font-medium text-ink transition duration-300 hover:-translate-y-1 hover:border-primary-300 hover:text-link hover:shadow-lg hover:shadow-primary-500/10 sm:flex-col sm:py-6"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-tint text-link transition-colors duration-300 group-hover:bg-primary-700 group-hover:text-white sm:size-12">
                  <Icon aria-hidden="true" className="size-5 sm:size-6" />
                </span>
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
