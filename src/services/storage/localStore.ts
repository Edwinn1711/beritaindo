/** The name an entry has in localStorage. */
export const getStoreName = (key: string) => `beritaindo:${key}`

/** Returns null when the entry is missing, broken, or storage is blocked. */
export function readStore(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(getStoreName(key)) ?? 'null')
  } catch {
    return null
  }
}

/** Returns false when the browser refuses, e.g. storage is full or blocked. */
export function writeStore(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(getStoreName(key), JSON.stringify(value))
    return true
  } catch {
    return false
  }
}
