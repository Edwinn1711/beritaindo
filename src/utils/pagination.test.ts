import { describe, expect, it } from 'vitest'
import { getPageItems, parsePage } from '@/utils/pagination'

describe('getPageItems', () => {
  it.each([
    [1, 1, [1]],
    [2, 3, [1, 2, 3]],
    [1, 9, [1, 2, 'gap', 8, 9]],
    [9, 9, [1, 2, 'gap', 8, 9]],
    [3, 9, [1, 2, 3, 4, 'gap', 9]],
    [4, 9, [1, 2, 3, 4, 5, 'gap', 9]],
    [5, 9, [1, 'gap', 4, 5, 6, 'gap', 9]],
  ])('page %i of %i', (page, count, expected) => {
    expect(getPageItems(page, count)).toEqual(expected)
  })
})

describe('parsePage', () => {
  it.each([
    [null, 1],
    ['3', 3],
    ['0', 1],
    ['-2', 1],
    ['99', 5],
    ['1.5', 1],
    ['abc', 1],
  ])('%s of 5 pages', (value, expected) => {
    expect(parsePage(value, 5)).toBe(expected)
  })

  it('returns 1 when there are no pages', () => {
    expect(parsePage('4', 0)).toBe(1)
  })
})
