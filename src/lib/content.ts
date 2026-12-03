export type VariantId = "a" | "b";
export type PlanId = "monthly" | "semiannual" | "annual";
export type CtaPosition = "cta_1_hero" | "cta_2_benefit" | "cta_3_scarcity" | "cta_4_faq";

export interface PricingPlan {
  id: PlanId;
  name: string;
  durationLabel: string;
  price: number;
  normalPrice?: number;
  monthlyEquivalent: string;
  summary: string;
  includesBonus: boolean;
  isFeatured: boolean;
}

export const BRAND_NAME = "BantuKos";

export const HEADLINE_VARIANTS: Record<
  VariantId,
  { id: VariantId; label: string; headline: string; subheadline: string }
> = {
  a: {
    id: "a",
    label: "Varian A (Harapan + Keunggulan)",
    headline:
      "Tagihan Kos Terkirim Tepat Waktu dan Untung Bersih Terlihat Jelas, Cukup dari HP Anda.",
    subheadline:
      "Kelola jadwal bayar tiap kamar, kirim kuitansi resmi lewat WhatsApp pribadi, dan pisahkan uang sewa dari belanja harian tanpa biaya tambahan per kamar.",
  },
  b: {
    id: "b",
    label: "Varian B (Masalah + Keunggulan)",
    headline:
      "Capek Mengetik Tagihan Satu per Satu dan Uang Kos Tercampur Belanja? Bereskan dari HP Sekali Klik.",
    subheadline:
      "Kelola jadwal bayar tiap kamar, kirim kuitansi resmi lewat WhatsApp pribadi, dan pisahkan uang sewa dari belanja harian tanpa biaya tambahan per kamar.",
  },
};

export const HERO_MICRO_COPY =
  "Tidak perlu lagi menyalin tagihan secara manual atau menebak-nebak sisa uang sewa di akhir bulan. Buka dari HP, cek status kamar, lalu kirim tagihan beserta kuitansinya lewat WhatsApp dalam satu klik.";

export const UTILITY_MODELS = [
  "Token Listrik Mandiri",
  "Listrik Gabung Sewa (All-In)",
  "Catat Meteran Listrik & Air",
  "Bagi Rata Tagihan Induk (Split Bill)",
] as const;

export const PROBLEMS_SECTION = {
  heading:
    "Punya usaha kos seharusnya memberi ketenangan di tengah kesibukan, namun banyak pemilik kos masih menghadapi lima hal ini setiap bulan:",
  items: [
    "Pernah kecolongan telat menagih karena tanggal masuk tiap penghuni kos berbeda?",
    "Sering merasa sungkan sekaligus lelah saat harus mengetik pesan tagihan satu per satu ke WhatsApp penghuni?",
    "Kesusahan mencari bukti transfer yang sudah tenggelam di obrolan WhatsApp, atau bingung saat kuitansi kertas terselip?",
    "Kamar hampir selalu penuh, tetapi uang sewanya terasa cepat habis karena tercampur uang belanja rumah tangga harian?",
    "Sering terlewat mencatat pengeluaran kecil seperti ganti keran, sedot saluran, iuran sampah, atau tambahan listrik barang elektronik penghuni?",
  ],
  closing:
    "Jika sebagian besar pertanyaan di atas persis seperti yang Anda alami belakangan ini, penyebab utamanya ada pada cara pencatatan kos yang masih serba manual dan terpisah-pisah.",
};

export const SOLUTIONS_SECTION = {
  heading: "Atur seluruh urusan tagihan dan kas kos langsung dari genggaman tangan Anda.",
  description:
    "Kenalkan BantuKos, alat bantu catat sewa dan keuangan kos yang disusun khusus untuk pemilik kos maupun kontrakan perorangan di Indonesia. Anda tinggal membukanya dari HP tanpa komputer dan tanpa perlu paham akuntansi yang rumit.",
  differentiatorsTitle: "Ada dua keunggulan utama yang membedakan BantuKos dari buku tulis atau aplikasi catatan biasa:",
  differentiators: [
    {
      title: "Menyesuaikan aturan kos Anda, apa pun sistem listrik dan airnya.",
      detail:
        "Jika kos Anda memakai token listrik mandiri, kolom meteran bisa disembunyikan agar tampilan tetap bersih. Sebaliknya, jika kos Anda memakai sistem gabung sewa, catat meteran per kamar, atau bagi rata tagihan PLN dan PDAM induk, Anda tinggal mengaktifkan bagian yang dibutuhkan.",
    },
    {
      title: "Menagih langsung lewat WhatsApp pribadi Anda.",
      detail:
        "Pesan tagihan dan kuitansi tetap terkirim memakai nomor Anda sendiri sehingga penghuni langsung mengenali pengirimnya dan lebih cepat merespons.",
    },
  ],
};

