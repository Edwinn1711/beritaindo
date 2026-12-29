import { useSyncExternalStore } from 'react'
import { getToast, subscribeToast } from '@/utils/toast'

/** Always in the page, so screen readers announce each new message. */
export function Toaster() {
  const message = useSyncExternalStore(subscribeToast, getToast)

  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-4 bottom-6 z-50 max-md:bottom-[calc(5rem+env(safe-area-inset-bottom))] flex justify-center"
    >
      {message && (
        <p className="animate-pop rounded-lg bg-dark-700 dark:bg-dark-500 px-5 py-3 text-center text-white shadow-lg">
          {message}
        </p>
      )}
    </div>
  )
}
