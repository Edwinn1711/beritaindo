import { CircleAlert } from 'lucide-react'
import { PageTitle } from '@/components/common/PageTitle'

/** Shown when a page throws while rendering. Both actions start the app again. */
export function CrashPage() {
  return (
    <div role="alert" className="container-page flex flex-col items-center py-20 text-center lg:py-32">
      <PageTitle title="Terjadi Kesalahan" />
      <CircleAlert aria-hidden="true" className="size-16 text-error-500" />
      <h1 className="mt-6 text-[1.75rem] leading-[1.3] text-gray-1 sm:text-hero">
        Terjadi Kesalahan
      </h1>
      <p className="mt-3 max-w-md text-dark-400">
        Halaman ini tidak dapat ditampilkan. Muat ulang untuk mencoba lagi.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-lg bg-primary-700 px-6 py-3 font-medium text-white transition-colors hover:bg-primary-800"
        >
          Muat Ulang
        </button>
        <a
          href="/"
          className="rounded-lg border border-primary-700 px-6 py-3 font-medium text-primary-700 transition-colors hover:bg-primary-50"
        >
          Kembali ke Beranda
        </a>
      </div>
    </div>
  )
}