export const BENEFITS_SECTION = {
  heading: "Perubahan nyata yang langsung terasa saat kos Anda dikelola dengan BantuKos:",
  items: [
    {
      number: 1,
      title: "Jadwal bayar tiap kamar langsung terbaca dalam satu layar",
      detail:
        "Jatuh tempo puluhan penghuni tidak lagi bergantung pada ingatan Anda. Begitu dibuka di HP, kamar yang harus ditagih hari ini, tiga hari lagi, atau yang sudah lunas langsung dibedakan lewat warna status yang jelas.",
    },
    {
      number: 2,
      title: "Menagih sewa terasa lebih ringan tanpa rasa canggung",
      detail:
        "Dengan sekali klik, kalimat tagihan yang santun dan rincian nominalnya sudah siap di layar pesan WhatsApp Anda, sehingga tidak perlu mengetik ulang satu per satu tiap tanggal gajian.",
    },
    {
      number: 3,
      title: "Kuitansi resmi tersimpan rapi dan bisa dicek kapan saja",
      detail:
        "Setiap pembayaran yang Anda catat langsung terbit sebagai kuitansi resmi berlogo nama kos Anda. Saat penghuni menanyakan riwayat pembayaran beberapa bulan lalu, buktinya langsung ketemu dalam hitungan detik.",
    },
    {
      number: 4,
      title: "Uang kos terpisah tegas dari pengeluaran pribadi",
      detail:
        "Pemasukan sewa dan biaya perawatan bangunan seperti beli lampu, servis pompa air, atau iuran lingkungan dicatat di jalur tersendiri. Di akhir bulan, Anda tahu angka pasti sisa untung bersih kos Anda.",
    },
    {
      number: 5,
      title: "Tidak dipaksa memakai fitur yang tidak Anda butuhkan",
      detail:
        "Pemilik kos dengan token listrik isi sendiri tidak akan terganggu oleh kolom hitung meteran, sementara pengelola kos dengan meteran kamar atau sistem bagi tagihan induk tetap mendapat hitungannya tanpa kalkulator manual.",
    },
    {
      number: 6,
      title: "Biaya tetap sesuai paket pilihan, tanpa hitungan per jumlah kamar",
      detail:
        "Banyak layanan lain menaikkan tarif seiring bertambahnya pintu kos. Di sini, baik Anda mengelola 4 kamar maupun 35 kamar kontrakan, biayanya tidak ikut membengkak selama masa langganan berjalan.",
    },
    {
      number: 7,
      title: "Ada tim pendamping lewat WhatsApp kalau Anda bingung di awal",
      detail:
        "Anda tidak dilepas sendirian setelah mendaftar. Bila Anda kesulitan memasukkan daftar kamar pertama kali atau bingung menyusun biaya tambahan penghuni, tim kami siap memandu langsung lewat chat WhatsApp sampai semuanya berjalan lancar.",
    },
  ],
};

export const SOCIAL_PROOF_SECTION = {
  heading: "Lihat dulu gambaran tampilannya sebelum Anda memutuskan.",
  intro:
    "Karena BantuKos baru kami buka untuk pemilik kos secara umum, kami tidak memasang testimoni karangan. Sebagai gantinya, silakan periksa langsung gambaran hasil kerja aplikasi yang akan keluar dari HP Anda:",
  items: [
    {
      id: "kuitansi",
      title: "Kuitansi Resmi Bernomor Urut",
      caption:
        "Contoh kuitansi resmi bernomor urut dengan nama kos Anda yang rapi saat dibuka penghuni.",
    },
    {
      id: "whatsapp",
      title: "Pesan Tagihan WhatsApp Sopan",
      caption:
        "Contoh pesan tagihan sopan yang langsung siap kirim di jendela WhatsApp pribadi Anda.",
    },
    {
      id: "kas",
      title: "Ringkasan Kas Kos Bulanan",
      caption:
        "Cuplikan laporan kas bulanan yang langsung memperlihatkan total uang masuk, biaya perawatan, dan sisa bersihnya.",
    },
  ],
  betaNotice:
    "Ruang khusus tangkapan layar ulasan WhatsApp asli dari pemilik kos pengguna awal akan ditambahkan di sini setelah tahap uji pengguna pertama berjalan.",
};

