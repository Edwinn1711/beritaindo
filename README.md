# BeritaIndo

Portal berita Indonesia berbasis React. Dibuat untuk technical test Frontend Development, Magang Mandiri SEAL Batch 1 2027.

Situs ini sepenuhnya frontend: berita diambil langsung dari API publik oleh browser, tanpa backend, database, atau login.

**Lihat situsnya: <https://beritaindo.vercel.app>**

![Homepage BeritaIndo di layar desktop](docs/beranda.jpg)

| Halaman kategori | Tampilan ponsel |
| --- | --- |
| <img src="docs/kategori.jpg" alt="Halaman kategori Ekonomi di layar desktop" width="560"> | <img src="docs/ponsel.jpg" alt="Homepage di layar ponsel dengan navigasi bawah" width="220"> |

## Fitur

- Homepage dengan carousel berita utama yang bergeser otomatis, Berita Terpopuler, shortcut kategori, grid berita dengan pagination, dan section per kategori
- Delapan kategori: Terbaru, Nasional, Internasional, Ekonomi, Olahraga, Teknologi, Hiburan, Gaya Hidup
- Halaman detail dengan ringkasan, link ke penerbit, komentar lokal, dan berita terkait
- Pencarian judul dan ringkasan, dengan kata kunci tersimpan di URL
- Simpan berita di `localStorage`
- Bagikan lewat Web Share API, atau salin tautan
- Mode gelap, dengan pilihan yang tersimpan di browser
- Animasi ringan yang mati jika pengguna memilih gerak dikurangi
- State loading, error, kosong, dan halaman 404
- Responsif mulai dari lebar 320px

## Teknologi

React 19, TypeScript, Vite, Tailwind CSS 4, React Router, Lucide, dan Vitest.

## Menjalankan proyek

Butuh Node.js 22.12 ke atas, atau versi 20 mulai dari 20.19.

```bash
npm install
npm run dev
```

Buka <http://localhost:5173>. Tidak ada environment variable yang perlu diisi.

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Server pengembangan |
| `npm run lint` | Pemeriksaan kode |
| `npm test` | Unit test |
| `npm run build` | Pemeriksaan tipe dan build produksi ke `dist/` |
| `npm run preview` | Menjalankan hasil build secara lokal |

## Sumber data

| API | Alamat |
| --- | --- |
| Utama | <https://berita-indo-api-next.vercel.app/> |
| Cadangan | <https://api-berita-indonesia-iota.vercel.app/> ([dokumentasi](https://github.com/renomureza/api-berita-indonesia)) |

Setiap kategori menggabungkan minimal dua sumber dari CNN Indonesia, CNBC Indonesia, ANTARA News, Republika, dan SINDOnews. Pemetaannya ada di [`src/services/api/feeds.ts`](src/services/api/feeds.ts).

- Setiap request dibatasi 8 detik dan dicoba ulang sekali jika jaringan atau server gagal. Setelah itu feed yang sama diambil dari API cadangan.
- Jika satu sumber gagal, sumber lain tetap tampil. Error hanya muncul jika semuanya gagal.
- Hasil disimpan di memori selama 5 menit, dan berita ganda dibuang.

### Pemuatan gambar

Server gambar ANTARA News lambat, jadi ukuran foto disesuaikan agar pembaca tidak menunggu lama.

- Setiap foto diminta dalam ukuran yang mendekati kotaknya. Aturannya ada di [`src/utils/imageSize.ts`](src/utils/imageSize.ts).
- Foto besar menampilkan versi kecilnya dulu, lalu diganti versi tajam.
- Carousel hanya memuat foto yang tampil dan satu foto berikutnya. Beritanya diambil bergantian dari setiap sumber.

### Batasan data

- API hanya memberi judul, ringkasan, gambar, dan link. Artikel lengkap dibaca di situs penerbit.
- API tidak punya data popularitas. Berita Terpopuler memakai pilihan redaksi ANTARA News, dan halamannya menyebutkan hal itu.
- API tidak bisa mengambil satu berita berdasarkan ID. ID di `/news/:id` adalah link penerbit yang dikodekan, lalu dicocokkan dengan feed. Berita yang sudah keluar dari feed menampilkan pesan dan link ke artikel asli.
- Pencarian mencakup berita terbaru yang tersedia di semua kategori, bukan seluruh arsip penerbit.

## Desain

Tampilan Home dan Detail mengikuti [file Figma](https://www.figma.com/design/8S0WY7A17MxAe08rCha7XN/Example-Project?node-id=642-3237) dari brief. Beberapa bagian sengaja berbeda:

- Banner iklan dan newsletter diganti ajakan media sosial dan pencarian, karena tidak ada backend.
- Komentar hanya tersimpan di browser pembaca.
- Homepage punya tambahan shortcut kategori, section per kategori, dan badge di berita utama. Urutan bagian dari Figma tetap.
- Mode gelap tidak ada di Figma. Tampilan awal selalu terang.
- Tombol dan link kecil memakai biru yang lebih tua dari palet yang sama agar teksnya terbaca.

## Struktur

```text
src/
  components/   Komponen UI, dikelompokkan per fitur
  constants/    Kategori, sumber berita, dan identitas situs
  hooks/        Pengambilan data dan state bersama
  pages/        Satu file per halaman
  services/     API (fetch, fallback, normalisasi) dan localStorage
  styles/       Design token dan gaya global
  types/        Tipe data berita
  utils/        Fungsi murni: tanggal, pagination, pencarian, ID
```

## Deploy ke Vercel

1. Unggah repositori ini ke GitHub.
2. Di Vercel, pilih **Add New > Project**, lalu impor repositorinya.
3. Klik **Deploy**. Pengaturan build terbaca otomatis.

[`vercel.json`](vercel.json) mengarahkan semua alamat ke `index.html`, sehingga refresh dan link langsung seperti `/category/nasional` tidak menghasilkan 404.

Alamat gambar pratinjau link diisi saat build dari `VERCEL_PROJECT_PRODUCTION_URL`, yang disediakan Vercel. Pratinjaunya sama untuk semua halaman, karena situs statis tidak bisa membuat pratinjau per berita.

## Hak cipta

Judul, ringkasan, dan gambar berita adalah milik penerbit masing-masing.
