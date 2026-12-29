const DURATION_MS = 3500

let message = ''
let timer: number | undefined
const listeners = new Set<() => void>()

function setMessage(next: string) {
  message = next
  listeners.forEach((listener) => listener())
}

/** Shows a short message at the bottom of the screen, replacing the current one. */
export function showToast(text: string): void {
  window.clearTimeout(timer)
  setMessage(text)
  timer = window.setTimeout(() => setMessage(''), DURATION_MS)
}

export const getToast = () => message

export function subscribeToast(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