export const BONUSES_SECTION = {
  heading:
    "Ambil Paket Tahunan (atau 6 Bulan) hari ini dan langsung unduh 3 panduan siap pakai senilai total Rp175.000 (Gratis)",
  intro:
    "Pencatatan kas dan tagihan ditangani oleh aplikasi. Untuk urusan lapangan dengan penghuni saat masuk, bertahan, maupun keluar kamar, Anda juga langsung mendapatkan tiga perlengkapan ini saat pembayaran selesai:",
  items: [
    {
      slug: "checklist-serah-terima-kamar",
      number: 1,
      title: "Checklist Serah Terima Kamar Anti Debat Deposit",
      valueLabel: "Senilai Rp65.000",
      description:
        "Lembar periksa kondisi kamar saat penghuni pertama kali masuk, mencakup kelengkapan kunci, kondisi kasur, lemari, dinding, keran air, hingga pendingin ruangan. Jika saat pindah ada kerusakan di luar pemakaian wajar, Anda punya pegangan tertulis yang disepakati bersama sebelum mengembalikan uang jaminan.",
    },
    {
      slug: "tata-tertib-perjanjian-kos",
      number: 2,
      title: "Draf Tata Tertib dan Perjanjian Sewa Kos 1 Halaman",
      valueLabel: "Senilai Rp60.000",
      description:
        "Aturan tinggal yang jelas dan tegas tanpa membuat calon penghuni takut duluan, mencakup aturan tamu menginap, batas waktu pemberitahuan pindah, ketentuan keterlambatan bayar, hingga pengembalian deposit. Anda tinggal mengganti nama kos lalu mencetaknya.",
    },
    {
      slug: "panduan-cas-elektronik-penyesuaian-sewa",
      number: 3,
      title: "Panduan Hitung Cas Elektronik dan Penyesuaian Tarif Sewa",
      valueLabel: "Senilai Rp50.000",
      description:
        "Referensi praktis menentukan biaya tambahan bulanan yang adil jika penghuni membawa barang elektronik tambahan (seperti kulkas kecil, penanak nasi, atau dispenser), lengkap dengan contoh kalimat sopan saat Anda perlu menaikkan harga sewa tahunan.",
    },
  ],
};

export function getPricingPlans(promoActive: boolean): PricingPlan[] {
  return [
    {
      id: "monthly",
      name: "Paket 1 Bulan",
      durationLabel: "1 bulan",
      price: 35000,
      monthlyEquivalent: "Rp35.000 per bulan",
      summary:
        "Cocok untuk mencoba secara bulanan tanpa komitmen panjang (setara Rp420.000 bila dibayar rutin selama 12 bulan).",
      includesBonus: false,
      isFeatured: false,
    },
    {
      id: "semiannual",
      name: "Paket 6 Bulan",
      durationLabel: "6 bulan",
      price: 165000,
      monthlyEquivalent: "Setara Rp27.500 per bulan",
      summary:
        "Lebih hemat Rp45.000 dibanding paket bulanan dan sudah termasuk gratis 3 panduan bonus senilai Rp175.000.",
      includesBonus: true,
      isFeatured: false,
    },
    {
      id: "annual",
      name: "Paket 1 Tahun",
      durationLabel: "12 bulan",
      price: promoActive ? 249000 : 299000,
      normalPrice: promoActive ? 299000 : undefined,
      monthlyEquivalent: promoActive
        ? "Sekitar Rp20.750 per bulan (kurang dari Rp700/hari)"
        : "Sekitar Rp24.900 per bulan",
      summary: promoActive
        ? "Anda hemat Rp171.000 dibanding bayar bulanan setahun penuh, dan langsung mendapatkan seluruh 3 bonus gratis."
        : "Hemat Rp121.000 dibanding bayar bulanan setahun penuh, dan langsung mendapatkan seluruh 3 bonus gratis.",
      includesBonus: true,
      isFeatured: true,
    },
  ];
}

