import { useCallback, useEffect, useState } from 'react'

export type RequestState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: unknown }

/**
 * Runs an async loader and tracks its state. The request is aborted when the
 * loader changes or the component unmounts, so `load` must be a stable reference.
 */
export function useRequest<T>(load: (signal: AbortSignal) => Promise<T>) {
  const [attempt, setAttempt] = useState(0)
  const [settled, setSettled] = useState<{
    load: typeof load
    attempt: number
    state: RequestState<T>
  }>()

  useEffect(() => {
    const controller = new AbortController()
    const settle = (state: RequestState<T>) => {
      if (!controller.signal.aborted) setSettled({ load, attempt, state })
    }
    load(controller.signal).then(
      (data) => settle({ status: 'success', data }),
      (error: unknown) => settle({ status: 'error', error }),
    )
    return () => controller.abort()
  }, [load, attempt])

  const retry = useCallback(() => setAttempt((current) => current + 1), [])

  // A result that belongs to an earlier loader or attempt counts as loading.
  const isCurrent = settled?.load === load && settled.attempt === attempt
  const state: RequestState<T> = isCurrent ? settled.state : { status: 'loading' }
  return { state, retry }
}
