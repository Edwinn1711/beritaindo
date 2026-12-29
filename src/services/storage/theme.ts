import { getStoreName, readStore, writeStore } from '@/services/storage/localStore'

const STORE_KEY = 'theme'
const listeners = new Set<() => void>()

// index.html sets the class before the first paint. From then on it is the one
// place that says which theme is on.
export const isDarkTheme = () => document.documentElement.classList.contains('dark')

function apply(isDark: boolean) {
  document.documentElement.classList.toggle('dark', isDark)
  listeners.forEach((listener) => listener())
}

/** Still changes the open page when the browser refuses to store the choice. */
export function setDarkTheme(isDark: boolean): void {
  writeStore(STORE_KEY, isDark ? 'dark' : 'light')
  apply(isDark)
}

/** Another tab changed the storage. The key is null when all of it was cleared. */
function onStorage({ key }: StorageEvent) {
  if (key === null || key === getStoreName(STORE_KEY)) apply(readStore(STORE_KEY) === 'dark')
}

export function subscribeTheme(listener: () => void): () => void {
  if (listeners.size === 0) window.addEventListener('storage', onStorage)
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) window.removeEventListener('storage', onStorage)
  }
}
