"use client";

import { useEffect, useState } from "react";
import type { PromoStatus } from "@/lib/promo-store";

interface Props {
  initialStatus: PromoStatus;
  initialNowMs: number;
}

function formatCountdown(targetIso: string, nowMs: number): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
} {
  const diff = Math.max(0, new Date(targetIso).getTime() - nowMs);
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, expired: false };
}

export function PromoScarcityBlock({ initialStatus, initialNowMs }: Props) {
  const [status, setStatus] = useState<PromoStatus>(initialStatus);
  const [nowMs, setNowMs] = useState<number>(initialNowMs);

  useEffect(() => {
    setNowMs(Date.now());
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);

    fetch("/api/promo-status")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: PromoStatus | null) => {
        if (data) setStatus(data);
      })
      .catch(() => {
        // Gunakan status awal dari server render
      });

    return () => window.clearInterval(timer);
  }, []);

  const countdown = formatCountdown(status.promoEndTimestamp, nowMs);
  const usedPct = Math.min(
    100,
    Math.round((status.paidAnnualPromoCount / status.quotaLimit) * 100)
  );

  return (
    <div className="mt-5 rounded-xl border border-[#d7e2dc] bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="font-bold text-[#13221b]">
          {status.promoActive
            ? `Sisa kuota promo Rp249.000: ${status.remainingQuota} dari ${status.quotaLimit} pemilik kos`
            : "Kuota promo gelombang awal Rp249.000 telah terpenuhi"}
        </span>
        <span className="font-receipt-mono rounded bg-[#fef3c7] px-2 py-0.5 text-xs font-semibold text-[#92400e]">
          {status.paidAnnualPromoCount}/{status.quotaLimit} terisi
        </span>
      </div>

      {/* Bar progres kuota nyata */}
      <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#f2f7f4]">
        <div
          className="h-full rounded-full bg-[#15803d] transition-all"
          style={{ width: `${Math.max(5, usedPct)}%` }}
        />
      </div>

      {/* Timer tetap (fixed timestamp) */}
      <div className="mt-4 border-t border-[#d7e2dc] pt-4">
        <p className="text-xs font-medium text-[#475a51]">
          {countdown.expired || !status.promoActive
            ? "Periode harga promo gelombang awal telah berakhir. Tarif kembali ke Rp299.000/tahun."
            : "Batas waktu gelombang promo Rp249.000:"}
        </p>
        {!countdown.expired && status.promoActive ? (
          <div className="mt-2 grid grid-cols-4 gap-2 text-center">
            {[
              { val: countdown.days, label: "Hari" },
              { val: countdown.hours, label: "Jam" },
              { val: countdown.minutes, label: "Menit" },
              { val: countdown.seconds, label: "Detik" },
            ].map((unit) => (
              <div
                key={unit.label}
                className="rounded-lg border border-[#d7e2dc] bg-[#f2f7f4] py-2"
              >
                <div className="font-receipt-mono text-lg font-bold text-[#13221b]">
                  {String(unit.val).padStart(2, "0")}
                </div>
                <div className="text-[11px] text-[#475a51]">{unit.label}</div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
