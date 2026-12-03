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
    headline: "Tagihan Kos Beres Tepat Waktu, Untung Bersih Kelihatan di HP.",
    subheadline:
      "Kirim tagihan dan kuitansi lewat WA pribadi Anda, plus pisahkan kas kos dari belanja harian.",
  },
  b: {
    id: "b",
    label: "Varian B (Masalah + Keunggulan)",
    headline: "Capek Nagih Satu-Satu dan Uang Kos Habis Tak Terasa? Bereskan di HP.",
    subheadline:
      "Kirim tagihan dan kuitansi lewat WA pribadi Anda, plus pisahkan kas kos dari belanja harian.",
  },
};

export const HERO_MICRO_COPY =
  "Cek kamar jatuh tempo, kirim tagihan plus kuitansi ke WA dalam 1 klik. Langsung dari HP.";

export const UTILITY_MODELS = [
  "Token Listrik Mandiri",
  "Listrik Gabung Sewa (All-In)",
  "Catat Meteran Listrik & Air",
  "Bagi Rata Tagihan Induk",
] as const;

export const PROBLEMS_SECTION = {
  heading: "Masih sering kejadian hal ini di kos Anda?",
  items: [
    "Kecolongan telat nagih karena tanggal bayar tiap kamar beda?",
    "Sungkan sekaligus capek ngetik pesan tagihan satu per satu ke WA?",
    "Bukti transfer tenggelam di chat WA atau kuitansi kertas hilang?",
    "Kamar penuh terus, tapi uang sewanya habis kecampur belanja harian?",
    "Sering lupa catat biaya servis keran, sampah, atau tambahan alat elektronik?",
  ],
  closing:
    "Kalau mayoritas jawab iya, waktunya pindah dari catatan kertas yang bikin pusing.",
};

export const SOLUTIONS_SECTION = {
  heading: "Semua catatan sewa dan kas kos tertata di HP.",
  description:
    "BantuKos dibuat khusus buat pemilik kos dan kontrakan di Indonesia. Praktis tanpa perlu komputer.",
  differentiatorsTitle: "Dua hal yang bikin BantuKos beda:",
  differentiators: [
    {
      title: "Mengikuti aturan kos Anda",
      detail:
        "Pakai token sendiri, all-in, catat meteran, atau bagi rata tagihan induk, semua bisa diatur.",
    },
    {
      title: "Nagih pakai nomor WA Anda sendiri",
      detail:
        "Penghuni langsung kenal pengirimnya dan lebih cepat transfer saat ditagih.",
    },
  ],
};

export const BENEFITS_SECTION = {
  heading: "Ini yang langsung beres pas pakai BantuKos:",
  items: [
    {
      number: 1,
      title: "Jatuh tempo langsung kelihatan",
      detail:
        "Buka HP, langsung kelihatan warna kamar yang jatuh tempo hari ini dan yang lunas.",
    },
    {
      number: 2,
      title: "Nagih sopan cukup 1 klik",
      detail:
        "Pesan tagihan lengkap sudah tersusun di WA pribadi Anda, tinggal tekan kirim.",
    },
    {
      number: 3,
      title: "Kuitansi resmi & riwayat aman",
      detail:
        "Sekali catat bayar, kuitansi berlogo kos Anda langsung jadi. Data bulan lalu ketemu sekejap.",
    },
    {
      number: 4,
      title: "Kas kos pisah dari uang pribadi",
      detail:
        "Uang sewa dan biaya servis tercatat khusus, sisa untung bersih langsung terbaca.",
    },
    {
      number: 5,
      title: "Kolom bersih sesuai model kos",
      detail:
        "Pakai token mandiri? Bagian meteran tinggal disembunyikan biar layar tetap lega.",
    },
    {
      number: 6,
      title: "Tanpa biaya tambahan per kamar",
      detail:
        "Punya 4 atau 35 kamar sekaligus, biayanya tetap sama selama masa paket aktif.",
    },
    {
      number: 7,
      title: "Dibantu tim kami lewat WA",
      detail:
        "Bingung masukin data kamar pertama kali? Chat tim kami via WA sampai beres.",
    },
  ],
};

export const SOCIAL_PROOF_SECTION = {
  heading: "Lihat dulu gambarannya sebelum Anda memutuskan.",
  intro:
    "Karena BantuKos baru rilis, kami tampilkan wujud nyata hasilnya tanpa testimoni karangan:",
  items: [
    {
      id: "kuitansi",
      title: "Kuitansi Resmi Bernomor Urut",
      caption: "Kuitansi resmi bernomor urut dengan nama kos Anda.",
    },
    {
      id: "whatsapp",
      title: "Pesan Tagihan WhatsApp Sopan",
      caption: "Pesan tagihan sopan di jendela WA pribadi Anda.",
    },
    {
      id: "kas",
      title: "Ringkasan Kas Kos Bulanan",
      caption: "Ringkasan kas bulanan terpisah dari belanja harian.",
    },
  ],
  betaNotice:
    "Ulasan WhatsApp asli dari 10 pengguna pertama akan dipasang di sini setelah uji tahap awal.",
};

