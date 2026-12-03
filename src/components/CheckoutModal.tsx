"use client";

import { useEffect, useState } from "react";
import { Lock, X } from "lucide-react";
import {
  formatRupiah,
  getPricingPlans,
  type CtaPosition,
  type PlanId,
  type VariantId,
} from "@/lib/content";
import { trackMetaEvent } from "@/lib/tracking";

interface Props {
  isOpen: boolean;
  initialPlan: PlanId;
  ctaPosition: CtaPosition;
  variant: VariantId;
  promoActive: boolean;
  onClose: () => void;
}

export function CheckoutModal({
  isOpen,
  initialPlan,
  ctaPosition,
  variant,
  promoActive,
  onClose,
}: Props) {
  const plans = getPricingPlans(promoActive);
  const [selectedPlan, setSelectedPlan] = useState<PlanId>(initialPlan);
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setSelectedPlan(initialPlan);
  }, [initialPlan]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activePlan = plans.find((p) => p.id === selectedPlan) || plans[2];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg("Isi nama Anda minimal 2 huruf agar tercatat di akun.");
      return;
    }
    const digits = whatsapp.replace(/\D/g, "");
    if (digits.length < 9) {
      setErrorMsg("Masukkan nomor WhatsApp aktif (contoh: 081234567890).");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      setErrorMsg("Masukkan alamat email aktif untuk cadangan tautan masuk dan bonus.");
      return;
    }

    setSubmitting(true);
    const eventId = `ic_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    trackMetaEvent(
      "InitiateCheckout",
      {
        value: activePlan.price,
        currency: "IDR",
        content_name: activePlan.name,
        cta_position: ctaPosition,
        variant,
      },
      eventId
    );

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          whatsapp: whatsapp.trim(),
          email: email.trim(),
          plan: selectedPlan,
          variant,
          ctaPosition,
          eventId,
          eventSourceUrl: window.location.href,
        }),
      });

      const data = (await response.json()) as {
        checkoutUrl?: string;
        error?: string;
      };

      if (!response.ok || !data.checkoutUrl) {
        throw new Error(
          data.error || "Gagal membuat pembayaran QRIS. Silakan coba lagi sebentar."
        );
      }

      window.location.href = data.checkoutUrl;
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Terjadi gangguan sambungan saat menyiapkan QRIS. Coba tekan tombol ulang."
      );
      setSubmitting(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-[#d7e2dc] bg-white p-5 sm:rounded-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-[#d7e2dc] pb-3">
          <div>
            <h3 id="checkout-modal-title" className="text-lg font-bold text-[#13221b]">
              Pilih Paket & Lanjut Pembayaran QRIS
            </h3>
            <p className="mt-0.5 text-xs text-[#475a51]">
              Akses langsung aktif seketika setelah pembayaran terkonfirmasi.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela pendaftaran"
            className="rounded-lg border border-[#d7e2dc] p-1.5 text-[#475a51] hover:bg-[#f2f7f4]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {/* Pemilihan 3 periode paket */}
          <fieldset className="space-y-2">
            <legend className="text-sm font-bold text-[#13221b]">
              1. Pilih masa langganan (semua kamar tanpa batas):
            </legend>
            <div className="space-y-2 pt-1">
              {plans.map((plan) => {
                const isSelected = plan.id === selectedPlan;
                return (
                  <label
                    key={plan.id}
                    className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-3 transition-colors ${
                      isSelected
                        ? "border-[#15803d] bg-[#f2f7f4] ring-1 ring-[#15803d]"
                        : "border-[#d7e2dc] bg-white hover:bg-[#f2f7f4]/50"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <input
                        type="radio"
                        name="plan"
                        value={plan.id}
                        checked={isSelected}
                        onChange={() => setSelectedPlan(plan.id)}
                        className="mt-1 h-4 w-4 accent-[#15803d]"
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-[#13221b]">
                            {plan.name}
                          </span>
                          {plan.isFeatured ? (
                            <span className="rounded bg-[#fef3c7] px-1.5 py-0.5 text-[11px] font-bold text-[#92400e]">
                              Paling Hemat
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-0.5 text-xs text-[#475a51]">
                          {plan.includesBonus
                            ? "Termasuk gratis 3 panduan urus penghuni (senilai Rp175.000)"
                            : "Akses penuh semua fitur BantuKos untuk seluruh kamar"}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      {plan.normalPrice ? (
                        <div className="text-xs text-[#475a51] line-through">
                          {formatRupiah(plan.normalPrice)}
                        </div>
                      ) : null}
                      <div className="font-receipt-mono text-sm font-bold text-[#15803d]">
                        {formatRupiah(plan.price)}
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Data akun pemilik kos */}
          <div className="space-y-3 border-t border-[#d7e2dc] pt-4">
            <p className="text-sm font-bold text-[#13221b]">
              2. Data untuk mengaktifkan akun BantuKos Anda:
            </p>
            <div>
              <label
                htmlFor="checkout-name"
                className="block text-xs font-semibold text-[#13221b]"
              >
                Nama Anda (atau Nama Kos)
              </label>
              <input
                id="checkout-name"
                type="text"
                required
                placeholder="Contoh: Ibu Ratna"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#d7e2dc] px-3 py-2.5 text-sm text-[#13221b] focus:border-[#15803d] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="checkout-wa"
                className="block text-xs font-semibold text-[#13221b]"
              >
                Nomor WhatsApp Aktif (dipakai untuk masuk aplikasi nanti)
              </label>
              <input
                id="checkout-wa"
                type="tel"
                required
                placeholder="Contoh: 081234567890"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#d7e2dc] px-3 py-2.5 text-sm text-[#13221b] focus:border-[#15803d] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="checkout-email"
                className="block text-xs font-semibold text-[#13221b]"
              >
                Alamat Email (untuk salinan tautan masuk & file bonus)
              </label>
              <input
                id="checkout-email"
                type="email"
                required
                placeholder="Contoh: ratna.kos@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#d7e2dc] px-3 py-2.5 text-sm text-[#13221b] focus:border-[#15803d] focus:outline-none"
              />
            </div>
          </div>

          {errorMsg ? (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-800"
            >
              {errorMsg}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="flex min-h-[52px] w-full items-center justify-center rounded-xl bg-[#15803d] px-4 py-3 text-base font-bold text-white transition-colors hover:bg-[#166534] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting
              ? "Menyiapkan QRIS..."
              : `Lanjut Bayar QRIS (${formatRupiah(activePlan.price)})`}
          </button>

          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-[#475a51]">
            <Lock className="h-3.5 w-3.5 text-[#15803d]" />
            Bisa bayar lewat m-banking, GoPay, OVO, DANA. Garansi 7 hari uang kembali.
          </p>
        </form>
      </div>
    </div>
  );
}
