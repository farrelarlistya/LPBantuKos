"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, VolumeX } from "lucide-react";

const TOTAL_SECONDS = 24;

interface SceneInfo {
  id: number;
  startSec: number;
  endSec: number;
  label: string;
  caption: string;
}

const SCENES: SceneInfo[] = [
  {
    id: 0,
    startSec: 0,
    endSec: 4,
    label: "1. Catatan Manual",
    caption: "Buku catatan penuh coretan dan bukti bayar tenggelam di chat WA",
  },
  {
    id: 1,
    startSec: 4,
    endSec: 10,
    label: "2. Pantau Kamar",
    caption: "Buka dari HP: status kamar jatuh tempo hari ini langsung terlihat",
  },
  {
    id: 2,
    startSec: 10,
    endSec: 17,
    label: "3. Kirim WA 1 Klik",
    caption: "Klik Kirim Tagihan WA, pesan sopan + kuitansi siap di WA pribadi",
  },
  {
    id: 3,
    startSec: 17,
    endSec: 24,
    label: "4. Kas Kos Jelas",
    caption: "Uang sewa terpisah dari belanja harian, untung bersih langsung terbaca",
  },
];

export function HeroDemoPlayer({ hasDemoVideo = false }: { hasDemoVideo?: boolean }) {
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (!playing || hasDemoVideo) return;
    const interval = window.setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 0.25;
        return next >= TOTAL_SECONDS ? 0 : next;
      });
    }, 250);
    return () => window.clearInterval(interval);
  }, [playing, hasDemoVideo]);

  const currentSceneIndex = SCENES.findIndex(
    (s) => elapsed >= s.startSec && elapsed < s.endSec
  );
  const activeIdx = currentSceneIndex === -1 ? 3 : currentSceneIndex;
  const activeScene = SCENES[activeIdx];
  const progressPct = Math.min(100, (elapsed / TOTAL_SECONDS) * 100);

  if (hasDemoVideo) {
    return (
      <div className="relative overflow-hidden rounded-xl border border-[#d7e2dc] bg-[#13221b]">
        <video
          src="/video/bantukos-demo.mp4"
          autoPlay
          muted
          loop
          playsInline
          controls={false}
          className="aspect-[4/3] w-full object-cover"
        />
        <div className="flex items-center justify-between border-t border-white/10 bg-[#13221b] px-3 py-2 text-xs text-white/85">
          <span>Demo alur kerja BantuKos</span>
          <span className="inline-flex items-center gap-1">
            <VolumeX className="h-3.5 w-3.5" />
            Tanpa suara
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#d7e2dc] bg-[#f2f7f4]">
      {/* Frame atas player terisolasi (tanpa tautan keluar) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f2f7f4] p-4 sm:p-6">
        {/* Badge keterangan jujur & indikator bisu */}
        <div className="mb-3 flex items-center justify-between text-xs text-[#475a51]">
          <span className="rounded bg-white px-2 py-0.5 font-medium text-[#13221b] ring-1 ring-[#d7e2dc]">
            Simulasi demo {Math.floor(elapsed)}d / {TOTAL_SECONDS}d
          </span>
          <span className="inline-flex items-center gap-1 rounded bg-white px-2 py-0.5 ring-1 ring-[#d7e2dc]">
            <VolumeX className="h-3.5 w-3.5" />
            Teks layar
          </span>
        </div>

        {/* Adegan 1: Catatan Manual & Pemilik Kos Lelah */}
        {activeIdx === 0 && (
          <div className="flex h-[calc(100%-2.25rem)] flex-col justify-between rounded-lg border border-[#d7e2dc] bg-white p-4">
            <div className="flex items-start gap-3">
              {/* Ilustrasi pemilik kos pegang buku coretan */}
              <svg
                viewBox="0 0 88 88"
                className="h-16 w-16 shrink-0"
                aria-hidden="true"
              >
                <circle cx="44" cy="44" r="42" fill="#f2f7f4" stroke="#d7e2dc" strokeWidth="2" />
                <circle cx="44" cy="30" r="12" fill="#e2b494" />
                <path
                  d="M32 28c0-8 24-8 24 0v-3c0-7-24-7-24 0z"
                  fill="#27322c"
                />
                <path
                  d="M24 72c2-15 10-22 20-22s18 7 20 22"
                  fill="#15803d"
                  opacity="0.88"
                />
                <rect x="48" y="45" width="24" height="20" rx="2" fill="#fffbeb" stroke="#92400e" strokeWidth="1.5" />
                <path d="M52 51h15M52 56h10M52 60h13" stroke="#b45309" strokeWidth="1.5" />
              </svg>
              <div>
                <p className="text-sm font-bold text-[#13221b]">
                  Situasi tiap awal minggu di banyak kos
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#475a51]">
                  Tanggal masuk tiap kamar berbeda, bukti transfer terselip di chat, catatan kertas penuh coretan.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded border border-amber-200 bg-amber-50 p-2 text-[#92400e]">
                Kamar 04: Sudah bayar belum ya?
              </div>
              <div className="rounded border border-amber-200 bg-amber-50 p-2 text-[#92400e]">
                Chat WA: 47 pesan tenggelam
              </div>
            </div>
          </div>
        )}

        {/* Adegan 2: Layar HP Daftar Kamar & Indikator Warna */}
        {activeIdx === 1 && (
          <div className="flex h-[calc(100%-2.25rem)] flex-col justify-between rounded-lg border border-[#d7e2dc] bg-white p-4">
            <div className="flex items-center justify-between border-b border-[#d7e2dc] pb-2">
              <span className="text-sm font-bold text-[#13221b]">Daftar Kamar Kos Melati</span>
              <span className="rounded bg-[#f2f7f4] px-2 py-0.5 text-xs font-semibold text-[#15803d]">
                Buka di HP
              </span>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between rounded border border-amber-300 bg-[#fef3c7] px-3 py-2">
                <div>
                  <p className="font-bold text-[#13221b]">Kamar 01 (Mas Andi)</p>
                  <p className="text-[#92400e]">Sewa + cas kulkas: Rp1.250.000</p>
                </div>
                <span className="rounded bg-[#92400e] px-2 py-1 font-semibold text-white">
                  Jatuh Tempo
                </span>
              </div>
              <div className="flex items-center justify-between rounded border border-[#d7e2dc] bg-[#f2f7f4] px-3 py-2">
                <div>
                  <p className="font-semibold text-[#13221b]">Kamar 02 (Mbak Rina)</p>
                  <p className="text-[#475a51]">Token mandiri: Rp1.100.000</p>
                </div>
                <span className="rounded bg-white px-2 py-1 font-semibold text-[#475a51] ring-1 ring-[#d7e2dc]">
                  H-3
                </span>
              </div>
              <div className="flex items-center justify-between rounded border border-[#d7e2dc] bg-white px-3 py-2">
                <div>
                  <p className="font-semibold text-[#13221b]">Kamar 03 (Pak Budi)</p>
                  <p className="text-[#475a51]">Kuitansi #BK-041 terkirim</p>
                </div>
                <span className="rounded bg-[#15803d] px-2 py-1 font-semibold text-white">
                  Lunas
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Adegan 3: Klik 1x Kirim Tagihan Sopan ke WhatsApp Pribadi */}
        {activeIdx === 2 && (
          <div className="flex h-[calc(100%-2.25rem)] flex-col justify-between rounded-lg border border-[#d7e2dc] bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#475a51]">
                Keluar dari nomor WA pribadi Anda sendiri
              </span>
              <span className="rounded bg-[#15803d] px-2.5 py-1 text-xs font-bold text-white">
                1 Klik Kirim Tagihan WA
              </span>
            </div>
            <div className="rounded-lg border border-[#d7e2dc] bg-[#f2f7f4] p-3 text-xs leading-relaxed text-[#13221b]">
              <p className="font-bold text-[#15803d]">Kepada: Mas Andi (Kamar 01)</p>
              <p className="mt-1">
                Selamat pagi Mas Andi, izin mengingatkan jadwal sewa Kamar 01 jatuh tempo hari ini sebesar{" "}
                <strong className="font-receipt-mono">Rp1.250.000</strong> (sewa + cas kulkas). Terima kasih banyak ya Mas.
              </p>
              <p className="mt-2 inline-block rounded bg-white px-2 py-1 font-medium text-[#15803d] ring-1 ring-[#d7e2dc]">
                Lampiran: Kuitansi resmi Kos Melati siap kirim
              </p>
            </div>
          </div>
        )}

        {/* Adegan 4: Kas Bulanan Terpisah & Pemilik Kos Tenang */}
        {activeIdx === 3 && (
          <div className="flex h-[calc(100%-2.25rem)] flex-col justify-between rounded-lg border border-[#d7e2dc] bg-white p-4">
            <div className="flex items-center gap-3">
              <svg
                viewBox="0 0 88 88"
                className="h-14 w-14 shrink-0"
                aria-hidden="true"
              >
                <circle cx="44" cy="44" r="42" fill="#f2f7f4" stroke="#15803d" strokeWidth="2" />
                <circle cx="44" cy="31" r="12" fill="#e2b494" />
                <path d="M32 28c0-8 24-8 24 0v-3c0-7-24-7-24 0z" fill="#27322c" />
                <path d="M39 35c2.5 2.5 7.5 2.5 10 0" stroke="#13221b" strokeWidth="2" fill="none" strokeLinecap="round" />
                <path d="M24 72c2-15 10-22 20-22s18 7 20 22" fill="#15803d" />
              </svg>
              <div>
                <p className="text-sm font-bold text-[#13221b]">
                  Ringkasan Kas Bulan Ini (Terpisah dari Belanja Harian)
                </p>
                <p className="text-xs text-[#475a51]">
                  Langsung tahu sisa untung bersih kos tanpa nebak-nebak
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="rounded border border-[#d7e2dc] bg-[#f2f7f4] p-2">
                <p className="text-[#475a51]">Sewa Masuk</p>
                <p className="font-receipt-mono mt-0.5 font-bold text-[#13221b]">Rp14.400.000</p>
              </div>
              <div className="rounded border border-[#d7e2dc] bg-[#f2f7f4] p-2">
                <p className="text-[#475a51]">Servis & Air</p>
                <p className="font-receipt-mono mt-0.5 font-bold text-[#92400e]">Rp650.000</p>
              </div>
              <div className="rounded border border-[#15803d] bg-[#15803d] p-2 text-white">
                <p className="text-white/85">Untung Bersih</p>
                <p className="font-receipt-mono mt-0.5 font-bold">Rp13.750.000</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bar progress & kontrol video terisolasi */}
      <div className="h-1 w-full bg-[#d7e2dc]">
        <div
          className="h-full bg-[#15803d] transition-all duration-200"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="border-t border-[#d7e2dc] bg-white px-3 py-2.5 sm:px-4">
        <p className="text-xs font-semibold text-[#13221b] sm:text-sm">
          {activeScene.caption}
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {SCENES.map((scene, idx) => (
              <button
                key={scene.id}
                type="button"
                onClick={() => setElapsed(scene.startSec + 0.1)}
                className={`rounded px-2 py-1 text-xs font-medium transition-colors ${
                  idx === activeIdx
                    ? "bg-[#15803d] text-white"
                    : "bg-[#f2f7f4] text-[#475a51] hover:bg-[#d7e2dc]"
                }`}
              >
                {scene.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Jeda simulasi" : "Putar simulasi"}
              className="inline-flex items-center gap-1 rounded border border-[#d7e2dc] bg-white px-2.5 py-1 text-xs font-semibold text-[#13221b] hover:bg-[#f2f7f4]"
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {playing ? "Jeda" : "Putar"}
            </button>
            <button
              type="button"
              onClick={() => {
                setElapsed(0);
                setPlaying(true);
              }}
              aria-label="Putar ulang dari awal"
              className="inline-flex items-center gap-1 rounded border border-[#d7e2dc] bg-white px-2 py-1 text-xs text-[#475a51] hover:bg-[#f2f7f4]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
