# Draf Landing Page Pasca-Audit: BantuKos (Versi Orang Awam & Siap Tayang)

Dokumen ini adalah versi pembaruan menyeluruh setelah audit perspektif orang awam dan Landing Page Specialist:
1. Menghapus tombol beli prematur di bagian atas (Hero dan Benefit) serta bawah FAQ; **3 CTA difokuskan pada 3 pilihan paket harga** (Bulanan, 6 Bulan, Tahunan) beserta pengingat akhir di Scarcity.
2. Menghapus total kalimat yang merusak kepercayaan diri seperti *"karena baru rilis, tanpa testimoni karangan"* atau catatan placeholder developer di teks publik.
3. Menggunakan istilah sehari-hari yang langsung dimengerti pemilik kos (tanpa kata *All-In*, *Induk*, *logo kos*, atau bahasa formal kaku).

---

## Catatan Arsitektur & Kesiapan Validasi (Internal)

* **Produk:** BantuKos (manajemen kos dan kontrakan ringan dari HP).
* **Gerbang Rilis (Tanpa Pre-Order):** Kode LP dibangun terlebih dahulu di Vercel memakai ilustrasi vektor dan video demo alur kerja. Pembayaran baru dibuka ke publik setelah MVP 3 fitur inti selesai sehingga pembeli langsung bisa memakainya hari itu juga.
* **Kejujuran & Kebersihan Istilah:** Nol testimoni palsu (*Absolute Honesty Mandate*) dan nol jargon teknis di teks publik (*PWA, browser, database, instal, Play Store, Android, iPhone, memori HP, PDF*).
* **Pembayaran & Akses Hybrid:** Vercel (`.vercel.app`) terhubung ke **Mayar** (QRIS instan), otomatis mengarahkan pembeli ke `/terima-kasih` untuk menyetel **PIN 6 angka** dan mengunduh bonus, serta mengirim *Magic Link* cadangan via email. Masuk harian selanjutnya memakai **Nomor WhatsApp + PIN 6 angka**.

---

## BAGIAN 1: Headline & Subheadline

### Headline
> # Tagihan Kos Beres Tepat Waktu, Untung Bersih Kelihatan di HP.

### Subheadline
> Kirim tagihan dan kuitansi lewat WA pribadi Anda, plus pisahkan kas kos dari belanja harian.

---

## BAGIAN 2: Video Opening (Hero Visual)

> `[Pemutar Video Demo Cara Kerja BantuKos: 4 Adegan Tanpa Suara & Tanpa Tautan Keluar]`
>
> Cek kamar yang jatuh tempo, kirim tagihan plus kuitansi ke WA dalam 1 klik. Langsung dibuka dari HP.
>
> Cocok untuk semua sistem kos: **Listrik Token (Isi Sendiri)** | **Listrik Masuk Harga Sewa** | **Hitung Meteran Listrik / Air** | **Patungan Tagihan PLN / PDAM**

*(Nol tombol beli di bagian atas agar pembaca tidak terganggu sebelum memahami cara kerja produk.)*

---

## BAGIAN 3: Problems (5 Masalah Universal)

> ## Masih sering kejadian hal ini di kos Anda?
>
> 1. Kecolongan telat nagih karena tanggal bayar tiap kamar beda?
> 2. Sungkan dan capek ngetik pesan tagihan satu-satu ke WA penghuni?
> 3. Bukti transfer tenggelam di chat WA atau kuitansi kertas hilang?
> 4. Kamar penuh terus, tapi uang sewanya habis kecampur belanja harian?
> 5. Uang servis keran, sedot WC, atau beli token umum sering lupa dicatat?
>
> Kalau dua saja sering kejadian di kos Anda, cara catatnya yang perlu dirapikan.

---

## BAGIAN 4: Solutions (Pengenalan Produk)

> ## Semua catatan sewa dan kas kos tertata di HP.
>
> BantuKos adalah catatan manajemen kos online yang langsung Anda buka dari HP, tanpa komputer dan tanpa ribet belajar akuntansi.
>
> `[Gambaran tampilan daftar kamar dan kas kos BantuKos di layar HP Anda]`
>
> **Dua hal yang bikin BantuKos beda:**
> 1. **Mengikuti aturan kos Anda:** Mau pakai token sendiri, listrik masuk sewa, atau catat meteran, tinggal aktifkan yang Anda perlu.
> 2. **Tagihan keluar dari nomor WA Anda sendiri:** Penghuni menerima pesan sopan beserta kuitansi rapi langsung dari nomor WA pribadi Anda.

