"use client";

import { useEffect, useState } from "react";
import { Check, MessageCircle, ShieldCheck } from "lucide-react";
import {
  BENEFITS_SECTION,
  BONUSES_SECTION,
  BRAND_NAME,
  DELIVERABLES_RECAP,
  GUARANTEE_COPY,
  HEADLINE_VARIANTS,
  HERO_MICRO_COPY,
  PROBLEMS_SECTION,
  SOCIAL_PROOF_SECTION,
  SOLUTIONS_SECTION,
  UTILITY_MODELS,
  formatRupiah,
  getPricingPlans,
  type CtaPosition,
  type PlanId,
  type VariantId,
} from "@/lib/content";
import type { PromoStatus } from "@/lib/promo-store";
import { trackCustomEvent, trackMetaEvent } from "@/lib/tracking";
import { CheckoutModal } from "./CheckoutModal";
import { FaqAccordion } from "./FaqAccordion";
import { HeroDemoPlayer } from "./HeroDemoPlayer";
import { PromoScarcityBlock } from "./PromoScarcityBlock";
import { ProofGallery } from "./ProofGallery";
import { SolutionPhoneVector } from "./VectorMockups";

interface Props {
  variant: VariantId;
  initialPromoStatus: PromoStatus;
  whatsappCs: string;
  hasDemoVideo: boolean;
  serverNowMs: number;
}

