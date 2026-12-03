# Draf Landing Page Pasca-Audit: BantuKos (Versi Ringkas & Siap Tayang)

Dokumen ini adalah versi pemadatan kalimat dari draf pasca-audit agar nyaman dibaca cepat lewat layar HP, langsung menembak pesan inti tanpa basa-basi panjang, namun tetap patuh penuh pada urutan 1–9, tiga lokasi CTA, integritas harga/scarcity, dan bebas pola penulisan AI.

---

## Catatan Arsitektur, Funneling, dan Kesiapan Validasi (Internal)

* **Produk:** BantuKos (manajemen kos dan kontrakan ringan dari HP).
* **Gerbang Rilis (Tanpa Pre-Order):** Kode LP dibangun terlebih dahulu di Vercel memakai placeholder/vektor antarmuka dan video demo simulasi. Pembayaran **baru dibuka setelah MVP 3 fitur inti selesai** sehingga pembeli yang lunas QRIS langsung memakai aplikasinya hari itu juga.
* **Kejujuran & Kebersihan Istilah:** Nol testimoni palsu (*Absolute Honesty Mandate*) dan nol jargon teknis di teks publik (*PWA, browser, database, instal, Play Store, Android, iPhone, memori HP, PDF*).
* **Pembayaran & Akses Hybrid:** Hosting di **Vercel** (`.vercel.app`) terhubung ke **Mayar** (QRIS instan), otomatis mengarahkan pembeli ke `/terima-kasih` untuk membuat **PIN 6 angka** dan mengunduh bonus, serta mengirim *Magic Link* cadangan via email. Masuk harian selanjutnya memakai **Nomor WhatsApp + PIN 6 angka**.
* **Protokol Validasi:** Uji tahap 1 ke **10 pemilik kos awal secara organik** (minimal 20% bayar), lalu **Meta Ads minimal 7 hari** dengan A/B *split-test* 2 headline.

---

## BAGIAN 1: Headline & Subheadline
*(Diselaraskan paling akhir. Memakai Kandidat Uji A dari 10 variasi split-test.)*

### Headline
> # Tagihan Kos Beres Tepat Waktu, Untung Bersih Kelihatan di HP.

### Subheadline
> Kirim tagihan dan kuitansi lewat WA pribadi Anda, plus pisahkan kas kos dari belanja harian.

---

## BAGIAN 2: Video Opening (Hero Visual) & Titik CTA 1

### Panduan Aset Video *(Internal)*
* Demo 20–25 detik tanpa suara dengan teks layar besar dan unsur manusia (*Human Element*): buku coretan -> layar HP daftar kamar -> 1 klik kirim WA pribadi -> kas bersih & pemilik kos tenang.
* Diputar terisolasi di Vercel tanpa tautan keluar YouTube. Selama MVP dibuat, menggunakan demo interaktif vektor (otomatis berganti ke `<video>` lokal bila MP4 sudah tersedia).

### Micro-Copy & Trust Bar
> Cek kamar jatuh tempo, kirim tagihan plus kuitansi ke WA dalam 1 klik. Langsung dari HP.
>
> Cocok untuk semua sistem kos: **Token Listrik Mandiri** | **Listrik Gabung Sewa (All-In)** | **Catat Meteran Listrik & Air** | **Bagi Rata Tagihan Induk**

### Titik CTA 1 *(Hero Section)*
> **[ Mulai Pakai Sekarang ]**
> *Mulai Rp35rb/bln atau Tahunan Promo Rp249rb via QRIS. Garansi 7 hari.*

---

## BAGIAN 3: Problems (5 Masalah Universal)

> ## Masih sering kejadian hal ini di kos Anda?
>
> 1. Kecolongan telat nagih karena tanggal bayar tiap kamar beda?
> 2. Sungkan sekaligus capek ngetik pesan tagihan satu per satu ke WA?
> 3. Bukti transfer tenggelam di chat WA atau kuitansi kertas hilang?
> 4. Kamar penuh terus, tapi uang sewanya habis kecampur belanja harian?
> 5. Sering lupa catat biaya servis keran, sampah, atau tambahan alat elektronik?
>
> Kalau mayoritas jawab iya, waktunya pindah dari catatan kertas yang bikin pusing.

