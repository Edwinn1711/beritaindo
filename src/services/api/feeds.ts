import type { CategorySlug } from '@/constants/categories'
import type { SourceId } from '@/types/news'

export const PRIMARY_API = 'https://berita-indo-api-next.vercel.app/api/'
export const BACKUP_API = 'https://api-berita-indonesia-iota.vercel.app/'

/** One provider feed. At least one path is set; the primary API is tried first. */
export interface Feed {
  source: SourceId
  category: CategorySlug
  primary?: string
  backup?: string
}

/*
 * Every path below was checked against the live APIs on 2026-12-29. Many paths
 * that the APIs advertise are dead or stale, so check a path before adding it.
 */
export const CATEGORY_FEEDS: Record<CategorySlug, Feed[]> = {
  terbaru: [
    { source: 'cnn', category: 'terbaru', primary: 'cnn-news', backup: 'cnn/terbaru/' },
    { source: 'cnbc', category: 'terbaru', primary: 'cnbc-news', backup: 'cnbc/terbaru/' },
    { source: 'antara', category: 'terbaru', primary: 'antara-news/terkini', backup: 'antara/terbaru/' },
  ],
  nasional: [
    { source: 'cnn', category: 'nasional', primary: 'cnn-news/nasional', backup: 'cnn/nasional/' },
    { source: 'sindonews', category: 'nasional', backup: 'sindonews/nasional/' },
  ],
  internasional: [
    { source: 'cnn', category: 'internasional', primary: 'cnn-news/internasional', backup: 'cnn/internasional/' },
    { source: 'sindonews', category: 'internasional', backup: 'sindonews/international/' },
    {
      source: 'republika',
      category: 'internasional',
      primary: 'republika-news/internasional',
      backup: 'republika/internasional/',
    },
  ],
  ekonomi: [
    { source: 'cnn', category: 'ekonomi', primary: 'cnn-news/ekonomi', backup: 'cnn/ekonomi/' },
    { source: 'cnbc', category: 'ekonomi', primary: 'cnbc-news/market', backup: 'cnbc/market/' },
    { source: 'sindonews', category: 'ekonomi', backup: 'sindonews/ekbis/' },
  ],
  olahraga: [
    { source: 'cnn', category: 'olahraga', primary: 'cnn-news/olahraga', backup: 'cnn/olahraga/' },
    { source: 'sindonews', category: 'olahraga', backup: 'sindonews/sports/' },
  ],
  teknologi: [
    { source: 'cnn', category: 'teknologi', primary: 'cnn-news/teknologi', backup: 'cnn/teknologi/' },
    { source: 'cnbc', category: 'teknologi', primary: 'cnbc-news/tech', backup: 'cnbc/tech/' },
    { source: 'sindonews', category: 'teknologi', backup: 'sindonews/tekno/' },
  ],
  hiburan: [
    { source: 'cnn', category: 'hiburan', primary: 'cnn-news/hiburan', backup: 'cnn/hiburan/' },
    { source: 'antara', category: 'hiburan', primary: 'antara-news/hiburan', backup: 'antara/hiburan/' },
  ],
  'gaya-hidup': [
    { source: 'cnn', category: 'gaya-hidup', primary: 'cnn-news/gaya-hidup', backup: 'cnn/gayaHidup/' },
    { source: 'cnbc', category: 'gaya-hidup', primary: 'cnbc-news/lifestyle', backup: 'cnbc/lifestyle/' },
    { source: 'sindonews', category: 'gaya-hidup', backup: 'sindonews/lifestyle/' },
  ],
}

/** ANTARA's own editorial selection. The backup API has no equivalent. */
export const TOP_NEWS_FEED: Feed = {
  source: 'antara',
  category: 'terbaru',
  primary: 'antara-news/top-news',
}
