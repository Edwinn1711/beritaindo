import { User } from 'lucide-react'
import { type FormEvent, useId, useState } from 'react'
import { SectionTitle } from '@/components/common/SectionTitle'
import { addComment, type Comment, readComments, removeComment } from '@/services/storage/comments'
import { formatLocalDateTime } from '@/utils/date'

const MAX_LENGTH = 300

function Avatar() {
  return (
    <span
      aria-hidden="true"
      className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary-50 text-primary-700 sm:size-14"
    >
      <User className="size-6" />
    </span>
  )
}

/** Render with key={articleKey}: the comments are read once per article. */
export function Comments({ articleKey }: { articleKey: string }) {
  const id = useId()
  const [comments, setComments] = useState(() => readComments(articleKey))
  const [text, setText] = useState('')
  const [hasFailed, setHasFailed] = useState(false)

  /** Returns whether the change was saved. */
  const apply = (saved: Comment[] | null) => {
    setHasFailed(saved === null)
    if (saved) setComments(saved)
    return saved !== null
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const trimmed = text.trim()
    if (trimmed && apply(addComment(articleKey, trimmed))) setText('')
  }

  return (
    <section>
      <SectionTitle
        title="Komentar"
        note="Tersimpan hanya di browser ini dan tidak terlihat oleh pembaca lain"
      />
      <form
        onSubmit={handleSubmit}
        className="mt-10 flex gap-4 border-b border-dark-50 pb-6 sm:px-6 xl:mt-15"
      >
        <Avatar />
        <div className="min-w-0 flex-1">
          <label htmlFor={id} className="sr-only">
            Tulis komentar
          </label>
          <textarea
            id={id}
            value={text}
            onChange={(event) => setText(event.target.value)}
            maxLength={MAX_LENGTH}
            required
            placeholder="Tulis komentar Anda..."
            aria-describedby={`${id}-count`}
            className="block h-41 w-full resize-y rounded-lg border border-dark-50 p-4 text-gray-1 placeholder:text-dark-300"
          />
          <p id={`${id}-count`} className="mt-2 text-right text-sm text-dark-400">
            {text.length}/{MAX_LENGTH}
          </p>
          {hasFailed && (
            <p role="alert" className="mb-3 text-error-700">
              Komentar tidak dapat disimpan. Penyimpanan browser penuh atau diblokir.
            </p>
          )}
          <button
            type="submit"
            className="h-13 rounded-lg bg-primary-700 px-5 font-medium text-white transition-colors hover:bg-primary-800"
          >
            Kirim
          </button>
        </div>
      </form>

      <ul aria-label="Daftar komentar" className="divide-y divide-dark-50">
        {comments.map((comment) => (
          <li key={comment.id} className="flex gap-4 py-8 sm:px-6">
            <Avatar />
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap items-center gap-x-3 text-sm text-dark-400">
                <span className="font-semibold text-dark-500">Anda</span>
                <time dateTime={comment.createdAt}>{formatLocalDateTime(comment.createdAt)}</time>
              </p>
              <p className="mt-2 leading-[1.625] break-words whitespace-pre-line text-gray-1">
                {comment.text}
              </p>
              <button
                type="button"
                onClick={() => apply(removeComment(articleKey, comment.id))}
                className="mt-3 text-primary-700 hover:underline"
              >
                Hapus
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