---

## BAGIAN 4: Solutions (Pengenalan Produk)

> ## Semua catatan sewa dan kas kos tertata di HP.
>
> BantuKos dibuat khusus buat pemilik kos dan kontrakan di Indonesia. Praktis tanpa perlu komputer.
>
> `[Ilustrasi Grafik Layar BantuKos di HP (Tukar Foto Nyata Saat MVP Jadi)]`
>
> **Dua hal yang bikin BantuKos beda:**
> 1. **Mengikuti aturan kos Anda:** Pakai token sendiri, all-in, catat meteran, atau bagi rata tagihan induk, semua bisa diatur.
> 2. **Nagih pakai nomor WA Anda sendiri:** Penghuni langsung kenal pengirimnya dan lebih cepat transfer saat ditagih.

---

## BAGIAN 5: Benefit (7 Manfaat Utama) & Titik CTA 2

> ## Ini yang langsung beres pas pakai BantuKos:
>
> 1. **Jatuh tempo langsung kelihatan:** Buka HP, langsung kelihatan warna kamar yang jatuh tempo hari ini dan yang lunas.
> 2. **Nagih sopan cukup 1 klik:** Pesan tagihan lengkap sudah tersusun di WA pribadi Anda, tinggal tekan kirim.
> 3. **Kuitansi resmi & riwayat aman:** Sekali catat bayar, kuitansi berlogo kos Anda langsung jadi. Data bulan lalu ketemu sekejap.
> 4. **Kas kos pisah dari uang pribadi:** Uang sewa dan biaya servis tercatat khusus, sisa untung bersih langsung terbaca.
> 5. **Kolom bersih sesuai model kos:** Pakai token mandiri? Bagian meteran tinggal disembunyikan biar layar tetap lega.
> 6. **Tanpa biaya tambahan per kamar:** Punya 4 atau 35 kamar sekaligus, biayanya tetap sama selama masa paket aktif.
> 7. **Dibantu tim kami lewat WA:** Bingung masukin data kamar pertama kali? Chat tim kami via WA sampai beres.
>
> **[ Amankan Akses Sekarang ]**
> *Pilih paket bulanan, 6 bulan, atau tahunan. Langsung aktif setelah bayar QRIS.*

---

## BAGIAN 6: Social Proof (Bukti Nyata Produk)

> ## Lihat dulu gambarannya sebelum Anda memutuskan.
>
> Karena BantuKos baru rilis, kami tampilkan wujud nyata hasilnya tanpa testimoni karangan:
>
> 1. Kuitansi resmi bernomor urut dengan nama kos Anda.
> 2. Pesan tagihan sopan di jendela WA pribadi Anda.
> 3. Ringkasan kas bulanan terpisah dari belanja harian.
>
> `[Slot Ulasan WhatsApp Asli Pengguna Awal (Maksimal 7 Gambar Total)]`

---

## BAGIAN 7: Bonus (3 Panduan Gratis Senilai Rp175.000)

> ## Ambil Paket 6 Bulan atau Tahunan, bawa pulang 3 panduan gratis (senilai Rp175.000)
>
> Selain aplikasi, tiga perlengkapan ini langsung Anda unduh setelah bayar:
>
> 1. **Checklist Serah Terima Kamar Anti Debat Deposit (Senilai Rp65.000):** Daftar cek kunci, kasur, AC, sampai keran saat masuk. Pegangan jelas sebelum balikkan deposit.
> 2. **Draf Tata Tertib dan Perjanjian Sewa Kos 1 Halaman (Senilai Rp60.000):** Aturan tamu, menginap, info pindah, dan deposit yang tegas tapi enak dibaca. Tinggal cetak.
> 3. **Panduan Hitung Cas Elektronik dan Penyesuaian Tarif Sewa (Senilai Rp50.000):** Patokan wajar cas kulkas dan penanak nasi plus contoh chat sopan saat naikkan tarif tahunan.

---

## BAGIAN 8: Penawaran Harga 3 Periode & Garansi

