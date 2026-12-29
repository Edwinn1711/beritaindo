import type { News } from '@/types/news'

export const MIN_QUERY_LENGTH = 2

/** Lower case without accents, so "Pokemon" finds "Pokémon". */
const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()

/** 2 when a word starts with the term, 1 when it appears inside a word, else 0. */
function matchTerm(text: string, term: string): number {
  let index = text.indexOf(term)
  if (index === -1) return 0
  for (; index !== -1; index = text.indexOf(term, index + 1)) {
    if (index === 0 || !/[\p{L}\p{N}]/u.test(text[index - 1])) return 2
  }
  return 1
}

/**
 * Articles whose title or summary contains every word of the query. Title
 * matches come first; articles that match equally well keep their order.
 */
export function searchNews(articles: News[], query: string): News[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean)
  if (terms.join('').length < MIN_QUERY_LENGTH) return []

  return articles
    .map((news) => {
      const title = normalize(news.title)
      const description = normalize(news.description)
      const scores = terms.map(
        (term) => matchTerm(title, term) * 3 + matchTerm(description, term),
      )
      const total = scores.reduce((sum, score) => sum + score, 0)
      return { news, score: scores.includes(0) ? 0 : total }
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ news }) => news)
}