export const BONUSES_SECTION = {
  heading: "Ambil Paket 6 Bulan atau Tahunan, bawa pulang 3 panduan gratis (senilai Rp175.000)",
  intro: "Selain aplikasi, tiga perlengkapan ini langsung Anda unduh setelah bayar:",
  items: [
    {
      slug: "checklist-serah-terima-kamar",
      number: 1,
      title: "Checklist Serah Terima Kamar Anti Debat Deposit",
      valueLabel: "Senilai Rp65.000",
      description:
        "Daftar cek kunci, kasur, AC, sampai keran saat masuk. Pegangan jelas sebelum balikkan deposit.",
    },
    {
      slug: "tata-tertib-perjanjian-kos",
      number: 2,
      title: "Draf Tata Tertib dan Perjanjian Sewa Kos 1 Halaman",
      valueLabel: "Senilai Rp60.000",
      description:
        "Aturan tamu, menginap, info pindah, dan deposit yang tegas tapi enak dibaca. Tinggal cetak.",
    },
    {
      slug: "panduan-cas-elektronik-penyesuaian-sewa",
      number: 3,
      title: "Panduan Hitung Cas Elektronik dan Penyesuaian Tarif Sewa",
      valueLabel: "Senilai Rp50.000",
      description:
        "Patokan wajar cas kulkas dan penanak nasi plus contoh chat sopan saat naikkan tarif tahunan.",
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
      summary: "Coba ringan per bulan (tanpa bonus panduan).",
      includesBonus: false,
      isFeatured: false,
    },
    {
      id: "semiannual",
      name: "Paket 6 Bulan",
      durationLabel: "6 bulan",
      price: 165000,
      monthlyEquivalent: "Setara Rp27.500 per bulan",
      summary: "Hemat Rp45.000 dibanding bulanan, gratis 3 panduan bonus.",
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
        ? "Cuma Rp20.750/bln (kurang dari Rp700/hari)"
        : "Setara Rp24.900 per bulan",
      summary: promoActive
        ? "Hemat Rp171.000 dibanding bayar bulanan setahun penuh, gratis 3 bonus."
        : "Hemat Rp121.000 dibanding bayar bulanan setahun penuh, gratis 3 bonus.",
      includesBonus: true,
      isFeatured: true,
    },
  ];
}

export const GUARANTEE_COPY = {
  title: "Garansi 7 Hari Coba Tanpa Risiko",
  body: "Pakai langsung untuk kelola kos Anda. Kalau dalam 7 hari dirasa belum membantu, kabari lewat WA dan uang kami kembalikan utuh 100%.",
};

export const DELIVERABLES_RECAP = [
  "Akses penuh BantuKos semua kamar tanpa batas pintu",
  "Pengingat jatuh tempo, tagih 1-klik WA pribadi, kuitansi resmi, & kas terpisah",
  "Gratis 3 panduan bonus senilai Rp175.000 (Paket 6 Bulan & 1 Tahun)",
  "Pendampingan awal lewat WhatsApp sampai siap pakai",
];

export const FAQ_ITEMS = [
  {
    q: "1. Saya kurang paham HP, apakah sulit pakainya?",
    a: "Tampilannya simpel seperti catatan biasa. Selesai bayar langsung masuk, harian cukup pakai No. WA dan PIN 6 angka, plus tim kami siap pandu lewat WA.",
  },
  {
    q: "2. Kos saya pakai token listrik sendiri, tetap terpakai?",
    a: "Tetap terpakai. Bagian meteran bisa dimatikan dari layar. Pengingat bayar, tagih WA 1 klik, kuitansi, dan catatan kas tetap jalan penuh.",
  },
  {
    q: "3. Kirim tagihan WA pakai nomor siapa?",
    a: "Pakai nomor WA pribadi Anda sendiri. Penghuni langsung kenal itu pesan resmi dari Anda.",
  },
  {
    q: "4. Kalau ganti HP atau HP rusak, catatannya hilang?",
    a: "Aman. Masuk lagi di HP baru pakai Nomor WA dan PIN 6 angka Anda (atau tautan di email), semua data langsung muncul lagi.",
  },
  {
    q: "5. Lewat masa paket nanti saldo kepotong otomatis?",
    a: "Tidak ada potong saldo otomatis sama sekali. Kami kirim pengingat sebelum habis, keputusan lanjut sepenuhnya di tangan Anda.",
  },
  {
    q: "6. Garansi 7 hari uang kembali benar-benar gampang?",
    a: "Benar. Coba 7 hari penuh; kalau dirasa tidak cocok, chat kami lewat WA dan dana kami kembalikan utuh 100%.",
  },
];

export function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString("id-ID")}`;
}
