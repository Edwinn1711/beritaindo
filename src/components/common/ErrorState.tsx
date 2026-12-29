import { CircleAlert } from 'lucide-react'

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-center py-16 text-center">
      <CircleAlert aria-hidden="true" className="size-14 text-error-500" />
      <h2 className="mt-4 text-section text-gray-1">Terjadi Kesalahan</h2>
      <p className="mt-2 text-dark-400">Gagal memuat berita. Periksa koneksi, lalu coba lagi.</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-6 rounded-lg bg-primary-700 px-6 py-2.5 font-medium text-white transition-colors hover:bg-primary-800"
      >
        Coba Lagi
      </button>
    </div>
  )
}