export const GUARANTEE_COPY = {
  title: "Garansi 7 Hari Coba Tanpa Risiko",
  body: "Masukkan data kamar Anda dan pakai langsung untuk menagih. Bila dalam 7 hari Anda merasa BantuKos belum membantu urusan kos Anda, cukup kabari kami lewat WhatsApp dan uang Anda kami kembalikan utuh 100%.",
};

export const DELIVERABLES_RECAP = [
  "Akses penuh BantuKos sesuai masa paket pilihan untuk seluruh kamar kos dan kontrakan Anda, tanpa biaya tambahan per kamar.",
  "Fitur lengkap pengingat jatuh tempo, kirim tagihan satu klik ke WhatsApp pribadi, kuitansi resmi siap kirim, dan catatan kas kos terpisah.",
  "Bonus 1: Checklist Serah Terima Kamar Anti Debat Deposit (senilai Rp65.000) untuk Paket 6 Bulan & 1 Tahun.",
  "Bonus 2: Draf Tata Tertib dan Perjanjian Sewa Kos 1 Halaman (senilai Rp60.000) untuk Paket 6 Bulan & 1 Tahun.",
  "Bonus 3: Panduan Hitung Cas Elektronik dan Penyesuaian Tarif Sewa (senilai Rp50.000) untuk Paket 6 Bulan & 1 Tahun.",
  "Pendampingan pengaturan awal langsung lewat WhatsApp.",
];

export const FAQ_ITEMS = [
  {
    q: "1. Saya kurang mahir urusan HP, apakah bakal sulit masuk dan memakainya?",
    a: "Sangat mudah. Begitu pembayaran QRIS selesai, Anda langsung masuk ke aplikasi hanya dengan satu ketukan tombol tanpa perlu mengingat kata sandi yang rumit. Untuk pemakaian sehari-hari selanjutnya, Anda cukup masuk memakai Nomor WhatsApp dan 6 digit angka PIN pilihan Anda sendiri. Bila tetap bingung saat awal memasukkan data kamar, tim kami siap memandu pelan-pelan lewat WhatsApp.",
  },
  {
    q: "2. Kos saya memakai token listrik isi sendiri tanpa catat meteran, apakah tetap terpakai?",
    a: "Tetap sangat terpakai. Bagian catat meteran sifatnya pilihan dan bisa Anda matikan agar tidak tampil di layar. Anda tetap bisa memakai pengingat tanggal jatuh tempo, kirim tagihan satu klik ke WhatsApp, kuitansi resmi siap kirim, serta pemisahan kas kos.",
  },
  {
    q: "3. Saat mengirim tagihan ke WhatsApp penghuni, apakah memakai nomor orang lain atau nomor robot?",
    a: "Tetap keluar dari nomor WhatsApp pribadi Anda sendiri. Penghuni langsung melihat pesan itu dikirim oleh Anda sebagai pemilik kos, hanya saja Anda terbebas dari capeknya mengetik kalimat dan nominal berulang kali.",
  },
  {
    q: "4. Bagaimana kalau suatu hari HP saya rusak atau ganti HP baru?",
    a: "Catatan kamar, riwayat bayar, dan ringkasan kas Anda tetap aman tersimpan di akun Anda. Saat berganti HP, Anda cukup masuk kembali memakai Nomor WhatsApp dan PIN 6 angka Anda (atau lewat tautan masuk di email) dan seluruh catatan langsung muncul lagi.",
  },
  {
    q: "5. Apakah setelah masa paket habis saldo saya bakal terpotong otomatis?",
    a: "Tidak ada pemotongan otomatis sama sekali, baik pada paket bulanan, 6 bulan, maupun tahunan. Menjelang masa aktif habis, kami akan mengirim pesan pengingat. Anda bebas memutuskan untuk memperpanjang atau berhenti.",
  },
  {
    q: "6. Apakah garansi 7 hari uang kembali itu benar-benar mudah diklaim?",
    a: "Betul. Anda punya waktu tujuh hari penuh untuk mencoba langsung di kos Anda setelah pembayaran. Apabila dirasa kurang pas atau belum sesuai kebutuhan, hubungi kami lewat WhatsApp sebelum hari ketujuh berakhir dan dana Anda kami kembalikan 100%.",
  },
];

export function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString("id-ID")}`;
}
