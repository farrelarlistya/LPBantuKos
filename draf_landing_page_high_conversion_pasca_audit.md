# Draf Landing Page Pasca-Audit: `[Nama Aplikasi]` (Versi Final Keputusan Produk)

Dokumen ini adalah versi pembaruan dari draf pasca-audit untuk menyelaraskan seluruh isi copywriting dengan keputusan arsitektur final: **tanpa skema Pre-Order** (LP baru dibuka ke publik setelah MVP 3 fitur inti siap dipakai langsung), **3 pilihan periode harga** (Bulanan Rp35.000, 6 Bulan Rp165.000, Tahunan Promo Rp249.000 dari normal Rp299.000), **kuota riil 20 pemilik kos pertama**, hosting di **Vercel**, pembayaran QRIS via **Mayar**, serta tetap bersih dari pola penulisan AI (`Wikipedia:Signs of AI writing`) dan jargon teknis.

---

## Catatan Arsitektur, Funneling, dan Kesiapan Validasi (Internal)

* **Profil Produk & Audiens:** Aplikasi manajemen kos dan kontrakan ringan berbasis web yang dibuka langsung dari HP, ditujukan bagi pemilik kos perorangan di Indonesia lintas tingkat literasi digital.
* **Gerbang Rilis (Tanpa Pre-Order):** Kode LP dibangun terlebih dahulu di Vercel (memakai *placeholder*/grafik vektor untuk cuplikan antarmuka dan video demo hasil *generate* sementara). LP **belum dibuka menerima pembayaran** sampai MVP 3 fitur inti selesai dan tangkapan layar asli terpasang, sehingga setiap pembeli yang membayar QRIS langsung bisa memakai aplikasinya saat itu juga.
* **Kejujuran & Kebersihan Istilah:** Nol testimoni palsu (*Absolute Honesty Mandate*) dan nol jargon teknis di teks publik (hindari kata *PWA, browser, database, instal, Play Store, Android, iPhone, memori HP, PDF*).
* **Funneling & Sistem Pengiriman (Bab 4.1 & 4.3):** Hosting di **Vercel** terhubung ke gerbang pembayaran **Mayar** (QRIS instan untuk merchant perorangan). Setelah pembayaran terkonfirmasi, *webhook* Mayar langsung mengaktifkan akun berdasarkan Nomor WhatsApp & Email, mengarahkan ke aplikasi via sesi masuk otomatis (*Thank You Page* + *Magic Link* email), dan membuka akses unduhan 3 panduan bonus. Masuk harian selanjutnya cukup memakai **Nomor WhatsApp + PIN 6 angka**.
* **Arsitektur Fitur Modular 4 Cabang (Bab 4.2):** Mendukung Token PLN Mandiri, All-In/Flat + cas elektronik, Sub-Meter kWh/m3, dan Pascabayar Induk (*Split Bill* bagi rata tagihan).
* **Protokol Validasi 30 Hari (Bab 5.1):** Uji tahap 1 ke **10 pemilik kos awal secara organik** (target minimal 20% atau 2 orang membayar nyata), lalu lanjut uji **Meta Ads selama minimal 7 hari** (target *Hook Rate* >= 30%, CPC < Rp1.500) memakai 2 kandidat *split-test* headline.
* **Urutan Penulisan:** Bagian 2 sampai 9 (plus FAQ) disusun terlebih dahulu, lalu Bagian 1 (Headline & Subheadline) diselaraskan paling akhir.

---

## BAGIAN 1: Headline & Subheadline
*(Diselaraskan terakhir setelah Bagian 2–9 final. Memakai Kandidat Uji A dari 10 variasi split-test dengan pola `[Harapan] + [Keunggulan Produk]`.)*

### Headline
> # Tagihan Kos Terkirim Tepat Waktu dan Untung Bersih Terlihat Jelas, Cukup dari HP Anda.

### Subheadline
> Kelola jadwal bayar tiap kamar, kirim kuitansi resmi lewat WhatsApp pribadi, dan pisahkan uang sewa dari belanja harian tanpa biaya tambahan per kamar.

*(Catatan: Tersedia 10 variasi headline lengkap dan 2 kandidat uji A/B pada bagian Lampiran B dokumen ini.)*

---

## BAGIAN 2: Video Opening (Hero Visual) & Titik CTA 1

