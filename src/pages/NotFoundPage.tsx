import { Link } from 'react-router-dom'
import { PageTitle } from '@/components/common/PageTitle'

const BUTTON = 'rounded-lg border border-primary-700 px-6 py-3 font-medium transition-colors'

export function NotFoundPage() {
  return (
    <div className="container-page flex flex-col items-center py-20 text-center lg:py-32">
      <PageTitle title="Halaman Tidak Ditemukan" />
      <p
        aria-hidden="true"
        className="font-title text-[6rem] leading-none font-semibold text-primary-500 sm:text-[9rem]"
      >
        404
      </p>
      <h1 className="mt-6 text-[1.75rem] leading-[1.3] text-gray-1 sm:text-hero">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-3 max-w-md text-dark-400">
        Alamat yang Anda buka salah atau sudah tidak tersedia.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className={`${BUTTON} bg-primary-700 text-white hover:bg-primary-800`}>
          Kembali ke Beranda
        </Link>
        <Link to="/search" className={`${BUTTON} text-primary-700 hover:bg-primary-50`}>
          Cari Berita
        </Link>
      </div>
    </div>
  )
}
