/**
 * Page numbers to show, with 'gap' where numbers are skipped:
 * 1 2 gap 8 9 at the edges, 1 gap 4 5 6 gap 9 in the middle.
 */
export function getPageItems(page: number, pageCount: number): (number | 'gap')[] {
  const nearEdge = page <= 2 || page >= pageCount - 1
  const wanted = nearEdge
    ? [1, 2, page - 1, page, page + 1, pageCount - 1, pageCount]
    : [1, page - 1, page, page + 1, pageCount]
  const pages = [...new Set(wanted)]
    .filter((item) => item >= 1 && item <= pageCount)
    .sort((a, b) => a - b)

  return pages.flatMap((item, index) => {
    const skipped = item - (pages[index - 1] ?? 0) - 1
    if (skipped === 0) return [item]
    // A gap that hides a single page would take as much room as the page.
    return skipped === 1 ? [item - 1, item] : ['gap' as const, item]
  })
}

/** Reads a ?page= value and keeps it inside the available range. */
export function parsePage(value: string | null, pageCount: number): number {
  const page = Number(value)
  return Number.isInteger(page) ? Math.min(Math.max(page, 1), Math.max(pageCount, 1)) : 1
}
