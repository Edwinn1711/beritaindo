import { describe, expect, it } from 'vitest'
import type { News, SourceId } from '@/types/news'
import { mixSources } from '@/utils/mixSources'

const make = (id: string, source: SourceId) => ({ id, source }) as News

describe('mixSources', () => {
  it('takes turns between publishers and keeps the order of each', () => {
    const articles = [
      make('a1', 'antara'),
      make('a2', 'antara'),
      make('a3', 'antara'),
      make('c1', 'cnn'),
      make('b1', 'cnbc'),
      make('c2', 'cnn'),
    ]
    expect(mixSources(articles, 5).map(({ id }) => id)).toEqual(['c1', 'b1', 'a1', 'c2', 'a2'])
  })

  it('fills up from one publisher when the others have nothing', () => {
    const articles = [make('a1', 'antara'), make('a2', 'antara')]
    expect(mixSources(articles, 5).map(({ id }) => id)).toEqual(['a1', 'a2'])
  })
})