export function LandingPageClient({
  variant,
  initialPromoStatus,
  whatsappCs,
  hasDemoVideo,
  serverNowMs,
}: Props) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPlan, setModalPlan] = useState<PlanId>("annual");
  const [modalCtaPos, setModalCtaPos] = useState<CtaPosition>("cta_3_scarcity");

  const activeHeadline = HEADLINE_VARIANTS[variant];
  const plans = getPricingPlans(initialPromoStatus.promoActive);

  useEffect(() => {
    trackMetaEvent("ViewContent", {
      content_name: `${BRAND_NAME} Landing Page`,
      variant,
    });

    let sent50 = false;
    let sent80 = false;

    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = (window.scrollY / docHeight) * 100;
      if (!sent50 && pct >= 50) {
        sent50 = true;
        trackCustomEvent("ScrollDepth", { depth: 50, variant });
      }
      if (!sent80 && pct >= 80) {
        sent80 = true;
        trackCustomEvent("ScrollDepth", { depth: 80, variant });
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [variant]);

  function openCheckout(ctaPos: CtaPosition, plan: PlanId = "annual") {
    setModalCtaPos(ctaPos);
    setModalPlan(plan);
    setModalOpen(true);
  }

  const waCsHref = `https://wa.me/${whatsappCs}?text=${encodeURIComponent(
    `Halo tim ${BRAND_NAME}, saya pemilik kos ingin bertanya sebelum mendaftar.`
  )}`;

  const mainProblems = PROBLEMS_SECTION.items.slice(0, 4);
  const fifthProblem = PROBLEMS_SECTION.items[4];

  const mainBenefits = BENEFITS_SECTION.items.slice(0, 6);
  const seventhBenefit = BENEFITS_SECTION.items[6];

  return (
    <div className="min-h-screen bg-white text-[#13221b]">
      {/* Header merek minimalis tanpa tautan keluar */}
      <header className="mx-auto flex w-full max-w-[1120px] items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#15803d] text-sm font-extrabold text-white">
            BK
          </span>
          <span className="text-lg font-extrabold tracking-tight text-[#13221b]">
            {BRAND_NAME}
          </span>
        </div>
        <a
          href="#paket-harga"
          className="rounded-lg border border-[#d7e2dc] bg-[#f2f7f4] px-3.5 py-2 text-xs font-bold text-[#13221b] transition-colors hover:bg-[#d7e2dc]"
        >
          Lihat Pilihan Paket
        </a>
      </header>

      <main className="mx-auto w-full max-w-[1120px] px-4 pb-16 sm:px-6">
        {/* BAGIAN 1 & 2: HERO EDITORIAL + DEMO CARA KERJA */}
        <section
          aria-labelledby="hero-heading"
          className="rounded-2xl bg-[#13221b] p-5 text-white sm:p-9 lg:p-12"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <h1
                id="hero-heading"
                className="text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white sm:text-[38px] lg:text-[42px]"
              >
                {activeHeadline.headline}
              </h1>
              <p className="mt-4 text-[16.5px] leading-[1.65] text-[#d7e2dc] sm:text-[18px]">
                {activeHeadline.subheadline}
              </p>
              <p className="mt-4 border-l-2 border-[#15803d] pl-3.5 text-[15px] leading-[1.6] text-white/90">
                {HERO_MICRO_COPY}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#pratinjau"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#13221b] transition-colors hover:bg-[#f2f7f4]"
                >
                  Lihat Contoh Hasil
                </a>
                <a
                  href="#paket-harga"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Lihat Pilihan Paket
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroDemoPlayer hasDemoVideo={hasDemoVideo} />
            </div>
          </div>
        </section>

        {/* TRUST GRID 4 SISTEM KOS (Gaya Hairline Editorial Grid) */}
        <section
          aria-label="Sistem kos yang didukung"
          className="border-b border-[#d7e2dc] py-12 lg:py-16"
        >
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
            <div className="md:col-span-4">
              <h2 className="text-[24px] font-bold leading-[1.2] text-[#13221b] sm:text-[28px]">
                Cocok untuk semua sistem kos.
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-[#475a51]">
                Tinggal pilih aturan listrik dan air yang dipakai di kos Anda tanpa bingung kolom
                yang tidak terpakai.
              </p>
            </div>
            <div className="grid grid-cols-1 border-l border-t border-[#d7e2dc] sm:grid-cols-2 md:col-span-8">
              {UTILITY_MODELS.map((model, idx) => (
                <div
                  key={model}
                  className="border-b border-r border-[#d7e2dc] p-5 sm:p-6"
                >
                  <p className="font-receipt-mono text-xs font-semibold text-[#15803d]">
                    0{idx + 1}
                  </p>
                  <p className="mt-1.5 text-base font-bold text-[#13221b]">{model}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BAGIAN 3: PROBLEMS (5 MASALAH UNIVERSAL) */}
        <section
          className="border-b border-[#d7e2dc] py-12 lg:py-16"
          aria-labelledby="problems-heading"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2
              id="problems-heading"
              className="max-w-md text-[24px] font-bold leading-[1.25] text-[#13221b] sm:text-[28px]"
            >
              {PROBLEMS_SECTION.heading}
            </h2>
            <p className="max-w-md text-[15.5px] font-medium leading-[1.6] text-[#475a51]">
              {PROBLEMS_SECTION.closing}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {mainProblems.map((problem, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#d7e2dc] bg-[#f2f7f4] p-5"
              >
                <span className="font-receipt-mono text-xs font-bold text-[#15803d]">
                  0{idx + 1}
                </span>
                <p className="mt-2 text-[16px] font-semibold leading-[1.55] text-[#13221b]">
                  {problem}
                </p>
              </div>
            ))}
            {fifthProblem ? (
              <div className="rounded-xl border border-[#d7e2dc] bg-[#f2f7f4] p-5 md:col-span-2">
                <span className="font-receipt-mono text-xs font-bold text-[#15803d]">
                  05
                </span>
                <p className="mt-2 text-[16px] font-semibold leading-[1.55] text-[#13221b]">
                  {fifthProblem}
                </p>
              </div>
            ) : null}
          </div>
        </section>

        {/* BAGIAN 4: SOLUTIONS (PENGENALAN PRODUK SPLIT EDITORIAL) */}
        <section
          className="border-b border-[#d7e2dc] py-12 lg:py-16"
          aria-labelledby="solutions-heading"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <h2
                id="solutions-heading"
                className="text-[24px] font-bold leading-[1.25] text-[#13221b] sm:text-[30px]"
              >
                {SOLUTIONS_SECTION.heading}
              </h2>
              <p className="mt-3 text-[16.5px] leading-[1.65] text-[#475a51]">
                {SOLUTIONS_SECTION.description}
              </p>

              <p className="mt-6 text-sm font-bold text-[#13221b]">
                {SOLUTIONS_SECTION.differentiatorsTitle}
              </p>
              <div className="mt-3 divide-y divide-[#d7e2dc] border-y border-[#d7e2dc]">
                {SOLUTIONS_SECTION.differentiators.map((diff, idx) => (
                  <div key={idx} className="py-4">
                    <h3 className="text-base font-bold text-[#13221b]">
                      {idx + 1}. {diff.title}
                    </h3>
                    <p className="mt-1 text-[15px] leading-[1.6] text-[#475a51]">
                      {diff.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <SolutionPhoneVector />
            </div>
          </div>
        </section>

        {/* BAGIAN 5: BENEFIT (7 MANFAAT UTAMA DALAM BAND GELAP KONTRAS) */}
        <section
          className="mt-12 rounded-2xl bg-[#13221b] p-5 text-white sm:p-9 lg:p-12"
          aria-labelledby="benefits-heading"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2
              id="benefits-heading"
              className="max-w-lg text-[24px] font-bold leading-[1.25] text-white sm:text-[30px]"
            >
              {BENEFITS_SECTION.heading}
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#d7e2dc]">
              Dirancang agar pemilik kos cukup cek HP beberapa menit saja setiap minggu.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mainBenefits.map((item) => (
              <div
                key={item.number}
                className="rounded-xl border border-white/15 bg-white/5 p-5"
              >
                <span className="font-receipt-mono inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#15803d] text-xs font-bold text-white">
                  {item.number}
                </span>
                <h3 className="mt-3 text-base font-bold text-white">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#d7e2dc]">
                  {item.detail}
                </p>
              </div>
            ))}
            {seventhBenefit ? (
              <div className="rounded-xl border border-white/15 bg-white/10 p-5 md:col-span-2 lg:col-span-3">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-receipt-mono inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#15803d] text-xs font-bold text-white">
                      {seventhBenefit.number}
                    </span>
                    <h3 className="text-base font-bold text-white">
                      {seventhBenefit.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#d7e2dc]">{seventhBenefit.detail}</p>
                </div>
              </div>
            ) : null}
          </div>
        </section>

        {/* BAGIAN 6: PRATINJAU HASIL NYATA (3 KOLOM) */}
        <section
          id="pratinjau"
          className="border-b border-[#d7e2dc] py-12 lg:py-16"
          aria-labelledby="proof-heading"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2
              id="proof-heading"
              className="max-w-md text-[24px] font-bold leading-[1.25] text-[#13221b] sm:text-[28px]"
            >
              {SOCIAL_PROOF_SECTION.heading}
            </h2>
            <p className="max-w-md text-[15.5px] leading-[1.6] text-[#475a51]">
              {SOCIAL_PROOF_SECTION.intro}
            </p>
          </div>

          <ProofGallery />
        </section>

        {/* BAGIAN 7: BONUS (3 PANDUAN URUS PENGHUNI) */}
        <section
          className="border-b border-[#d7e2dc] py-12 lg:py-16"
          aria-labelledby="bonus-heading"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2
              id="bonus-heading"
              className="max-w-lg text-[24px] font-bold leading-[1.25] text-[#13221b] sm:text-[28px]"
            >
              {BONUSES_SECTION.heading}
            </h2>
            <p className="max-w-md text-[15.5px] leading-[1.6] text-[#475a51]">
              {BONUSES_SECTION.intro}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {BONUSES_SECTION.items.map((bonus) => (
              <div
                key={bonus.slug}
                className="flex flex-col justify-between rounded-xl border border-[#d7e2dc] bg-[#f2f7f4] p-5"
              >
                <div>
                  <span className="font-receipt-mono inline-block rounded bg-[#fef3c7] px-2.5 py-1 text-xs font-bold text-[#92400e]">
                    {bonus.valueLabel}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#13221b]">
                    {bonus.number}. {bonus.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475a51]">
                    {bonus.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BAGIAN 8: PENAWARAN HARGA (3 OPSI CTA), REKAP, & GARANSI */}
        <section
          id="paket-harga"
          className="py-12 lg:py-16"
          aria-labelledby="pricing-heading"
        >
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <h2
              id="pricing-heading"
              className="text-[24px] font-bold leading-[1.25] text-[#13221b] sm:text-[30px]"
            >
              Pilih paket paling nyaman buat Anda
            </h2>
            <p className="text-[15.5px] text-[#475a51]">
              Berlaku untuk <strong className="text-[#13221b]">seluruh kamar kos Anda</strong>.
              Tanpa tambahan biaya per pintu.
            </p>
          </div>

          {/* 3 Opsi CTA */}
          <div className="mt-8 grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl p-6 ${
                  plan.isFeatured
                    ? "border-2 border-[#15803d] bg-[#f2f7f4]"
                    : "border border-[#d7e2dc] bg-white"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-[#13221b]">{plan.name}</h3>
                    {plan.isFeatured ? (
                      <span className="rounded bg-[#15803d] px-2 py-0.5 text-[11px] font-bold text-white">
                        Paling Hemat
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-4 flex flex-wrap items-baseline gap-2">
                    {plan.normalPrice ? (
                      <span className="font-receipt-mono text-sm text-[#475a51] line-through">
                        {formatRupiah(plan.normalPrice)}
                      </span>
                    ) : null}
                    <span className="font-receipt-mono text-2xl font-extrabold text-[#13221b]">
                      {formatRupiah(plan.price)}
                    </span>
                    <span className="text-sm text-[#475a51]">/ {plan.durationLabel}</span>
                  </div>

                  <p className="mt-1.5 text-xs font-semibold text-[#15803d]">
                    {plan.monthlyEquivalent}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#475a51]">
                    {plan.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openCheckout("cta_3_scarcity", plan.id)}
                  className={`mt-6 flex min-h-[48px] w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-bold transition-colors ${
                    plan.isFeatured
                      ? "bg-[#15803d] text-white hover:bg-[#166534]"
                      : "border border-[#15803d] bg-white text-[#15803d] hover:bg-[#f2f7f4]"
                  }`}
                >
                  {plan.buttonLabel}
                </button>
              </div>
            ))}
          </div>

          {/* Rekapitulasi & Garansi 2 Kolom */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12">
            <div className="rounded-xl border border-[#d7e2dc] bg-white p-5 sm:p-6 md:col-span-7">
              <h3 className="text-base font-bold text-[#13221b]">
                Ringkasan yang langsung Anda terima:
              </h3>
              <ul className="mt-3 space-y-2.5">
                {DELIVERABLES_RECAP.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#475a51]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-start gap-3.5 rounded-xl border border-[#15803d]/40 bg-[#f2f7f4] p-5 sm:p-6 md:col-span-5">
              <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#15803d]" />
              <div>
                <h3 className="text-base font-bold text-[#13221b]">{GUARANTEE_COPY.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475a51]">
                  {GUARANTEE_COPY.body}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BAGIAN 9: SCARCITY FOCAL BAND (Gaya Kartu Putih di Tengah Latar Gelap) */}
        <section
          className="rounded-2xl bg-[#13221b] p-5 sm:p-10 lg:p-14"
          aria-labelledby="scarcity-heading"
        >
          <div className="mx-auto max-w-xl rounded-2xl border border-[#d7e2dc] bg-white p-5 sm:p-8">
            <h2
              id="scarcity-heading"
              className="text-center text-[22px] font-bold leading-[1.3] text-[#13221b] sm:text-[26px]"
            >
              Promo Tahunan Rp249.000 hanya untuk {initialPromoStatus.quotaLimit} pemilik kos
              pertama
            </h2>
            <p className="mt-2.5 text-center text-[15px] leading-[1.6] text-[#475a51]">
              Dibatasi {initialPromoStatus.quotaLimit} pendaftar pertama atau hingga waktu habis
              agar tim kami fokus mendampingi lewat WA. Setelah kuota penuh, tarif kembali normal{" "}
              <strong className="text-[#13221b]">Rp299.000/tahun</strong>.
            </p>

            <PromoScarcityBlock
              initialStatus={initialPromoStatus}
              initialNowMs={serverNowMs}
            />

            <div className="mt-6">
              <button
                type="button"
                onClick={() => openCheckout("cta_3_scarcity", "annual")}
                className="flex min-h-[54px] w-full items-center justify-center rounded-xl bg-[#15803d] px-5 py-4 text-base font-bold text-white transition-colors hover:bg-[#166534]"
              >
                Ambil Promo Sekarang
              </button>
              <p className="mt-2.5 text-center text-xs leading-relaxed text-[#475a51]">
                Bayar aman via QRIS (m-banking, GoPay, OVO, DANA). Akses langsung aktif dan bonus
                siap diunduh.
              </p>

              <div className="mt-4 text-center">
                <a
                  href={waCsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackMetaEvent("Contact", {
                      source: "scarcity_wa_cs",
                      variant,
                    })
                  }
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#d7e2dc] bg-[#f2f7f4] px-4 py-2.5 text-sm font-semibold text-[#13221b] hover:bg-[#d7e2dc]"
                >
                  <MessageCircle className="h-4 w-4 text-[#15803d]" />
                  Tanya Dulu ke WhatsApp CS Kami
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* BAGIAN TAMBAHAN: FAQ SPLIT EDITORIAL */}
        <section
          className="border-b border-[#d7e2dc] py-12 lg:py-16"
          aria-labelledby="faq-heading"
        >
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2
                id="faq-heading"
                className="text-[24px] font-bold leading-[1.25] text-[#13221b] sm:text-[28px]"
              >
                Masih ragu? Cek jawaban singkatnya.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475a51]">
                Kalau pertanyaan Anda belum terjawab di sebelah kanan, tim kami siap bantu lewat
                WhatsApp.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5 text-sm">
                <a
                  href="#paket-harga"
                  className="rounded-xl bg-[#15803d] px-4 py-2.5 font-bold text-white transition-colors hover:bg-[#166534]"
                >
                  Lihat Pilihan Paket
                </a>
                <a
                  href={waCsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackMetaEvent("Contact", {
                      source: "faq_wa_cs",
                      variant,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#d7e2dc] bg-white px-4 py-2.5 font-semibold text-[#13221b] hover:bg-[#f2f7f4]"
                >
                  <MessageCircle className="h-4 w-4 text-[#15803d]" />
                  Tanya WhatsApp
                </a>
              </div>
            </div>

            <div className="md:col-span-8">
              <FaqAccordion />
            </div>
          </div>
        </section>

        <footer className="flex flex-col items-center justify-between gap-2 pt-8 text-xs text-[#475a51] sm:flex-row">
          <span className="font-bold text-[#13221b]">{BRAND_NAME}</span>
          <span>
            BantuKos &copy; {new Date(serverNowMs).getFullYear()} | Catatan Sewa & Kas Kos dari HP
          </span>
        </footer>
      </main>

      <CheckoutModal
        isOpen={modalOpen}
        initialPlan={modalPlan}
        ctaPosition={modalCtaPos}
        variant={variant}
        promoActive={initialPromoStatus.promoActive}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