> ## Pilih paket paling nyaman buat Anda
>
> Berlaku untuk **seluruh kamar kos Anda**. Tidak ada tambahan biaya per pintu.
>
> * **Paket 1 Bulan:** **Rp35.000 / bulan** (coba ringan per bulan, tanpa bonus panduan).
> * **Paket 6 Bulan:** **Rp165.000 / 6 bulan** (setara Rp27.500/bln, hemat Rp45.000 dibanding bulanan, gratis 3 panduan bonus).
> * **Paket 1 Tahun (Paling Hemat):** ~~Rp299.000~~ **Rp249.000 / tahun** (cuma Rp20.750/bln atau kurang dari Rp700/hari, hemat Rp171.000 dibanding bayar bulanan setahun penuh, gratis 3 bonus).
>
> **Ringkasan yang Anda terima:**
> * Akses penuh BantuKos semua kamar tanpa batas pintu
> * Pengingat jatuh tempo, tagih 1-klik WA pribadi, kuitansi resmi, & kas terpisah
> * Gratis 3 panduan bonus senilai Rp175.000 (Paket 6 Bulan & 1 Tahun)
> * Pendampingan awal lewat WhatsApp sampai siap pakai
>
> **Garansi 7 Hari Coba Tanpa Risiko:** Pakai langsung untuk kelola kos Anda. Kalau dalam 7 hari dirasa belum membantu, kabari lewat WA dan uang kami kembalikan utuh 100%.

---

## BAGIAN 9: Scarcity & Urgency + Titik CTA 3

> ## Promo Tahunan Rp249.000 hanya untuk 20 pemilik kos pertama
>
> Dibatasi 20 pendaftar pertama atau hingga waktu habis agar tim kami fokus mendampingi lewat WA. Setelah kuota penuh, tarif kembali normal **Rp299.000/tahun**.
>
> `[Widget Hitung Mundur Aktif & Sisa Kuota Riil]`
>
> **[ Ambil Promo Sekarang ]**
> *Bayar aman via QRIS (m-banking, GoPay, OVO, DANA). Akses langsung aktif dan bonus siap diunduh.*
>
> `[Tautan Sekunder: Tanya Dulu ke WhatsApp CS Kami]`

---

## BAGIAN TAMBAHAN: Tanya Jawab Singkat (FAQ)

> ## Masih ragu? Cek jawaban singkatnya:
>
> **1. Saya kurang paham HP, apakah sulit pakainya?**
> Tampilannya simpel seperti catatan biasa. Selesai bayar langsung masuk, harian cukup pakai No. WA dan PIN 6 angka, plus tim kami siap pandu lewat WA.
>
> **2. Kos saya pakai token listrik sendiri, tetap terpakai?**
> Tetap terpakai. Bagian meteran bisa dimatikan dari layar. Pengingat bayar, tagih WA 1 klik, kuitansi, dan catatan kas tetap jalan penuh.
>
> **3. Kirim tagihan WA pakai nomor siapa?**
> Pakai nomor WA pribadi Anda sendiri. Penghuni langsung kenal itu pesan resmi dari Anda.
>
> **4. Kalau ganti HP atau HP rusak, catatannya hilang?**
> Aman. Masuk lagi di HP baru pakai Nomor WA dan PIN 6 angka Anda (atau tautan di email), semua data langsung muncul lagi.
>
> **5. Lewat masa paket nanti saldo kepotong otomatis?**
> Tidak ada potong saldo otomatis sama sekali. Kami kirim pengingat sebelum habis, keputusan lanjut sepenuhnya di tangan Anda.
>
> **6. Garansi 7 hari uang kembali benar-benar gampang?**
> Benar. Coba 7 hari penuh; kalau dirasa tidak cocok, chat kami lewat WA dan dana kami kembalikan utuh 100%.
>
> **[ Mulai Pakai Sekarang ]**
> *Bayar via QRIS, langsung aktif, garansi 7 hari uang kembali.*

---

## LAMPIRAN B: Kandidat Utama Split-Test Headline
* **Varian A (`?v=a`, Harapan + Keunggulan):** *"Tagihan Kos Beres Tepat Waktu, Untung Bersih Kelihatan di HP."*
* **Varian B (`?v=b`, Masalah + Keunggulan):** *"Capek Nagih Satu-Satu dan Uang Kos Habis Tak Terasa? Bereskan di HP."*
