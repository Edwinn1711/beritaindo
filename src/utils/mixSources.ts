import { SOURCES } from '@/constants/sources'
import type { News, SourceId } from '@/types/news'

/**
 * Takes turns between publishers: the first article of each, then the second of
 * each, and so on. Without this, the publisher that posts most often fills the
 * hero alone. Articles of one publisher keep their order.
 */
export function mixSources(articles: News[], count: number): News[] {
  const queues = (Object.keys(SOURCES) as SourceId[]).map((id) =>
    articles.filter(({ source }) => source === id),
  )
  const mixed: News[] = []
  for (let turn = 0; turn < count; turn++) {
    mixed.push(...queues.flatMap((queue) => queue.slice(turn, turn + 1)))
  }
  return mixed.slice(0, count)
}
