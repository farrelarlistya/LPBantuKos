"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Download, KeyRound, MessageCircle, Printer } from "lucide-react";
import { BONUSES_SECTION, BRAND_NAME, formatRupiah } from "@/lib/content";
import { trackMetaEvent } from "@/lib/tracking";

interface Props {
  orderId: string;
  name: string;
  whatsapp: string;
  planLabel: string;
  amount: number;
  status: "pending" | "paid";
  hasBonus: boolean;
  hasPin: boolean;
  isSimulation: boolean;
  whatsappCs: string;
  variant: string;
}

export function TerimaKasihClient({
  orderId,
  name,
  whatsapp,
  planLabel,
  amount,
  status,
  hasBonus,
  hasPin: initialHasPin,
  isSimulation,
  whatsappCs,
  variant,
}: Props) {
  const [pin, setPin] = useState("");
  const [pinSaved, setPinSaved] = useState(initialHasPin);
  const [saving, setSaving] = useState(false);
  const [pinError, setPinError] = useState<string | null>(null);

  useEffect(() => {
    if (status === "paid") {
      trackMetaEvent(
        "Purchase",
        {
          value: amount,
          currency: "IDR",
          content_name: planLabel,
          variant,
        },
        `pur_${orderId}`
      );
    }
  }, [status, amount, planLabel, variant, orderId]);

  async function handleSavePin(e: React.FormEvent) {
    e.preventDefault();
    setPinError(null);
    if (!/^\d{6}$/.test(pin)) {
      setPinError("Masukkan tepat 6 angka untuk PIN Anda (contoh: 120580).");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/pin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, pin }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Gagal menyimpan PIN.");
      }
      setPinSaved(true);
    } catch (err) {
      setPinError(err instanceof Error ? err.message : "Gagal menyimpan PIN.");
    } finally {
      setSaving(false);
    }
  }

  const waHelpHref = `https://wa.me/${whatsappCs}?text=${encodeURIComponent(
    `Halo tim ${BRAND_NAME}, saya ${name} (Kode Pesanan: ${orderId}) sudah mendaftar dan ingin dibantu pengaturan awal.`
  )}`;

  if (status !== "paid") {
    return (
      <div className="rounded-2xl border border-[#d7e2dc] bg-white p-6 text-center">
        <h1 className="text-xl font-bold text-[#13221b]">
          Menunggu Konfirmasi Pembayaran QRIS
        </h1>
        <p className="mt-2 text-sm text-[#475a51]">
          Pesanan <span className="font-receipt-mono font-bold">{orderId}</span> masih menunggu
          notifikasi lunas dari sistem pembayaran. Jika Anda baru saja menyelesaikan transfer QRIS,
          tunggu beberapa detik lalu muat ulang halaman ini.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-5 rounded-xl bg-[#15803d] px-5 py-3 text-sm font-bold text-white hover:bg-[#166534]"
        >
          Muat Ulang Status Pembayaran
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {isSimulation ? (
        <div className="rounded-xl border border-amber-300 bg-[#fef3c7] px-4 py-3 text-xs font-medium text-[#92400e]">
          Mode Simulasi Lokal: Transaksi ditandai lunas secara simulasi karena kunci API Mayar belum
          diisi pada pengaturan server.
        </div>
      ) : null}

      {/* Ringkasan Lunas */}
      <div className="rounded-2xl border border-[#15803d]/40 bg-[#f2f7f4] p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-[#15803d]" />
          <div>
            <h1 className="text-2xl font-extrabold text-[#13221b]">
              Pembayaran Diterima, Selamat Datang {name}
            </h1>
            <p className="mt-1 text-sm text-[#475a51]">
              Kode Pesanan: <span className="font-receipt-mono font-semibold">{orderId}</span> |{" "}
              {planLabel} (<span className="font-receipt-mono">{formatRupiah(amount)}</span>)
            </p>
          </div>
        </div>
      </div>

      {/* Langkah 1: Atur PIN 6 Angka */}
      <section className="rounded-2xl border border-[#d7e2dc] bg-white p-6">
        <div className="flex items-center gap-2">
          <KeyRound className="h-5 w-5 text-[#15803d]" />
          <h2 className="text-lg font-bold text-[#13221b]">
            Langkah 1: Atur PIN 6 Angka untuk Masuk Sehari-hari
          </h2>
        </div>
        <p className="mt-1.5 text-sm text-[#475a51]">
          Supaya tidak repot menghafal kata sandi yang rumit, selanjutnya Anda cukup masuk memakai
          Nomor WhatsApp (<span className="font-receipt-mono font-semibold">{whatsapp}</span>) dan
          6 angka PIN di bawah ini.
        </p>

        {pinSaved ? (
          <div className="mt-4 space-y-3 rounded-xl border border-[#15803d]/30 bg-[#f2f7f4] p-4">
            <p className="text-sm font-bold text-[#15803d]">
              PIN 6 angka sudah tersimpan untuk akun Anda.
            </p>
            <Link
              href="/masuk"
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#15803d] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#166534]"
            >
              Lanjut ke Halaman Masuk {BRAND_NAME}
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSavePin} className="mt-4 space-y-3">
            <div>
              <label htmlFor="pin-input" className="block text-xs font-semibold text-[#13221b]">
                Buat PIN 6 Angka Pilihan Anda
              </label>
              <input
                id="pin-input"
                type="password"
                inputMode="numeric"
                maxLength={6}
                placeholder="Contoh: 120580"
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))}
                className="font-receipt-mono mt-1 w-full rounded-lg border border-[#d7e2dc] px-3 py-2.5 text-base tracking-[0.35em] text-[#13221b] focus:border-[#15803d] focus:outline-none"
              />
            </div>
            {pinError ? (
              <p className="text-xs font-medium text-red-700">{pinError}</p>
            ) : null}
            <button
              type="submit"
              disabled={saving}
              className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#15803d] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#166534] disabled:opacity-60"
            >
              {saving ? "Menyimpan PIN..." : "Simpan PIN & Aktifkan Akses"}
            </button>
          </form>
        )}
      </section>

      {/* Langkah 2: 3 Bonus Panduan (Khusus Paket 6 Bulan & 1 Tahun) */}
      {hasBonus ? (
        <section className="rounded-2xl border border-[#d7e2dc] bg-white p-6">
          <h2 className="text-lg font-bold text-[#13221b]">
            Langkah 2: Buka & Cetak 3 Panduan Bonus Anda
          </h2>
          <p className="mt-1 text-sm text-[#475a51]">
            Salinan tautan ini juga telah dikirimkan ke email yang Anda daftarkan.
          </p>

          <div className="mt-4 space-y-3">
            {BONUSES_SECTION.items.map((bonus) => (
              <div
                key={bonus.slug}
                className="flex flex-col justify-between gap-3 rounded-xl border border-[#d7e2dc] bg-[#f2f7f4] p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-sm font-bold text-[#13221b]">
                    {bonus.number}. {bonus.title}
                  </p>
                  <p className="text-xs text-[#475a51]">{bonus.valueLabel}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <a
                    href={`/api/bonus/${bonus.slug}?order=${encodeURIComponent(orderId)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-2 text-xs font-semibold text-[#13221b] ring-1 ring-[#d7e2dc] hover:bg-[#f2f7f4]"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Buka & Cetak
                  </a>
                  <a
                    href={`/api/bonus/${bonus.slug}?order=${encodeURIComponent(orderId)}&mode=download`}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#15803d] px-3 py-2 text-xs font-semibold text-white hover:bg-[#166534]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Unduh
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Langkah 3: Bantuan Pendampingan WhatsApp */}
      <section className="rounded-2xl border border-[#d7e2dc] bg-[#f2f7f4] p-5 text-center">
        <p className="text-sm font-semibold text-[#13221b]">
          Butuh dibantu memasukkan daftar kamar kos pertama kali?
        </p>
        <a
          href={waHelpHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#15803d] bg-white px-4 py-2.5 text-sm font-bold text-[#15803d] hover:bg-[#f2f7f4]"
        >
          <MessageCircle className="h-4 w-4" />
          Chat Tim Pendamping via WhatsApp
        </a>
      </section>
    </div>
  );
}