### Panduan Produksi Aset Video *(Internal)*
* **Format & Durasi:** Video demo 20–25 detik, *auto-play* tanpa suara, teks layar berukuran besar agar mudah terbaca di layar HP.
* **Status Tahap Pembangunan LP:** Selama MVP aplikasi masih dibangun, gunakan **video demo hasil generate sementara** berformat MP4 untuk memvisualisasikan alur kerja. Setelah MVP selesai sebelum uji 10 pemilik kos, perbarui dengan cuplikan layar aplikasi yang sebenarnya.
* **Aturan Penguncian Trafik (Wajib Bab 3.2):** Putar video menggunakan elemen `<video>` terisolasi di Vercel (*muted autoplay loop playsinline*). Dilarang memakai pemutar video pihak ketiga seperti YouTube yang memungkinkan klik keluar. Jika pemutar mandiri bermasalah pada perangkat tertentu, tampilkan cadangan foto *high-res*.
* **Alur Visual Sinkron dengan Headline (Menonjolkan *Human Element*):**
  1. **Detik 0–4:** Pemilik kos (usia 35–55 tahun) terlihat menghela napas memegangi buku catatan penuh coretan sambil menggulir chat WhatsApp yang menumpuk.
  2. **Detik 4–10:** Pemilik kos membuka HP-nya, tampak daftar kamar dengan warna status jatuh tempo yang tegas (Jatuh Tempo Hari Ini, H-3, dan Lunas).
  3. **Detik 10–17:** Pemilik kos menekan tombol **Kirim Tagihan WA**. Layar langsung berpindah ke WhatsApp pribadi yang sudah terisi pesan penagihan sopan beserta lampiran kuitansi.
  4. **Detik 17–25:** Layar HP menunjukkan ringkasan uang sewa masuk dan sisa untung bersih bulan ini, lalu adegan menutup dengan pemilik kos tersenyum lega di teras kos.

### Micro-Copy & Micro-Trust Bar *(Teks di Bawah Media Pembuka)*
> Tidak perlu lagi menyalin tagihan secara manual atau menebak-nebak sisa uang sewa di akhir bulan. Buka dari HP, cek status kamar, lalu kirim tagihan beserta kuitansinya lewat WhatsApp dalam satu klik.
>
> Bisa diatur mengikuti sistem kos Anda: **Token Listrik Mandiri** | **Listrik Gabung Sewa (All-In)** | **Catat Meteran Listrik & Air** | **Bagi Rata Tagihan Induk (Split Bill)**

### Titik CTA 1 *(Hero Section: Menangkap Hot Leads)*
> **[ Mulai Pakai Sekarang ]**
> *Pilihan paket mulai Rp35.000/bulan atau Paket Tahunan Promo Rp249.000/tahun via QRIS (normal Rp299.000/tahun). Langsung aktif beserta garansi 7 hari.*

---

## BAGIAN 3: Problems (5 Masalah Universal Pemilik Kos)

*(Catatan kurasi internal: Ke-5 pertanyaan di bawah merupakan hasil seleksi ketat dari 10 daftar masalah mentah pada Lampiran A, disusun agar pemilik kos token mandiri, all-in, meteran, maupun bagi rata tagihan serentak menjawab "Ya".)*

> ## Punya usaha kos seharusnya memberi ketenangan di tengah kesibukan, namun banyak pemilik kos masih menghadapi lima hal ini setiap bulan:
>
> 1. Pernah kecolongan telat menagih karena tanggal masuk tiap penghuni kos berbeda?
> 2. Sering merasa sungkan sekaligus lelah saat harus mengetik pesan tagihan satu per satu ke WhatsApp penghuni?
> 3. Kesusahan mencari bukti transfer yang sudah tenggelam di obrolan WhatsApp, atau bingung saat kuitansi kertas terselip?
> 4. Kamar hampir selalu penuh, tetapi uang sewanya terasa cepat habis karena tercampur uang belanja rumah tangga harian?
> 5. Sering terlewat mencatat pengeluaran kecil seperti ganti keran, sedot saluran, iuran sampah, atau tambahan listrik barang elektronik penghuni?
>
> Jika sebagian besar pertanyaan di atas persis seperti yang Anda alami belakangan ini, penyebab utamanya ada pada cara pencatatan kos yang masih serba manual dan terpisah-pisah.

