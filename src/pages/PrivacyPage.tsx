import { PolicyPage } from '@/components/common/PolicyPage'
import { SITE_NAME } from '@/constants/site'

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Kebijakan Privasi"
      paragraphs={[
        `${SITE_NAME} tidak memiliki akun pengguna, tidak menyimpan data di server sendiri, dan tidak memasang pelacak iklan.`,
        'Berita yang Anda simpan, komentar yang Anda tulis, 50 berita terakhir yang Anda buka, dan pilihan mode gelap disimpan hanya di browser Anda. Menghapus data situs di browser akan menghapusnya.',
        'Berita diambil dari API publik dan gambar dimuat langsung dari server penerbit. Pihak tersebut dapat menerima data teknis seperti alamat IP Anda, sesuai kebijakan masing-masing.',
      ]}
    />
  )
}
