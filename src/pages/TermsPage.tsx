import { PolicyPage } from '@/components/common/PolicyPage'
import { SITE_NAME } from '@/constants/site'

export default function TermsPage() {
  return (
    <PolicyPage
      title="Syarat & Ketentuan"
      paragraphs={[
        `${SITE_NAME} adalah proyek technical test yang menampilkan judul, ringkasan, dan gambar berita dari penerbit pihak ketiga.`,
        'Hak cipta setiap berita dan gambar tetap milik penerbit aslinya. Artikel lengkap hanya tersedia di situs penerbit.',
        'Ketersediaan dan ketepatan berita bergantung pada penerbit dan API publik yang digunakan.',
      ]}
    />
  )
}
