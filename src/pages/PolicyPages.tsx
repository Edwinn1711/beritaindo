import { PageTitle } from '@/components/common/PageTitle'
import { SITE_NAME } from '@/constants/site'

function PolicyPage({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return (
    <div className="container-page py-12 lg:py-18">
      <PageTitle title={title} />
      <h1 className="text-hero text-gray-1">{title}</h1>
      <div className="mt-6 max-w-3xl space-y-4 leading-[1.625] text-gray-2">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  )
}

export function PrivacyPage() {
  return (
    <PolicyPage
      title="Kebijakan Privasi"
      paragraphs={[
        `${SITE_NAME} tidak memiliki akun pengguna, tidak menyimpan data di server sendiri, dan tidak memasang pelacak iklan.`,
        'Berita yang Anda simpan, komentar yang Anda tulis, dan 50 berita terakhir yang Anda buka disimpan hanya di browser Anda. Menghapus data situs di browser akan menghapusnya.',
        'Berita diambil dari API publik dan gambar dimuat langsung dari server penerbit. Pihak tersebut dapat menerima data teknis seperti alamat IP Anda, sesuai kebijakan masing-masing.',
      ]}
    />
  )
}

export function TermsPage() {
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
