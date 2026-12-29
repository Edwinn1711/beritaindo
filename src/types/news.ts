import type { CategorySlug } from '@/constants/categories'

export type SourceId = 'cnn' | 'cnbc' | 'antara' | 'republika' | 'sindonews'

/** One article, in the same shape no matter which provider or API it came from. */
export interface News {
  /** URL-safe id that decodes back to the publisher link. See utils/articleId. */
  id: string
  title: string
  /** Short summary. The APIs never return the full article text. */
  description: string
  /** Link to the original article at the publisher. */
  url: string
  image: string | null
  /** ISO 8601 date, or null when the provider gives none. */
  publishedAt: string | null
  source: SourceId
  category: CategorySlug
}

export interface CategoryNews {
  articles: News[]
  /** Sources that failed on both APIs while at least one other source worked. */
  failedSources: SourceId[]
}
