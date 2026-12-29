import type { News } from '@/types/news'

/** The article summary, or null when there is none. Some CNBC items only repeat the headline. */
export function getSummary({ title, description }: News): string | null {
  const isRepeat = description.toLowerCase() === title.toLowerCase()
  return description && !isRepeat ? description : null
}