---

## BAGIAN 4: Solutions (Pengenalan Produk)

> ## Atur seluruh urusan tagihan dan kas kos langsung dari genggaman tangan Anda.
>
> Kenalkan **[Nama Aplikasi]**, alat bantu catat sewa dan keuangan kos yang disusun khusus untuk pemilik kos maupun kontrakan perorangan di Indonesia. Anda tinggal membukanya dari HP tanpa komputer dan tanpa perlu paham akuntansi yang rumit.
>
> `[Slot Foto Produk High-Res: Saat tahap rancangan pakai placeholder / grafik vektor layar aplikasi di HP; ganti dengan foto nyata pemilik kos memegang HP berlayar MVP sebelum dibuka ke pengguna]`
>
> Ada dua keunggulan utama yang membedakan **[Nama Aplikasi]** dari buku tulis atau aplikasi catatan biasa:
>
> 1. **Menyesuaikan aturan kos Anda, apa pun sistem listrik dan airnya.** Jika kos Anda memakai token listrik mandiri, kolom meteran bisa disembunyikan agar tampilan tetap bersih. Sebaliknya, jika kos Anda memakai sistem gabung sewa, catat meteran per kamar, atau bagi rata tagihan PLN dan PDAM induk, Anda tinggal mengaktifkan bagian yang dibutuhkan.
> 2. **Menagih langsung lewat WhatsApp pribadi Anda.** Pesan tagihan dan kuitansi tetap terkirim memakai nomor Anda sendiri sehingga penghuni langsung mengenali pengirimnya dan lebih cepat merespons.

---

## BAGIAN 5: Benefit (7 Manfaat Utama + Layanan Purna Jual) & Titik CTA 2

*(Melampaui standar 4–5 poin aplikasi catatan biasa atau buku manual, sekaligus memasukkan manfaat layanan purna jual WhatsApp secara eksplisit.)*

> ## Perubahan nyata yang langsung terasa saat kos Anda dikelola dengan [Nama Aplikasi]:
>
> #### 1. Jadwal bayar tiap kamar langsung terbaca dalam satu layar
> Jatuh tempo puluhan penghuni tidak lagi bergantung pada ingatan Anda. Begitu dibuka di HP, kamar yang harus ditagih hari ini, tiga hari lagi, atau yang sudah lunas langsung dibedakan lewat warna status yang jelas.
>
> #### 2. Menagih sewa terasa lebih ringan tanpa rasa canggung
> Dengan sekali klik, kalimat tagihan yang santun dan rincian nominalnya sudah siap di layar pesan WhatsApp Anda, sehingga tidak perlu mengetik ulang satu per satu tiap tanggal gajian.
>
> #### 3. Kuitansi resmi tersimpan rapi dan bisa dicek kapan saja
> Setiap pembayaran yang Anda catat langsung terbit sebagai kuitansi resmi berlogo nama kos Anda. Saat penghuni menanyakan riwayat pembayaran beberapa bulan lalu, buktinya langsung ketemu dalam hitungan detik.
>
> #### 4. Uang kos terpisah tegas dari pengeluaran pribadi
> Pemasukan sewa dan biaya perawatan bangunan seperti beli lampu, servis pompa air, atau iuran lingkungan dicatat di jalur tersendiri. Di akhir bulan, Anda tahu angka pasti sisa untung bersih kos Anda.
>
> #### 5. Tidak dipaksa memakai fitur yang tidak Anda butuhkan
> Pemilik kos dengan token listrik isi sendiri tidak akan terganggu oleh kolom hitung meteran, sementara pengelola kos dengan meteran kamar atau sistem bagi tagihan induk tetap mendapat hitungannya tanpa kalkulator manual.
>
> #### 6. Biaya tetap sesuai paket pilihan, tanpa hitungan per jumlah kamar
> Banyak layanan lain menaikkan tarif seiring bertambahnya pintu kos. Di sini, baik Anda mengelola 4 kamar maupun 35 kamar kontrakan, biayanya tidak ikut membengkak selama masa langganan berjalan.
>
> #### 7. Ada tim pendamping lewat WhatsApp kalau Anda bingung di awal
> Anda tidak dilepas sendirian setelah mendaftar. Bila Anda kesulitan memasukkan daftar kamar pertama kali atau bingung menyusun biaya tambahan penghuni, tim kami siap memandu langsung lewat chat WhatsApp sampai semuanya berjalan lancar.

