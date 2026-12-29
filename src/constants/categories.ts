export const CATEGORIES = [
  { slug: 'terbaru', label: 'Terbaru', description: 'Berita terkini dari berbagai sumber' },
  { slug: 'nasional', label: 'Nasional', description: 'Berita terbaru seputar Indonesia' },
  { slug: 'internasional', label: 'Internasional', description: 'Peristiwa penting dari seluruh dunia' },
  { slug: 'ekonomi', label: 'Ekonomi', description: 'Kabar pasar, bisnis, dan keuangan' },
  { slug: 'olahraga', label: 'Olahraga', description: 'Kabar pertandingan dan dunia olahraga' },
  { slug: 'teknologi', label: 'Teknologi', description: 'Perkembangan teknologi dan sains' },
  { slug: 'hiburan', label: 'Hiburan', description: 'Kabar film, musik, dan selebritas' },
  { slug: 'gaya-hidup', label: 'Gaya Hidup', description: 'Kesehatan, wisata, kuliner, dan tren' },
] as const

export type Category = (typeof CATEGORIES)[number]
export type CategorySlug = Category['slug']

export function findCategory(slug: string | undefined): Category | undefined {
  return CATEGORIES.find((category) => category.slug === slug)
}
