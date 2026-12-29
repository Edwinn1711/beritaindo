import { useCallback } from 'react'
import type { CategorySlug } from '@/constants/categories'
import { useRequest } from '@/hooks/useRequest'
import { getAllNews, getArticle, getCategoryNews, getTopNews } from '@/services/api/newsService'

export function useCategoryNews(category: CategorySlug) {
  const load = useCallback((signal: AbortSignal) => getCategoryNews(category, signal), [category])
  return useRequest(load)
}

export function useAllNews() {
  return useRequest(getAllNews)
}

export function useTopNews() {
  return useRequest(getTopNews)
}

/** Resolves to null when no feed has the article anymore. */
export function useArticle(url: string) {
  const load = useCallback((signal: AbortSignal) => getArticle(url, signal), [url])
  return useRequest(load)
}