### Titik CTA 2 *(Bagian Tengah: Setelah Rincian Manfaat)*
> **[ Amankan Akses Sekarang ]**
> *Tersedia paket bulanan, 6 bulan, hingga paket tahunan hemat untuk seluruh kamar kos Anda. Langsung aktif setelah bayar QRIS.*

---

## BAGIAN 6: Social Proof (Bukti Nyata Produk)

### Panduan Aset Visual *(Internal)*
* **Tahap Placeholder vs Rilis:** Selama MVP belum jadi, isi slot gambar 1–3 dengan **placeholder / grafik vektor ilustrasi kuitansi, pesan WA, dan ringkasan kas**. Sebelum LP dibuka ke 10 pemilik kos pertama, ganti seluruh placeholder dengan tangkapan layar asli dari MVP yang sudah berjalan.
* **Kepatuhan Kejujuran Mutlak:** Dilarang keras memakai testimoni karangan atau mengklaim jumlah pengguna yang belum terjadi.
* **Batas Kecepatan Halaman (*Performance Speed Cap*):** Total media visual pada bagian ini dibatasi **maksimal 7 gambar** (disarankan 3–4 gambar utama + slot tanggapan asli pembeli awal) dalam format ringan agar cepat terbuka lewat sinyal seluler.

### Teks Halaman Publik
> ## Lihat dulu gambaran tampilannya sebelum Anda memutuskan.
>
> Karena **[Nama Aplikasi]** baru kami buka untuk pemilik kos secara umum, kami tidak memasang testimoni karangan. Sebagai gantinya, silakan periksa langsung hasil kerja aplikasi yang akan keluar dari HP Anda:
>
> 1. Contoh kuitansi resmi bernomor urut dengan nama kos Anda yang rapi saat dibuka penghuni.
> 2. Contoh pesan tagihan sopan yang langsung siap kirim di jendela WhatsApp pribadi Anda.
> 3. Cuplikan laporan kas bulanan yang langsung memperlihatkan total uang masuk, biaya perawatan, dan sisa bersihnya.
> 4. `[Slot Opsional: Tangkapan layar ulasan WhatsApp asli dari pemilik kos pengguna awal (hanya dipasang setelah ada chat asli dari uji 10 pengguna pertama)]`
>
> `[Area Penempatan 3–4 Grafik/Tangkapan Layar Bukti Produk (Maksimal 7 Gambar)]`

---

## BAGIAN 7: Bonus (3 Paket Panduan Relevan Bernilai Terukur)

*(Memenuhi syarat minimum 3 bonus relevan non-redundan dengan nominal Rupiah eksplisit per item, langsung bisa diunduh seketika setelah pembayaran lunas bagi pengambil Paket Tahunan atau 6 Bulan.)*

> ## Ambil Paket Tahunan (atau 6 Bulan) hari ini dan langsung unduh 3 panduan siap pakai senilai total Rp175.000 (Gratis)
>
> Pencatatan kas dan tagihan ditangani oleh aplikasi. Untuk urusan lapangan dengan penghuni saat masuk, bertahan, maupun keluar kamar, Anda juga langsung mendapatkan tiga perlengkapan ini saat pembayaran selesai:
>
> 1. **Checklist Serah Terima Kamar Anti Debat Deposit (Senilai Rp65.000)**
>    Lembar periksa kondisi kamar saat penghuni pertama kali masuk, mencakup kelengkapan kunci, kondisi kasur, lemari, dinding, keran air, hingga pendingin ruangan. Jika saat pindah ada kerusakan di luar pemakaian wajar, Anda punya pegangan tertulis yang disepakati bersama sebelum mengembalikan uang jaminan.
> 2. **Draf Tata Tertib dan Perjanjian Sewa Kos 1 Halaman (Senilai Rp60.000)**
>    Aturan tinggal yang jelas dan tegas tanpa membuat calon penghuni takut duluan, mencakup aturan tamu menginap, batas waktu pemberitahuan pindah, ketentuan keterlambatan bayar, hingga pengembalian deposit. Anda tinggal mengganti nama kos lalu mencetaknya.
> 3. **Panduan Hitung Cas Elektronik dan Penyesuaian Tarif Sewa (Senilai Rp50.000)**
>    Referensi praktis menentukan biaya tambahan bulanan yang adil jika penghuni membawa barang elektronik tambahan (seperti kulkas kecil, penanak nasi, atau dispenser), lengkap dengan contoh kalimat sopan saat Anda perlu menaikkan harga sewa tahunan.

