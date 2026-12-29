import { writeStore } from '@/services/storage/localStore'
import { readNewsList } from '@/services/storage/newsStore'
import type { News } from '@/types/news'
import { getArticleKey } from '@/utils/articleId'

/*
 * Feeds only hold recent news: CNN's latest feed covers a few hours. Keeping the
 * articles that were opened makes a refresh or an old link work after that.
 */
const STORE_KEY = 'opened-articles'
const MAX_ARTICLES = 50

export function findOpenedArticle(url: string): News | undefined {
  const key = getArticleKey(url)
  return readNewsList(STORE_KEY).find((news) => getArticleKey(news.url) === key)
}

export function saveOpenedArticle(article: News): void {
  const key = getArticleKey(article.url)
  const others = readNewsList(STORE_KEY).filter((news) => getArticleKey(news.url) !== key)
  writeStore(STORE_KEY, [article, ...others].slice(0, MAX_ARTICLES))
}
