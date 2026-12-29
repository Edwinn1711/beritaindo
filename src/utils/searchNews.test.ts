import { describe, expect, it } from 'vitest'
import type { News } from '@/types/news'
import { searchNews } from '@/utils/searchNews'

const make = (title: string, description = '') => ({ title, description }) as News
const titles = (articles: News[], query: string) =>
  searchNews(articles, query).map(({ title }) => title)

describe('searchNews', () => {
  it('ignores case and accents, and searches the summary too', () => {
    const articles = [make('Pokémon Baru'), make('Rupiah', 'Harga EMAS naik'), make('Lain')]
    expect(titles(articles, 'pokemon')).toEqual(['Pokémon Baru'])
    expect(titles(articles, 'Emas')).toEqual(['Rupiah'])
  })

  it('needs every word, in any order and field', () => {
    const articles = [make('Harga Emas'), make('Emas', 'harga turun'), make('Harga Beras')]
    expect(titles(articles, '  emas   harga ')).toEqual(['Harga Emas', 'Emas'])
  })

  it('puts title matches first and whole words before parts of words', () => {
    const articles = [make('A', 'soal ekonomi'), make('Perekonomian'), make('Ekonomi'), make('B', 'ekonomi')]
    expect(titles(articles, 'ekonomi')).toEqual(['Ekonomi', 'Perekonomian', 'A', 'B'])
  })

  it('finds nothing for an empty or one-letter query and treats symbols as text', () => {
    expect(searchNews([make('Apa')], ' ')).toEqual([])
    expect(searchNews([make('Apa')], 'a')).toEqual([])
    expect(searchNews([make('Apa')], '.*')).toEqual([])
  })
})
