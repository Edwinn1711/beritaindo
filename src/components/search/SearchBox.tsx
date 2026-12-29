import { Search, X } from 'lucide-react'
import { type FormEvent, useEffect, useId, useRef, useState } from 'react'

const DEBOUNCE_MS = 300

interface SearchBoxProps {
  query: string
  onSearch: (query: string) => void
}

/** Searches while typing. `query` is the search in the URL, which can also change by itself. */
export function SearchBox({ query, onSearch }: SearchBoxProps) {
  const id = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const timer = useRef<number>(undefined)
  const lastSent = useRef(query)
  const [text, setText] = useState(query)

  useEffect(() => {
    // Skip our own update, or it could undo letters typed in the meantime.
    if (query === lastSent.current) return
    window.clearTimeout(timer.current)
    lastSent.current = query
    setText(query)
  }, [query])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const send = (value: string) => {
    window.clearTimeout(timer.current)
    const next = value.trim()
    if (next === lastSent.current) return
    lastSent.current = next
    onSearch(next)
  }

  const handleChange = (value: string) => {
    setText(value)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => send(value), DEBOUNCE_MS)
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    send(text)
  }

  const handleClear = () => {
    setText('')
    send('')
    inputRef.current?.focus()
  }

  return (
    <form
      role="search"
      aria-label="Pencarian berita"
      onSubmit={handleSubmit}
      className="flex h-15 items-center gap-1 rounded-lg border border-dark-50 bg-white pr-2"
    >
      <label htmlFor={id} className="sr-only">
        Cari berita
      </label>
      <input
        ref={inputRef}
        id={id}
        type="search"
        value={text}
        onChange={(event) => handleChange(event.target.value)}
        placeholder="Cari judul atau ringkasan berita..."
        autoComplete="off"
        className="h-full min-w-0 flex-1 rounded-lg px-4 text-gray-1 placeholder:text-dark-300 [&::-webkit-search-cancel-button]:hidden"
      />
      {text && (
        <button
          type="button"
          aria-label="Hapus pencarian"
          onClick={handleClear}
          className="grid size-11 shrink-0 place-items-center rounded-md text-dark-400 hover:text-primary-700"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
      )}
      <button
        type="submit"
        aria-label="Cari"
        className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary-700 text-white transition-colors hover:bg-primary-800"
      >
        <Search aria-hidden="true" className="size-5" />
      </button>
    </form>
  )
}
