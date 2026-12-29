import { Moon, Sun } from 'lucide-react'
import { useSyncExternalStore } from 'react'
import { isDarkTheme, setDarkTheme, subscribeTheme } from '@/services/storage/theme'

export function ThemeToggle({ className }: { className: string }) {
  const isDark = useSyncExternalStore(subscribeTheme, isDarkTheme)
  const Icon = isDark ? Sun : Moon

  return (
    <button
      type="button"
      aria-label="Mode gelap"
      aria-pressed={isDark}
      onClick={() => setDarkTheme(!isDark)}
      className={className}
    >
      <Icon aria-hidden="true" className="size-5" />
    </button>
  )
}