---

## BAGIAN 5: Benefit (7 Manfaat Utama)

> ## Ini yang langsung beres pas pakai BantuKos:
>
> 1. **Jatuh tempo langsung kelihatan:** Buka HP, langsung kelihatan warna kamar yang jatuh tempo hari ini dan yang sudah lunas.
> 2. **Nagih sopan cukup 1 klik:** Pesan tagihan lengkap sudah tersusun di WA pribadi Anda, tinggal tekan kirim.
> 3. **Kuitansi rapi atas nama kos Anda:** Sekali catat bayar, kuitansi langsung jadi. Riwayat bayar bulan lalu ketemu sekejap.
> 4. **Kas kos pisah dari uang pribadi:** Uang sewa dan biaya servis tercatat khusus, sisa untung bersih langsung terbaca.
> 5. **Bisa dicek dari mana saja:** Lagi di luar kota atau santai di rumah, cek kamar kosong dan yang sudah bayar tinggal buka HP.
> 6. **Tanpa biaya tambahan per kamar:** Punya 4 atau 35 kamar sekaligus, biayanya tetap sama selama masa paket aktif.
> 7. **Dibantu tim kami lewat WA:** Bingung masukin data kamar pertama kali? Chat tim kami lewat WA sampai beres.

---

## BAGIAN 6: Pratinjau Hasil Nyata (Product Proof)

> ## Seperti ini hasil yang nanti keluar di HP Anda:
>
> Ini tiga hasil kerja yang langsung jadi di HP setiap kali Anda mencatat sewa dan kas kos:
>
> 1. **Kuitansi Resmi Atas Nama Kos Anda:** Langsung jadi dan siap kirim ke penghuni begitu pembayaran dicatat.
> 2. **Pesan Tagihan Lewat WA Pribadi:** Teks tagihan sopan sudah terisi otomatis di WhatsApp Anda sendiri.
> 3. **Laporan Kas Kos Bulanan:** Uang sewa dan biaya perawatan terpisah jelas dari belanja pribadi.

---

## BAGIAN 7: Bonus (3 Panduan Siap Pakai Senilai Rp175.000)

> ## Plus, 3 Panduan Urus Penghuni Siap Pakai (Senilai Rp175.000)
>
> Gratis langsung bisa Anda unduh untuk pilihan Paket 6 Bulan dan Paket 1 Tahun:
>
> 1. **Checklist Serah Terima Kamar Anti Debat Deposit (Senilai Rp65.000):** Daftar cek kunci, kasur, AC, sampai keran saat masuk. Pegangan jelas sebelum balikkan deposit.
> 2. **Draf Tata Tertib dan Perjanjian Sewa Kos 1 Halaman (Senilai Rp60.000):** Aturan tamu, menginap, info pindah, dan deposit yang tegas tapi enak dibaca. Tinggal cetak.
> 3. **Panduan Hitung Cas Elektronik dan Penyesuaian Tarif Sewa (Senilai Rp50.000):** Patokan wajar cas kulkas dan penanak nasi plus contoh chat sopan saat naikkan tarif tahunan.

---

## BAGIAN 8: Penawaran Harga (3 Opsi CTA) & Garansi

