import { Search } from 'lucide-react'
import { type FormEvent, useId } from 'react'
import { useNavigate } from 'react-router-dom'

/** `outline` is the field above the news grid, `solid` the one in the footer. */
export function SearchForm({ variant }: { variant: 'outline' | 'solid' }) {
  const id = useId()
  const navigate = useNavigate()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const query = String(new FormData(event.currentTarget).get('q')).trim()
    if (query) navigate({ pathname: '/search', search: new URLSearchParams({ q: query }).toString() })
  }

  return (
    <form
      role="search"
      aria-label={variant === 'outline' ? 'Pencarian berita' : 'Pencarian di footer'}
      onSubmit={handleSubmit}
      className={`flex items-center rounded-lg bg-white pr-2 ${
        variant === 'outline' ? 'h-15 border border-dark-50' : 'h-16'
      }`}
    >
      <label htmlFor={id} className="sr-only">
        Cari berita
      </label>
      <input
        id={id}
        name="q"
        type="search"
        required
        placeholder="Cari di sini..."
        className="h-full min-w-0 flex-1 rounded-lg px-4 text-gray-1 placeholder:text-dark-300"
      />
      <button
        type="submit"
        aria-label="Cari"
        className={`grid shrink-0 place-items-center transition-colors ${
          variant === 'outline'
            ? 'size-11 rounded-md text-gray-1 hover:text-primary-700'
            : 'size-12 rounded-lg bg-primary-500 text-white hover:bg-primary-700'
        }`}
      >
        <Search aria-hidden="true" className="size-5" />
      </button>
    </form>
  )
}