---

## BAGIAN 8: Penawaran Harga, Garansi & Call to Action (CTA)

### 1. Framing Value, Perbandingan 3 Periode, & Harga Coret *(Psychological Pricing)*
> ## Pilih paket yang paling sesuai dengan kenyamanan Anda
>
> Bandingkan dengan kerugian jika satu kamar saja terlewat ditagih atau satu kali uang perbaikan kos tercampur uang belanja tanpa tercatat. Semua pilihan paket di bawah berlaku untuk **seluruh kamar kos Anda**, tanpa tambahan biaya per pintu.
>
> **Pilihan 1: Paket Bulanan**
> ### Rp35.000 / bulan
> *Cocok untuk mencoba secara bulanan tanpa komitmen panjang (setara Rp420.000 bila dibayar rutin selama 12 bulan).*
>
> **Pilihan 2: Paket 6 Bulan**
> ### Rp165.000 / 6 bulan
> *Setara Rp27.500 per bulan. Lebih hemat Rp45.000 dibanding paket bulanan dan sudah termasuk gratis 3 panduan bonus.*
>
> **Pilihan 3: Paket 1 Tahun (Paling Hemat & Pilihan Utama)**
> Harga Normal: ~~Rp299.000 / tahun~~
> ### Harga Promo Gelombang Awal: Rp249.000 / tahun
> *(Hanya sekitar Rp20.750 per bulan atau kurang dari Rp700 per hari. Anda hemat Rp171.000 dibanding bayar bulanan setahun penuh, dan langsung mendapatkan seluruh 3 bonus gratis.)*

### 2. Rekapitulasi Total yang Anda Terima (Khususnya pada Paket Tahunan Promo)
> * Akses penuh **[Nama Aplikasi]** selama 12 bulan untuk seluruh kamar kos dan kontrakan Anda, tanpa biaya tambahan per kamar.
> * Fitur lengkap pengingat jatuh tempo, kirim tagihan satu klik ke WhatsApp pribadi, kuitansi resmi siap kirim, dan catatan kas kos terpisah.
> * **Bonus 1:** Checklist Serah Terima Kamar Anti Debat Deposit *(senilai Rp65.000)*.
> * **Bonus 2:** Draf Tata Tertib dan Perjanjian Sewa Kos 1 Halaman *(senilai Rp60.000)*.
> * **Bonus 3:** Panduan Hitung Cas Elektronik dan Penyesuaian Tarif Sewa *(senilai Rp50.000)*.
> * Pendampingan pengaturan awal langsung lewat WhatsApp.
> * **Garansi 7 Hari Coba Tanpa Risiko:** Masukkan data kamar Anda dan pakai langsung untuk menagih. Bila dalam 7 hari Anda merasa aplikasi ini belum membantu urusan kos Anda, cukup kabari kami lewat WhatsApp dan uang Anda kami kembalikan utuh 100%.

---

## BAGIAN 9: Scarcity & Urgency + Titik CTA 3

*(Catatan integritas mutlak: Pembatasan kuota dan waktu di bawah wajib ditegakkan secara riil pada sisi server/database dan checkout Mayar. Bila kuota 20 pemilik kos pertama terpenuhi atau waktu gelombang berakhir, tarif Paket Tahunan wajib kembali ke harga normal Rp299.000/tahun.)*

> ## Kuota Promo Paket Tahunan Rp249.000 Dibatasi untuk 20 Pemilik Kos Pertama
>
> Harga pembukaan Paket Tahunan **Rp249.000/tahun** di atas kami batasi hanya untuk **20 pemilik kos pendaftar pertama** pada gelombang peluncuran ini, atau hingga hitungan mundur di bawah berakhir.
>
> Pembatasan ini kami lakukan agar tim kami bisa mendampingi setiap pemilik kos yang baru mendaftar lewat WhatsApp dengan fokus dan cepat. Begitu kuota 20 orang terpenuhi atau waktu habis, tarif Paket Tahunan kembali ke harga normal Rp299.000/tahun.
>
> `[Widget Hitung Mundur Aktif & Indikator Sisa Kuota Riil]`

