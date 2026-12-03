# Rancangan Spesifik Step-by-Step Pengembangan Landing Page High-Conversion

Dokumen ini merupakan cetak biru final setelah seluruh keputusan arsitektur, harga, jalur pembayaran, mekanisme masuk aplikasi, dan urutan rilis dikunci bersama pemilik produk. Seluruh naskah dan tata letak merujuk langsung pada [draf_landing_page_high_conversion_pasca_audit.md](file:///c:/Penyimpanan%20utama/Desktop/BELAJAR/ProDigMeta/LandingPage/draf_landing_page_high_conversion_pasca_audit.md) serta mengikuti kaidah [PEDOMAN KOMPREHENSIF PENYUSUNAN LANDING PAGE HIGH-CONVERSION_ KAIDAH ANATOMI, COPYWRITING, DAN STRATEGI KONVERSI.md](file:///c:/Penyimpanan%20utama/Desktop/BELAJAR/ProDigMeta/LandingPage/PEDOMAN%20KOMPREHENSIF%20PENYUSUNAN%20LANDING%20PAGE%20HIGH-CONVERSION_%20KAIDAH%20ANATOMI,%20COPYWRITING,%20DAN%20STRATEGI%20KONVERSI.md).

---

## Ringkasan Keputusan Terkunci

* **Model Rilis (Tanpa Pre-Order):** Kode LP dibangun lebih dulu memakai *placeholder*/grafik vektor antarmuka dan video demo hasil *generate*. Pembayaran **hanya dibuka ke publik setelah MVP 3 fitur inti selesai dibuat** dan aset visual asli dipasang, sehingga pembeli yang lunas QRIS langsung bisa memakai aplikasinya saat itu juga.
* **Stack Hosting & Domain:** **Vercel** (`Next.js App Router` + API Routes) menggunakan subdomain `.vercel.app`.
* **Gerbang Pembayaran:** **Mayar** (mendukung merchant perorangan/KTP, QRIS instan, pembayaran 3 tier periode, dan *webhook* status lunas).
* **Struktur Harga 3 Periode:**
  * Paket 1 Bulan: **Rp35.000 / bulan**
  * Paket 6 Bulan: **Rp165.000 / 6 bulan** (termasuk 3 bonus)
  * Paket 1 Tahun (Utama): **Rp249.000 / tahun** untuk promo gelombang awal **20 pemilik kos pertama** (termasuk 3 bonus), lalu kembali ke harga normal **Rp299.000 / tahun**.
* **Arsitektur Masuk Aplikasi (*Zero-Password* & Rp0 Biaya WA Gateway):** Setelah bayar lunas, pembeli langsung masuk lewat sesi otomatis di halaman terima kasih (*Thank You Page*), mengatur **PIN 6 angka** pribadi, dan menerima cadangan tautan sekali klik (*Magic Link*) + file bonus via email. Pemakaian harian maupun saat ganti HP cukup memakai **Nomor WhatsApp + PIN 6 angka**.
* **Strategi Validasi:** Uji tahap 1 ke **10 pemilik kos awal secara organik** (target minimal 20% atau 2 orang membayar nyata), lalu lanjut **Meta Ads minimal 7 hari** dengan A/B *split-test* 2 headline.

---

## FASE 1: Persiapan Aset Produk, Visual Sementara, dan Akun Layanan (Hari 1–3)

### Langkah 1.1: Penetapan Brand, Akun WhatsApp CS, & Akun Layanan Dasar
1. Kunci nama merek pengganti `[Nama Aplikasi]` di seluruh file (disarankan singkat dan akrab bagi pemilik kos usia 35–55 tahun).
2. Siapkan satu nomor **WhatsApp Business** khusus layanan pelanggan dan pendampingan awal agar saat pembeli mengklik tautan tanya CS atau butuh bantuan reset PIN manual, identitas pengirim terlihat resmi.
3. Daftarkan akun gratis/awal pada empat layanan inti berikut:
   * **Vercel:** Untuk hosting LP, API Routes, dan aplikasi web nanti pada satu proyek/subdomain `.vercel.app`.
   * **Database Ringan Kompatibel Vercel (misal Supabase atau Neon Postgres tier gratis):** Untuk menyimpan data pelanggan berbayar, kuota promo 20 orang, kode sesi *Magic Link*, dan akun aplikasi kos nanti.
   * **Mayar:** Daftar dan selesaikan verifikasi KTP/rekening pencairan QRIS.
   * **Resend (tier gratis):** Untuk mengirim email otomatis berisi *Magic Link* cadangan dan tautan unduh 3 panduan bonus begitu pembayaran lunas.

### Langkah 1.2: Penyiapan 3 File Bonus Siap Pakai (Ref: Bagian 7, Baris 140–153)
Draf isi dari ketiga bonus telah disediakan pada folder [bonus/](file:///c:/Penyimpanan%20utama/Desktop/BELAJAR/ProDigMeta/LandingPage/bonus):
1. [1_checklist_serah_terima_kamar.md](file:///c:/Penyimpanan%20utama/Desktop/BELAJAR/ProDigMeta/LandingPage/bonus/1_checklist_serah_terima_kamar.md) (senilai Rp65.000)
2. [2_tata_tertib_dan_perjanjian_kos.md](file:///c:/Penyimpanan%20utama/Desktop/BELAJAR/ProDigMeta/LandingPage/bonus/2_tata_tertib_dan_perjanjian_kos.md) (senilai Rp60.000)
3. [3_panduan_cas_elektronik_dan_penyesuaian_sewa.md](file:///c:/Penyimpanan%20utama/Desktop/BELAJAR/ProDigMeta/LandingPage/bonus/3_panduan_cas_elektronik_dan_penyesuaian_sewa.md) (senilai Rp50.000)

Sesuaikan bagian `[Nama Kos / Nama Aplikasi]` pada ketiga draf tersebut, lalu ekspor menjadi format siap cetak/unduh yang ditaruh pada rute unduhan terproteksi (hanya bisa diakses pembeli berstatus `paid` untuk Paket 6 Bulan atau Paket 1 Tahun).

### Langkah 1.3: Produksi Aset Visual Tahap Awal (Placeholder/Vector & Video Generate)
1. **Video Demo Hero 20–25 Detik (Bagian 2, Baris 34–45):**
   * Buat video demo hasil *generate* (berisi teks layar besar + alur 4 adegan yang menampakkan sosok pemilik kos sebagai *Human Element*, daftar status warna jatuh tempo, klik kirim WA, dan ringkasan kas bulanan).
   * Ekspor dalam format MP4 ringan (target < 4 MB) + 1 gambar *poster* statis.
2. **Grafik Vektor / Placeholder UI (Bagian 4 & Bagian 6, Baris 76 & 119–136):**
   * Buat 1 ilustrasi vektor/mockup HP di tangan pemilik kos untuk Bagian 4, dan 3 grafik mockup bersih (contoh kuitansi resmi berlogo nama kos, tampilan pesan tagihan WA, serta ringkasan kas bulanan) untuk Bagian 6.
   * Pastikan total gambar di Bagian 6 tetap maksimal **7 gambar** (*Performance Speed Cap*, Bab 3.6) dan berformat WebP < 100 KB per file.
   * *Catatan penting:* Seluruh placeholder/grafik vektor ini wajib ditukar dengan tangkapan layar aplikasi nyata saat Fase 4 (setelah MVP 3 fitur inti selesai) sebelum LP dibuka ke 10 pemilik kos pertama.

---

## FASE 2: Arsitektur Vercel, Checkout Mayar, dan Sistem Masuk Hybrid (Hari 3–7)

### Langkah 2.1: Struktur Proyek di Vercel (`Next.js App Router`)
Bangun LP dan *backend* pembayaran dalam satu repositori Next.js di Vercel agar LP dan aplikasi nantinya berbagi domain `.vercel.app` yang sama (menghindari masalah pindah domain bagi pengguna yang menyimpan aplikasi di layar HP mereka):
* `GET /`: Halaman Landing Page (mendukung parameter `?v=a` atau `?v=b` untuk *split-test* headline).
* `POST /api/checkout`: Menerima pilihan paket (`monthly` | `semiannual` | `annual`), `nama`, `whatsapp`, `email`, serta menyimpan `variant` dan `cta_position`, lalu memanggil API Mayar untuk membuat tautan pembayaran QRIS dan mengembalikan `checkoutUrl`.
* `POST /api/webhooks/mayar`: Menerima notifikasi lunas dari Mayar, memverifikasi *signature/secret* webhook, memperbarui status langganan di database, mengurangi kuota promo jika paket tahunan Rp249.000, menerbitkan `session_token` sekali pakai, dan mengirim email *Magic Link* + bonus via Resend.
* `GET /terima-kasih`: Halaman tujuan pasca-bayar (*redirect URL* dari Mayar). Mengecek status transaksi, langsung membuka formulir set **PIN 6 angka** untuk pengguna baru, tombol **Masuk ke Aplikasi Sekarang**, dan tombol **Unduh 3 Paket Bonus** (untuk Paket 6 Bulan & Tahunan).
* `GET /api/promo-status`: Mengembalikan sisa kuota riil promo tahunan (`20 - paid_annual_promo_count`) dan waktu berakhir gelombang agar widget *countdown* dan harga tampilan sinkron 100% dengan sisi server.

### Langkah 2.2: Konfigurasi 3 Paket Harga & Scarcity Riil di Mayar
Buat konfigurasi penawaran di Mayar + logika server Vercel:
1. **Paket Bulanan:** Rp35.000 (masa aktif 30 hari, tanpa bonus).
2. **Paket 6 Bulan:** Rp165.000 (masa aktif 180 hari, akses penuh 3 bonus).
3. **Paket Tahunan Promo vs Normal:**
   * Jika `paid_annual_promo_count < 20` DAN `Date.now() < promo_end_timestamp`: `POST /api/checkout` menerbitkan tagihan Mayar senilai **Rp249.000** (masa aktif 365 hari, akses penuh 3 bonus).
   * Begitu kuota 20 pembeli terbayar tercapai atau waktu habis: endpoint otomatis menerbitkan tagihan **Rp299.000** dan halaman Bagian 8–9 menampilkan harga normal Rp299.000/tahun (*Strict Integrity Principle*, Bab 3.9).

### Langkah 2.3: Alur Masuk Aplikasi Hybrid Anti-Gaptek (Robust & Rp0 Biaya WA API)
Alur masuk dirancang agar pemilik kos yang sering lupa kata sandi tetap bisa masuk dengan mudah tanpa membebani biaya langganan WA Gateway bulanan:
1. **Saat Selesai Bayar QRIS:** Pembeli otomatis diarahkan Mayar ke `/terima-kasih?order=...`. Sistem memverifikasi pembayaran dan meminta pembeli mengetik **6 angka PIN** yang mudah mereka ingat (misal tanggal lahir atau PIN pilihan) lalu langsung masuk ke halaman utama aplikasi.
2. **Pemakaian Harian / Ganti HP:** Layar masuk aplikasi hanya meminta **Nomor WhatsApp** + **PIN 6 angka** (tidak perlu mengetik alamat email maupun kata sandi huruf besar-kecil).
3. **Dua Jalur Pemulihan Bila Lupa PIN:**
   * *Mandiri (Otomatis Gratis):* Klik tombol **"Kirim Tautan Masuk ke Email"** yang mengirim *Magic Link* berlaku 15 menit via Resend untuk menyetel ulang PIN.
   * *Bantuan Manusia (Untuk yang jarang buka email):* Klik tombol **"Lupa PIN? Minta Bantu via WhatsApp"** menuju WA CS Anda; Anda tinggal cek nomor WA tersebut di tabel transaksi Mayar/database lalu bantu reset PIN atau kirimkan tautan masuk sekali pakai secara manual lewat chat WA.

### Langkah 2.4: Strategi Mitigasi Risiko `.vercel.app` untuk Meta Ads
Karena keputusan Anda tetap memakai subdomain `.vercel.app` seterusnya (termasuk saat beriklan di Meta Ads):
* **Pelacakan Konversi Server-Side (CAPI):** Jangan hanya mengandalkan Pixel browser. Pasang **Meta Conversions API (CAPI)** di `/api/webhooks/mayar` dan `/api/checkout` agar peristiwa `InitiateCheckout` dan `Purchase` terkirim langsung dari server Vercel ke Meta dengan *User Data Hashing* (email/nomor HP) sehingga atribusi iklan tetap akurat meski tidak memakai verifikasi domain kustom di Business Manager.
* **Penjaga Kepercayaan (*Trust Signal*):** Karena alamat `.vercel.app` kurang akrab bagi sebagian pemilik kos saat diminta bayar QRIS, tampilkan nama pemilik/pengelola resmi, tautan WhatsApp CS yang aktif di Bagian 9, serta bukti nyata aplikasi di Bagian 6 dan garansi 7 hari agar keraguan berkurang.
* **Kunci Subdomain Sejak Awal:** Gunakan satu nama subdomain `.vercel.app` yang rapi dan jangan diganti lagi setelah pengguna awal menyimpan aplikasinya di layar HP mereka.

---

## FASE 3: Perakitan UI/UX Landing Page di Vercel (Hari 7–10)

Susun komponen di Next.js mengikuti urutan kaku [draf_landing_page_high_conversion_pasca_audit.md](file:///c:/Penyimpanan%20utama/Desktop/BELAJAR/ProDigMeta/LandingPage/draf_landing_page_high_conversion_pasca_audit.md) tanpa menukar posisi Bagian 1–5 maupun Bagian 7–9.

### Langkah 3.1: Standar Visual & Navigasi Mobile-First
* Kontainer utama `max-width: 640px` terpusat, margin samping `16px–20px` di mobile.
* Ukuran teks isi `16px–18px` (`line-height: 1.6`), kontras tinggi (`#111827` pada latar `#FFFFFF` / `#F8FAFC`).
* Nol *navbar* atas dan nol tautan keluar pada *footer* agar pengunjung fokus membaca hingga menekan salah satu tombol CTA.
* Seluruh tombol CTA membuka **Modal/Drawer Pilih Paket & Isi Data Ringan (Nama, No. WA, Email)** yang menyorot **Paket 1 Tahun Promo Rp249.000** sebagai opsi teratas yang sudah terpilih (*pre-selected default*), diikuti opsi 6 Bulan (Rp165.000) dan Bulanan (Rp35.000), lalu tombol **"Lanjut Bayar QRIS"**.

### Langkah 3.2: Pemetaan Komponen Persis per Blok

| Urutan Blok | Referensi Draf Pasca-Audit | Implementasi Komponen Next.js |
| :--- | :--- | :--- |
| **Blok 1: Hero Headline** | Bagian 1 (Baris 19–28) | Komponen `HeroHeadline` membaca parameter varian `?v=a` atau `?v=b` untuk menampilkan salah satu dari 2 kandidat *split-test*. |
| **Blok 2: Media Pembuka & CTA 1** | Bagian 2 (Baris 32–52) | Komponen `<video autoPlay muted loop playsInline poster="/poster-hero.webp">` di-host lokal dari `/public/video/` pada Vercel (nol *link out* YouTube), disusul Micro-Copy, 4 lencana model kos, dan tombol **CTA 1** (`Mulai Pakai Sekarang`). |
| **Blok 3: Problems** | Bagian 3 (Baris 55–68) | Daftar 5 pertanyaan *Momentum YA* dengan kartu bersih bernomor `1–5` dan kalimat transisi bawah. |
| **Blok 4: Solutions** | Bagian 4 (Baris 71–83) | Deskripsi lugas + komponen gambar *high-res* (tahap awal pakai grafik vektor/placeholder; wajib tukar foto nyata pasca-MVP) + 2 blok keunggulan utama. |
| **Blok 5: Benefit & CTA 2** | Bagian 5 (Baris 86–116) | 7 poin manfaat bernomor `1–7` (tanpa emoji dekoratif pada teks; poin 7 menegaskan layanan pendampingan WA) + tombol **CTA 2** (`Amankan Akses Sekarang`). |
| **Blok 6: Social Proof** | Bagian 6 (Baris 119–136) | Galeri maksimal 7 gambar (*lazy-loaded*, format WebP, fitur *tap-to-zoom* modal lokal) menampilkan placeholder/vektor mockup saat bangun awal lalu ditukar tangkapan layar asli MVP + slot testimoni beta asli. |
| **Blok 7: Bonus** | Bagian 7 (Baris 140–153) | 3 kartu bonus relevan dengan label nominal `Rp65.000`, `Rp60.000`, dan `Rp50.000` (gratis untuk Paket 6 Bulan & 1 Tahun). |
| **Blok 8: Pricing 3 Periode & Garansi** | Bagian 8 (Baris 157–185) | Kartu perbandingan 3 periode (Bulanan Rp35.000, 6 Bulan Rp165.000, dan **Tahunan Promo Rp249.000** dengan harga normal ~~Rp299.000~~ dicoret), rekap lengkap isi paket, serta kotak **Garansi 7 Hari Coba Tanpa Risiko**. |
| **Blok 9: Scarcity & CTA 3** | Bagian 9 (Baris 188–205) | Mengambil data dari `/api/promo-status` untuk menampilkan sisa kuota riil dari 20 pemilik kos pertama + timer menuju batas gelombang, diikuti **CTA 3** (`Ambil Promo Sekarang`), teks konfirmasi QRIS Mayar, dan tautan WhatsApp CS. |
| **Blok 10: FAQ Penutup** | Bagian Tambahan (Baris 208–234) | *Accordion* 6 poin (menjelaskan login gampang No. WA + PIN 6 angka, opsi non-meteran, pengiriman dari WA pribadi, aman ganti HP, nol potong saldo otomatis, dan klaim garansi 7 hari) + CTA pengingat di paling bawah. |

### Langkah 3.3: Pemeriksaan Kebersihan Bahasa & Kecepatan
* Pastikan seluruh teks render akhir memiliki **0** *em dash* (`—`), **0** emoji dekoratif, dan **0** kata teknis terlarang (*PWA, browser, database, instal, Play Store, Android, iPhone, memori HP, PDF*).
* Target *Largest Contentful Paint* (LCP) < 2,5 detik di simulasi jaringan 4G seluler pada Google PageSpeed Insights.

---

## FASE 4: Pembangunan MVP 3 Fitur Inti & Penggantian Aset Nyata (Gerbang Sebelum Rilis Publik)

Mengikuti keputusan Anda untuk **tidak memakai skema Pre-Order**, LP yang sudah selesai pada Fase 3 disimpan pada URL *staging/preview* terproteksi hingga MVP siap dipakai.

### Langkah 4.1: Kunci Ruang Lingkup MVP pada 3 Alur Kerja Inti (Ref: Bab 5.1 Langkah 3)
Bangun versi pertama aplikasi kos di proyek yang sama (atau terhubung ke database yang sama) hanya untuk 3 alur esensial:
1. **Manajemen Kamar & Indikator Jatuh Tempo:** Tambah kamar, tanggal masuk/tagih, nominal sewa, dan toggle modular 4 model kos (Token Mandiri, All-In, Meteran kWh/air, Split Bill) dengan warna status tegas (*Jatuh Tempo Hari Ini, H-3, Lunas*).
2. **Tagih 1 Klik ke WhatsApp Pribadi & Kuitansi Resmi:** Tombol `Kirim Tagihan WA` membuka `wa.me` berisi teks sopan rincian sewa + tautan gambar/halaman kuitansi resmi berlogo nama kos yang tersimpan di riwayat bayar.
3. **Catatan Kas Kos Terpisah:** Input pemasukan sewa dan pengeluaran perawatan kos (ganti keran, token umum, iuran) dengan tampilan ringkas sisa untung bersih bulanan.

*(Hindari membangun fitur akuntansi kompleks, manajemen banyak cabang sekaligus, atau integrasi API pihak ketiga mahal pada versi pertama.)*

### Langkah 4.2: Tukar Placeholder dengan Bukti Asli & Uji End-to-End
1. Ambil tangkapan layar asli dari MVP yang baru jadi untuk mengganti seluruh placeholder/grafik vektor di **Bagian 4** (foto pemilik kos memegang HP berlayar aplikasi asli) dan **Bagian 6** (3 bukti nyata kuitansi, pesan WA, dan kas bulanan), serta perbarui **Video Hero Bagian 2** bila dibutuhkan.
2. Lakukan uji transaksi QRIS Mayar berbayar nominal kecil/sandbox secara utuh: klik CTA -> isi Nama, No. WA, Email -> bayar QRIS -> masuk ke `/terima-kasih` -> atur PIN 6 angka -> masuk ke aplikasi -> coba login ulang di HP lain memakai No. WA + PIN 6 angka -> cek kuota promo berkurang di `/api/promo-status` -> cek email *Magic Link* + 3 file bonus masuk.

---

## FASE 5: Instrumentasi Pelacakan, Uji 10 Beta Organik, dan Meta Ads 7 Hari

### Langkah 5.1: Pemasangan Meta Pixel + Server-Side CAPI
1. **`PageView` & `ViewContent`:** Memuat metadata `variant` (`a` atau `b`).
2. **`ScrollDepth`:** Melacak pencapaian gulir 50% (area Benefit) dan 80% (area Pricing & Scarcity).
3. **`InitiateCheckout`:** Terpicu saat tombol CTA diklik atau modal checkout dikirim, membawa `cta_position` (`hero | benefit | scarcity | faq`), `selected_plan`, dan `variant`.
4. **`Contact`:** Terpicu saat tautan sekunder Tanya CS WA di Bagian 9 diklik.
5. **`Purchase` (Server-Side CAPI + Pixel Deduplication):** Terpicu hanya saat webhook Mayar mengonfirmasi status `paid`, mengirim nominal transaksi aktual (`35000`, `165000`, `249000`, atau `299000` IDR) lengkap dengan `event_id` agar akurat untuk optimasi Meta Ads.

### Langkah 5.2: Validasi Tahap 1: 10 Pemilik Kos Awal Secara Organik (Minggu 1–2 Pasca-MVP)
1. Bagikan tautan LP langsung kepada **10 pemilik kos atau kontrakan** dari jaringan pribadi, kenalan, atau grup komunitas pemilik properti secara organik.
2. **Syarat Lolos ke Iklan Berbayar (Bab 5.1 Langkah 2):** Minimal **20% (2 dari 10 orang)** bersedia melakukan pembayaran nyata lewat QRIS Mayar. Jika belum tercapai, wawancara langsung mengapa mereka ragu lalu perbaiki penawaran atau kejelasan aplikasi sebelum mengeluarkan uang iklan.
3. Kumpulkan tangkapan layar ulasan WhatsApp asli dari pembeli awal yang puas (dengan izin mereka), lalu pasang maksimal 3 gambar ke slot testimoni nyata di **Bagian 6** (menjaga total gambar Bagian 6 <= 7 gambar).

### Langkah 5.3: Validasi Tahap 2: Meta Ads 7 Hari & Split-Test Headline
1. Alokasikan anggaran pengujian awal sebesar **Rp500.000–Rp1.000.000** menggunakan **dana usaha/uang dingin** (dilarang memakai dana pinjaman berbunga sesuai etika Bab 1.2 poin 3).
2. Jalankan 3 variasi video pendek Ad Creative di Meta Ads yang terhubung ke A/B *split-test* 50:50 LP:
   * **Varian A (`?v=a`):** *"Tagihan Kos Terkirim Tepat Waktu dan Untung Bersih Terlihat Jelas, Cukup dari HP Anda."*
   * **Varian B (`?v=b`):** *"Capek Mengetik Tagihan Satu per Satu dan Uang Kos Tercampur Belanja? Bereskan dari HP Sekali Klik."*
3. **Aturan Evaluasi Minimum 7 Hari (Bab 1.2 & Bab 5.1):**
   * Jangan mematikan iklan atau merombak LP sebelum akumulasi data **7 hari penuh** terkumpul.
   * Pantau *Hook Rate* iklan (target >= **30%**) dan CPC (target < **Rp1.500**). Jika *Hook Rate* di bawah **20%**, perbaiki 3 detik pertama video iklan dan uji kombinasi headline lain dari 10 variasi pada Lampiran B.
4. **Penegakan Kuota 20 Pembeli Promo:** Begitu `paid_annual_promo_count` menyentuh 20 transaksi lunas (gabungan uji organik + Meta Ads), sistem otomatis mengubah harga Paket Tahunan ke tarif normal **Rp299.000/tahun** secara permanen.
