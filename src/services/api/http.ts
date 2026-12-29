const TIMEOUT_MS = 8000
const RETRY_DELAY_MS = 500

class HttpError extends Error {
  readonly status: number

  constructor(status: number, url: string) {
    super(`HTTP ${status} from ${url}`)
    this.name = 'HttpError'
    this.status = status
  }
}

async function request(url: string, signal: AbortSignal): Promise<unknown> {
  const response = await fetch(url, {
    signal: AbortSignal.any([signal, AbortSignal.timeout(TIMEOUT_MS)]),
  })
  if (!response.ok) throw new HttpError(response.status, url)
  return response.json()
}

/** Network failures and 5xx may pass quickly. Timeouts, 4xx and bad JSON will not. */
function isWorthRetrying(error: unknown): boolean {
  return error instanceof HttpError ? error.status >= 500 : error instanceof TypeError
}

/** GETs JSON with a timeout and at most one retry. */
export async function fetchJson(url: string, signal: AbortSignal): Promise<unknown> {
  try {
    return await request(url, signal)
  } catch (error) {
    signal.throwIfAborted()
    if (!isWorthRetrying(error)) throw error
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS))
    signal.throwIfAborted()
    return request(url, signal)
  }
}