### Titik CTA 3 *(Bagian Bawah: Setelah Pricing & Scarcity)*
> **[ Ambil Promo Sekarang ]**
> *Untuk mendaftar, klik tombol di atas agar langsung terhubung ke halaman pembayaran QRIS yang mendukung seluruh aplikasi m-banking, GoPay, OVO, dan DANA. Begitu pembayaran berhasil, akses aplikasi langsung aktif seketika dan file bonus siap langsung diunduh. Jika ingin bertanya lebih dulu sebelum membayar, hubungi WhatsApp Customer Service ramah kami lewat tautan di bawah tombol ini.*
>
> `[Tautan Sekunder: Tanya Dulu ke WhatsApp CS Kami]`

---

## BAGIAN TAMBAHAN: Tanya Jawab Penutup Keraguan (FAQ)

*(Diletakkan setelah seluruh alur 1–9 agar urutan utama tetap murni sekaligus menjawab keberatan terakhir sebelum pengguna pergi.)*

> ## Masih ada pertanyaan sebelum mencoba? Berikut jawaban singkatnya:
>
> **1. Saya kurang mahir urusan HP, apakah bakal sulit masuk dan memakainya?**
> Sangat mudah. Begitu pembayaran QRIS selesai, Anda langsung masuk ke aplikasi hanya dengan satu ketukan tombol tanpa perlu mengingat kata sandi yang rumit. Untuk pemakaian sehari-hari selanjutnya, Anda cukup masuk memakai Nomor WhatsApp dan 6 digit angka PIN pilihan Anda sendiri. Bila tetap bingung saat awal memasukkan data kamar, tim kami siap memandu pelan-pelan lewat WhatsApp.
>
> **2. Kos saya memakai token listrik isi sendiri tanpa catat meteran, apakah tetap terpakai?**
> Tetap sangat terpakai. Bagian catat meteran sifatnya pilihan dan bisa Anda matikan agar tidak tampil di layar. Anda tetap bisa memakai pengingat tanggal jatuh tempo, kirim tagihan satu klik ke WhatsApp, kuitansi resmi siap kirim, serta pemisahan kas kos.
>
> **3. Saat mengirim tagihan ke WhatsApp penghuni, apakah memakai nomor orang lain atau nomor robot?**
> Tetap keluar dari nomor WhatsApp pribadi Anda sendiri. Penghuni langsung melihat pesan itu dikirim oleh Anda sebagai pemilik kos, hanya saja Anda terbebas dari capeknya mengetik kalimat dan nominal berulang kali.
>
> **4. Bagaimana kalau suatu hari HP saya rusak atau ganti HP baru?**
> Catatan kamar, riwayat bayar, dan ringkasan kas Anda tetap aman tersimpan di akun Anda. Saat berganti HP, Anda cukup masuk kembali memakai Nomor WhatsApp dan PIN 6 angka Anda (atau lewat tautan masuk di email) dan seluruh catatan langsung muncul lagi.
>
> **5. Apakah setelah masa paket habis saldo saya bakal terpotong otomatis?**
> Tidak ada pemotongan otomatis sama sekali, baik pada paket bulanan, 6 bulan, maupun tahunan. Menjelang masa aktif habis, kami akan mengirim pesan pengingat. Anda bebas memutuskan untuk memperpanjang atau berhenti.
>
> **6. Apakah garansi 7 hari uang kembali itu benar-benar mudah diklaim?**
> Betul. Anda punya waktu tujuh hari penuh untuk mencoba langsung di kos Anda setelah pembayaran. Apabila dirasa kurang pas atau belum sesuai kebutuhan, hubungi kami lewat WhatsApp sebelum hari ketujuh berakhir dan dana Anda kami kembalikan 100%.
>
> **[ Mulai Pakai Sekarang ]**
> *Pembayaran aman lewat QRIS, langsung aktif, garansi 7 hari uang kembali.*

---

## LAMPIRAN PROTOKOL AUDIT & PENGUJIAN (INTERNAL)