> ## Pilih paket paling nyaman buat Anda
>
> Berlaku untuk **seluruh kamar kos Anda**. Tidak ada tambahan biaya per pintu.
>
> * **Opsi 1: Paket 1 Bulan (Rp35.000 / bulan)**
>   Cocok untuk coba pakai per bulan untuk seluruh kamar kos Anda.
>   `[ Tombol CTA: Pilih Paket 1 Bulan ]`
>
> * **Opsi 2: Paket 6 Bulan (Rp165.000 / 6 bulan)**
>   Setara Rp27.500/bln. Lebih hemat dari bulanan + gratis 3 panduan urus penghuni.
>   `[ Tombol CTA: Pilih Paket 6 Bulan ]`
>
> * **Opsi 3: Paket 1 Tahun (Paling Hemat & Pilihan Utama)**
>   Harga Normal: ~~Rp299.000~~ -> **Rp249.000 / tahun**
>   Cuma Rp20 ribuan/bln (kurang dari Rp700/hari). Paling hemat dibanding bayar bulanan Rp35rb + langsung dapat 3 panduan urus penghuni.
>   `[ Tombol CTA: Ambil Paket 1 Tahun (Rp249.000) ]`
>
> **Ringkasan yang langsung Anda terima:**
> * Akses penuh BantuKos semua kamar tanpa batas pintu
> * Pengingat jatuh tempo, tagih 1-klik WA pribadi, kuitansi rapi, & kas terpisah
> * Gratis 3 panduan urus kos senilai Rp175.000 (Paket 6 Bulan & 1 Tahun)
> * Pendampingan awal lewat WhatsApp sampai siap pakai
>
> **Garansi 7 Hari Coba Tanpa Risiko:** Pakai langsung untuk kelola kos Anda. Kalau dalam 7 hari dirasa belum membantu, kabari lewat WA dan uang kami kembalikan utuh 100%.

---

## BAGIAN 9: Scarcity & Urgency

> ## Promo Tahunan Rp249.000 hanya untuk 20 pemilik kos pertama
>
> Dibatasi 20 pendaftar pertama atau hingga waktu habis agar tim kami fokus mendampingi lewat WA. Setelah kuota penuh, tarif kembali normal **Rp299.000/tahun**.
>
> `[Widget Hitung Mundur Aktif & Sisa Kuota Riil]`
>
> `[ Tombol CTA Penutup: Ambil Promo Sekarang ]`
> *Bayar aman via QRIS (m-banking, GoPay, OVO, DANA). Akses langsung aktif dan bonus siap diunduh.*
>
> `[ Tautan Sekunder: Tanya Dulu ke WhatsApp CS Kami ]`

---

## BAGIAN TAMBAHAN: Tanya Jawab Singkat (FAQ)

> ## Masih ragu? Cek jawaban singkatnya:
>
> **1. Saya kurang paham HP, apakah sulit pakainya?**
> Tampilannya simpel seperti catatan biasa. Setelah bayar Anda langsung diarahkan masuk, lalu selanjutnya tinggal login pakai Nomor WA dan 6 angka PIN pilihan Anda (mirip PIN ATM). Tim kami juga siap pandu lewat WA.
>
> **2. Kos saya pakai token listrik sendiri, tetap terpakai?**
> Tetap terpakai. Kolom hitung meteran bisa Anda matikan, jadi layar cuma menampilkan jadwal bayar, tagih WA, kuitansi, dan kas kos.
>
> **3. Kirim tagihan WA pakai nomor siapa?**
> Pakai nomor WA pribadi Anda sendiri. Penghuni langsung kenal itu pesan resmi dari Anda.
>
> **4. Kalau ganti HP atau HP rusak, catatannya hilang?**
> Aman. Masuk lagi di HP baru pakai Nomor WA dan PIN 6 angka Anda (atau tautan masuk di email), semua catatan langsung muncul lagi.
>
> **5. Lewat masa paket nanti saldo kepotong otomatis?**
> Tidak ada potong saldo otomatis sama sekali. Kami kirim pengingat sebelum habis, keputusan lanjut sepenuhnya di tangan Anda.
>
> **6. Garansi 7 hari uang kembali benar-benar gampang?**
> Benar. Coba 7 hari penuh; kalau dirasa tidak cocok, chat kami lewat WA dan dana kami kembalikan utuh 100%.
>
> `[ Tautan Ringan: Lihat Pilihan Paket di Atas ]` | `[ Tautan WA: Tanya Lewat WhatsApp ]`

---

## LAMPIRAN: Kandidat Utama Split-Test Headline
* **Varian A (`?v=a`, Harapan + Keunggulan):** *"Tagihan Kos Beres Tepat Waktu, Untung Bersih Kelihatan di HP."*
* **Varian B (`?v=b`, Masalah + Keunggulan):** *"Capek Nagih Satu-Satu dan Uang Kos Habis Tak Terasa? Bereskan di HP."*
