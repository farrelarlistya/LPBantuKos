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
  buttonLabel: string;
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
  "Cek kamar yang jatuh tempo, kirim tagihan plus kuitansi ke WA dalam 1 klik. Langsung dibuka dari HP.";

export const UTILITY_MODELS = [
  "Listrik Token (Isi Sendiri)",
  "Listrik Masuk Harga Sewa",
  "Hitung Meteran Listrik / Air",
  "Patungan Tagihan PLN / PDAM",
] as const;

export const PROBLEMS_SECTION = {
  heading: "Masih sering kejadian hal ini di kos Anda?",
  items: [
    "Kecolongan telat nagih karena tanggal bayar tiap kamar beda?",
    "Sungkan dan capek ngetik pesan tagihan satu-satu ke WA penghuni?",
    "Bukti transfer tenggelam di chat WA atau kuitansi kertas hilang?",
    "Kamar penuh terus, tapi uang sewanya habis kecampur belanja harian?",
    "Uang servis keran, sedot WC, atau beli token umum sering lupa dicatat?",
  ],
  closing:
    "Kalau dua saja sering kejadian di kos Anda, cara catatnya yang perlu dirapikan.",
};

export const SOLUTIONS_SECTION = {
  heading: "Semua catatan sewa dan kas kos tertata di HP.",
  description:
    "BantuKos adalah catatan manajemen kos online yang langsung Anda buka dari HP, tanpa komputer dan tanpa ribet belajar akuntansi.",
  differentiatorsTitle: "Dua hal yang bikin BantuKos beda:",
  differentiators: [
    {
      title: "Mengikuti aturan kos Anda",
      detail:
        "Mau pakai token sendiri, listrik masuk sewa, atau catat meteran, tinggal aktifkan yang Anda perlu.",
    },
    {
      title: "Tagihan keluar dari nomor WA Anda sendiri",
      detail:
        "Penghuni menerima pesan sopan beserta kuitansi rapi langsung dari nomor WA pribadi Anda.",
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
        "Buka HP, langsung kelihatan warna kamar yang jatuh tempo hari ini dan yang sudah lunas.",
    },
    {
      number: 2,
      title: "Nagih sopan cukup 1 klik",
      detail:
        "Pesan tagihan lengkap sudah tersusun di WA pribadi Anda, tinggal tekan kirim.",
    },
    {
      number: 3,
      title: "Kuitansi rapi atas nama kos Anda",
      detail:
        "Sekali catat bayar, kuitansi langsung jadi. Riwayat bayar bulan lalu ketemu sekejap.",
    },
    {
      number: 4,
      title: "Kas kos pisah dari uang pribadi",
      detail:
        "Uang sewa dan biaya servis tercatat khusus, sisa untung bersih langsung terbaca.",
    },
    {
      number: 5,
      title: "Bisa dicek dari mana saja",
      detail:
        "Lagi di luar kota atau santai di rumah, cek kamar kosong dan yang sudah bayar tinggal buka HP.",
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
        "Bingung masukin data kamar pertama kali? Chat tim kami lewat WA sampai beres.",
    },
  ],
};

export const SOCIAL_PROOF_SECTION = {
  heading: "Seperti ini hasil yang nanti keluar di HP Anda:",
  intro:
    "Ini tiga hasil kerja yang langsung jadi di HP setiap kali Anda mencatat sewa dan kas kos:",
  items: [
    {
      id: "kuitansi",
      title: "Kuitansi Resmi Atas Nama Kos Anda",
      caption: "Langsung jadi dan siap kirim ke penghuni begitu pembayaran dicatat.",
    },
    {
      id: "whatsapp",
      title: "Pesan Tagihan Lewat WA Pribadi",
      caption: "Teks tagihan sopan sudah terisi otomatis di WhatsApp Anda sendiri.",
    },
    {
      id: "kas",
      title: "Laporan Kas Kos Bulanan",
      caption: "Uang sewa dan biaya perawatan terpisah jelas dari belanja pribadi.",
    },
  ],
};

export const BONUSES_SECTION = {
  heading: "Plus, 3 Panduan Urus Penghuni Siap Pakai (Senilai Rp175.000)",
  intro: "Gratis langsung bisa Anda unduh untuk pilihan Paket 6 Bulan dan Paket 1 Tahun:",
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
      summary: "Cocok untuk coba pakai per bulan untuk seluruh kamar kos Anda.",
      includesBonus: false,
      isFeatured: false,
      buttonLabel: "Pilih Paket 1 Bulan",
    },
    {
      id: "semiannual",
      name: "Paket 6 Bulan",
      durationLabel: "6 bulan",
      price: 165000,
      monthlyEquivalent: "Setara Rp27.500/bln",
      summary: "Lebih hemat dari bulanan + gratis 3 panduan urus penghuni.",
      includesBonus: true,
      isFeatured: false,
      buttonLabel: "Pilih Paket 6 Bulan",
    },
    {
      id: "annual",
      name: "Paket 1 Tahun",
      durationLabel: "12 bulan",
      price: promoActive ? 249000 : 299000,
      normalPrice: promoActive ? 299000 : undefined,
      monthlyEquivalent: promoActive
        ? "Cuma Rp20 ribuan/bln (kurang dari Rp700/hari)"
        : "Setara Rp24.900/bln",
      summary:
        "Paling hemat dibanding bayar bulanan Rp35rb + langsung dapat 3 panduan urus penghuni.",
      includesBonus: true,
      isFeatured: true,
      buttonLabel: promoActive
        ? "Ambil Paket 1 Tahun (Rp249.000)"
        : "Pilih Paket 1 Tahun (Rp299.000)",
    },
  ];
}

export const GUARANTEE_COPY = {
  title: "Garansi 7 Hari Coba Tanpa Risiko",
  body: "Pakai langsung untuk kelola kos Anda. Kalau dalam 7 hari dirasa belum membantu, kabari lewat WA dan uang kami kembalikan utuh 100%.",
};

export const DELIVERABLES_RECAP = [
  "Akses penuh BantuKos semua kamar tanpa batas pintu",
  "Pengingat jatuh tempo, tagih 1-klik WA pribadi, kuitansi rapi, & kas terpisah",
  "Gratis 3 panduan urus kos senilai Rp175.000 (Paket 6 Bulan & 1 Tahun)",
  "Pendampingan awal lewat WhatsApp sampai siap pakai",
];

export const FAQ_ITEMS = [
  {
    q: "1. Saya kurang paham HP, apakah sulit pakainya?",
    a: "Tampilannya simpel seperti catatan biasa. Setelah bayar Anda langsung diarahkan masuk, lalu selanjutnya tinggal login pakai Nomor WA dan 6 angka PIN pilihan Anda (mirip PIN ATM). Tim kami juga siap pandu lewat WA.",
  },
  {
    q: "2. Kos saya pakai token listrik sendiri, tetap terpakai?",
    a: "Tetap terpakai. Kolom hitung meteran bisa Anda matikan, jadi layar cuma menampilkan jadwal bayar, tagih WA, kuitansi, dan kas kos.",
  },
  {
    q: "3. Kirim tagihan WA pakai nomor siapa?",
    a: "Pakai nomor WA pribadi Anda sendiri. Penghuni langsung kenal itu pesan resmi dari Anda.",
  },
  {
    q: "4. Kalau ganti HP atau HP rusak, catatannya hilang?",
    a: "Aman. Masuk lagi di HP baru pakai Nomor WA dan PIN 6 angka Anda (atau tautan masuk di email), semua catatan langsung muncul lagi.",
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