### A. Lembar Kurasi Masalah: 10 Masalah Mentah ke 5 Masalah Terpilih (Bab 3.3)
1. **Terpilih (#1):** Lupa menagih sewa karena tanggal jatuh tempo tiap kamar berbeda-beda.
2. **Terpilih (#2):** Sungkan dan pegal mengetik pesan tagihan satu per satu lewat WhatsApp.
3. **Terpilih (#3):** Bukti transfer penghuni tenggelam di tumpukan chat dan kuitansi kertas sering hilang.
4. **Terpilih (#4):** Kamar penuh tetapi uang sewa terasa habis karena tercampur uang belanja harian pribadi.
5. **Terpilih (#5):** Sering lupa mencatat biaya servis kecil atau tambahan barang elektronik penghuni.
6. *Dieliminasi (Terlalu spesifik/bias):* Susah menghitung selisih meteran listrik kWh dan air tiap akhir bulan. *(Berisiko ditolak pemilik kos Token Mandiri).*
7. *Dieliminasi:* Bingung menghitung bagi rata tagihan listrik PLN/PDAM induk. *(Berisiko ditolak pemilik kos Token Mandiri/All-In).*
8. *Dieliminasi:* Repot mengecek kamar mana yang kosong atau siap huni saat ada yang survei mendadak. *(Terwakili lewat status kamar di Bagian 2 & 5).*
9. *Dieliminasi:* Penghuni kos sering debat soal kondisi barang kamar saat minta uang deposit kembali. *(Diangkat di Bagian 7 Bonus 1).*
10. *Dieliminasi:* Tidak tahu harga yang pas kalau mau menaikkan uang sewa atau menambah cas kulkas. *(Diangkat di Bagian 7 Bonus 3).*

### B. 10 Variasi Headline untuk Split-Testing (Bab 3.1)

#### 5 Variasi Pola 1 (`[Harapan] + [Keunggulan Produk]`)
1. **Tagihan Kos Terkirim Tepat Waktu dan Untung Bersih Terlihat Jelas, Cukup dari HP Anda.** *(Dipilih sebagai Kandidat Uji A / Headline Utama)*
2. **Uang Sewa Terpisah Rapi dari Belanja Harian dan Kuitansi Beres Sekali Klik di HP, Tanpa Biaya per Kamar.**
3. **Pantau Jatuh Tempo Semua Kamar dan Kirim Tagihan Sopan ke WhatsApp Penghuni dalam Hitungan Detik.**
4. **Urusan Tagihan dan Kas Bulanan Kos Tertata dari HP Anda, Cocok untuk Kos Token Mandiri maupun Meteran.**
5. **Kelola Seluruh Kamar Kos dengan Tenang Tiap Bulan, Mulai dari Rp35 Ribu atau Paket Tahunan Tanpa Potong Saldo Otomatis.**

#### 5 Variasi Pola 2 (`[Masalah] + [Keunggulan Produk]`)
6. **Capek Mengetik Tagihan Satu per Satu dan Uang Kos Tercampur Belanja? Bereskan dari HP Sekali Klik.** *(Dipilih sebagai Kandidat Uji B untuk Split-Test)*
7. **Sering Lupa Jadwal Tagih Sewa karena Tanggal Masuk Penghuni Beda? Pantau Semuanya di Satu Layar HP.**
8. **Bukti Transfer Tenggelam di Chat WhatsApp dan Kuitansi Hilang? Simpan Riwayat Bayar Kos Aman Tanpa Ribet.**
9. **Kamar Selalu Penuh Tapi Untung Bersihnya Tidak Pernah Kelihatan? Pisahkan Kas Kos dan Kirim Kuitansi Otomatis dari HP.**
10. **Malas Pakai Aplikasi Kos yang Rumit dan Mahal Hitungan per Kamar? Coba Catatan Praktis yang Bisa Dibuka Langsung di HP.**

#### Rencana Split-Testing Iklan & LP
* **Varian A (Angle Harapan):** *"Tagihan Kos Terkirim Tepat Waktu dan Untung Bersih Terlihat Jelas, Cukup dari HP Anda."*
* **Varian B (Angle Masalah):** *"Capek Mengetik Tagihan Satu per Satu dan Uang Kos Tercampur Belanja? Bereskan dari HP Sekali Klik."*
* Jalankan keduanya serentak selama minimal **7 hari** saat fase Meta Ads dengan evaluasi *Hook Rate* (>=30%), CPC (<Rp1.500), dan rasio konversi pembayaran QRIS sebelum memutuskan pemenang mutlak.
