import { readStore, writeStore } from '@/services/storage/localStore'

export interface Comment {
  id: string
  text: string
  createdAt: string
}

const storeKey = (articleKey: string) => `comments:${articleKey}`

function isComment(value: unknown): value is Comment {
  if (typeof value !== 'object' || value === null) return false
  const { id, text, createdAt } = value as Record<string, unknown>
  return (
    typeof id === 'string' &&
    typeof text === 'string' &&
    typeof createdAt === 'string' &&
    !Number.isNaN(Date.parse(createdAt))
  )
}

/** Comments written in this browser for one article, newest first. */
export function readComments(articleKey: string): Comment[] {
  const stored = readStore(storeKey(articleKey))
  return Array.isArray(stored) ? stored.filter(isComment) : []
}

/** Both return the new list, or null when the browser refused to save it. */
export function addComment(articleKey: string, text: string): Comment[] | null {
  const comment = { id: crypto.randomUUID(), text, createdAt: new Date().toISOString() }
  const comments = [comment, ...readComments(articleKey)]
  return writeStore(storeKey(articleKey), comments) ? comments : null
}

export function removeComment(articleKey: string, id: string): Comment[] | null {
  const comments = readComments(articleKey).filter((comment) => comment.id !== id)
  return writeStore(storeKey(articleKey), comments) ? comments : null
}
