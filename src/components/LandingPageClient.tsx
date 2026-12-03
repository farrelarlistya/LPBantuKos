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
}

export function LandingPageClient({
  variant,
  initialPromoStatus,
  whatsappCs,
  hasDemoVideo,
}: Props) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPlan, setModalPlan] = useState<PlanId>("annual");
  const [modalCtaPos, setModalCtaPos] = useState<CtaPosition>("cta_1_hero");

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

  return (
    <main className="mx-auto w-full max-w-[640px] px-4 py-8 sm:px-6 sm:py-12">
      {/* BAGIAN 1: HEADLINE & SUBHEADLINE */}
      <section aria-labelledby="hero-heading">
        <h1
          id="hero-heading"
          className="text-[28px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#13221b] sm:text-[34px]"
        >
          {activeHeadline.headline}
        </h1>
        <p className="mt-4 text-[17px] leading-[1.65] text-[#475a51]">
          {activeHeadline.subheadline}
        </p>
      </section>

      {/* BAGIAN 2: VIDEO OPENING & TITIK CTA 1 */}
      <section className="mt-6" aria-label="Video demo dan pilihan mulai">
        <HeroDemoPlayer hasDemoVideo={hasDemoVideo} />

        <p className="mt-5 text-[16.5px] leading-[1.65] text-[#13221b]">
          {HERO_MICRO_COPY}
        </p>

        <div className="mt-4 rounded-xl border border-[#d7e2dc] bg-[#f2f7f4] p-3.5">
          <p className="text-xs font-semibold text-[#475a51]">
            Bisa diatur mengikuti sistem kos Anda:
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {UTILITY_MODELS.map((model) => (
              <span
                key={model}
                className="rounded-lg border border-[#d7e2dc] bg-white px-2.5 py-1 text-xs font-semibold text-[#13221b]"
              >
                {model}
              </span>
            ))}
          </div>
        </div>

        {/* Titik CTA 1 (Hero Section) */}
        <div className="mt-5">
          <button
            type="button"
            onClick={() => openCheckout("cta_1_hero", "annual")}
            className="flex min-h-[52px] w-full items-center justify-center rounded-xl bg-[#15803d] px-5 py-3.5 text-base font-bold text-white transition-colors hover:bg-[#166534]"
          >
            Mulai Pakai Sekarang
          </button>
          <p className="mt-2 text-center text-xs leading-relaxed text-[#475a51]">
            Pilihan paket mulai Rp35.000/bulan atau Paket Tahunan Promo{" "}
            {initialPromoStatus.promoActive ? "Rp249.000/tahun" : "Rp299.000/tahun"} via QRIS
            (normal Rp299.000/tahun). Langsung aktif beserta garansi 7 hari.
          </p>
        </div>
      </section>

      {/* BAGIAN 3: PROBLEMS (5 MASALAH UNIVERSAL) */}
      <section
        className="mt-12 rounded-2xl border border-[#d7e2dc] bg-[#f2f7f4] p-5 sm:p-6"
        aria-labelledby="problems-heading"
      >
        <h2
          id="problems-heading"
          className="text-[22px] font-bold leading-[1.3] text-[#13221b] sm:text-[24px]"
        >
          {PROBLEMS_SECTION.heading}
        </h2>

        <ol className="mt-5 space-y-3 border-l-2 border-[#15803d] pl-4">
          {PROBLEMS_SECTION.items.map((problem, idx) => (
            <li
              key={idx}
              className="text-[16px] leading-[1.6] text-[#13221b]"
            >
              <span className="font-bold text-[#15803d]">{idx + 1}. </span>
              {problem}
            </li>
          ))}
        </ol>

        <p className="mt-5 border-t border-[#d7e2dc] pt-4 text-[16px] font-medium leading-[1.6] text-[#475a51]">
          {PROBLEMS_SECTION.closing}
        </p>
      </section>

      {/* BAGIAN 4: SOLUTIONS (PENGENALAN PRODUK) */}
      <section className="mt-12" aria-labelledby="solutions-heading">
        <h2
          id="solutions-heading"
          className="text-[23px] font-bold leading-[1.3] text-[#13221b] sm:text-[26px]"
        >
          {SOLUTIONS_SECTION.heading}
        </h2>
        <p className="mt-3 text-[16.5px] leading-[1.65] text-[#475a51]">
          {SOLUTIONS_SECTION.description}
        </p>

        <div className="mt-5">
          <SolutionPhoneVector />
        </div>

        <p className="mt-6 text-[16.5px] font-semibold text-[#13221b]">
          {SOLUTIONS_SECTION.differentiatorsTitle}
        </p>
        <div className="mt-3 divide-y divide-[#d7e2dc] border-y border-[#d7e2dc]">
          {SOLUTIONS_SECTION.differentiators.map((diff, idx) => (
            <div key={idx} className="py-4">
              <h3 className="text-base font-bold text-[#13221b]">
                {idx + 1}. {diff.title}
              </h3>
              <p className="mt-1.5 text-[15.5px] leading-[1.6] text-[#475a51]">
                {diff.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* BAGIAN 5: BENEFIT (7 MANFAAT UTAMA + AFTER-SALES) & TITIK CTA 2 */}
      <section className="mt-12" aria-labelledby="benefits-heading">
        <h2
          id="benefits-heading"
          className="text-[23px] font-bold leading-[1.3] text-[#13221b] sm:text-[26px]"
        >
          {BENEFITS_SECTION.heading}
        </h2>

        <div className="mt-6 space-y-5">
          {BENEFITS_SECTION.items.map((item) => (
            <div
              key={item.number}
              className="border-b border-[#d7e2dc] pb-5 last:border-b-0 last:pb-0"
            >
              <h3 className="text-[17px] font-bold text-[#13221b]">
                <span className="mr-1.5 text-[#15803d]">{item.number}.</span>
                {item.title}
              </h3>
              <p className="mt-1.5 text-[16px] leading-[1.65] text-[#475a51]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Titik CTA 2 (Setelah Rincian Manfaat) */}
        <div className="mt-7">
          <button
            type="button"
            onClick={() => openCheckout("cta_2_benefit", "annual")}
            className="flex min-h-[52px] w-full items-center justify-center rounded-xl bg-[#15803d] px-5 py-3.5 text-base font-bold text-white transition-colors hover:bg-[#166534]"
          >
            Amankan Akses Sekarang
          </button>
          <p className="mt-2 text-center text-xs text-[#475a51]">
            Tersedia paket bulanan, 6 bulan, hingga paket tahunan hemat untuk seluruh kamar kos
            Anda. Langsung aktif setelah bayar QRIS.
          </p>
        </div>
      </section>

      {/* BAGIAN 6: SOCIAL PROOF (BUKTI NYATA PRODUK) */}
      <section className="mt-12" aria-labelledby="proof-heading">
        <h2
          id="proof-heading"
          className="text-[23px] font-bold leading-[1.3] text-[#13221b] sm:text-[26px]"
        >
          {SOCIAL_PROOF_SECTION.heading}
        </h2>
        <p className="mt-3 text-[16px] leading-[1.65] text-[#475a51]">
          {SOCIAL_PROOF_SECTION.intro}
        </p>

        <ProofGallery />
      </section>

      {/* BAGIAN 7: BONUS (3 PANDUAN RELEVAN BERNILAI TERUKUR) */}
      <section
        className="mt-12 rounded-2xl border border-[#d7e2dc] bg-[#f2f7f4] p-5 sm:p-6"
        aria-labelledby="bonus-heading"
      >
        <h2
          id="bonus-heading"
          className="text-[22px] font-bold leading-[1.3] text-[#13221b] sm:text-[24px]"
        >
          {BONUSES_SECTION.heading}
        </h2>
        <p className="mt-3 text-[15.5px] leading-[1.6] text-[#475a51]">
          {BONUSES_SECTION.intro}
        </p>

        <div className="mt-5 divide-y divide-[#d7e2dc] rounded-xl border border-[#d7e2dc] bg-white">
          {BONUSES_SECTION.items.map((bonus) => (
            <div key={bonus.slug} className="p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-bold text-[#13221b]">
                  {bonus.number}. {bonus.title}
                </h3>
                <span className="font-receipt-mono rounded bg-[#fef3c7] px-2 py-0.5 text-xs font-bold text-[#92400e]">
                  {bonus.valueLabel}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475a51]">
                {bonus.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* BAGIAN 8: PENAWARAN HARGA 3 PERIODE, REKAP, & GARANSI */}
      <section className="mt-12" aria-labelledby="pricing-heading">
        <h2
          id="pricing-heading"
          className="text-[23px] font-bold leading-[1.3] text-[#13221b] sm:text-[26px]"
        >
          Pilih paket yang paling sesuai dengan kenyamanan Anda
        </h2>
        <p className="mt-3 text-[16px] leading-[1.65] text-[#475a51]">
          Bandingkan dengan kerugian jika satu kamar saja terlewat ditagih atau satu kali uang
          perbaikan kos tercampur uang belanja tanpa tercatat. Semua pilihan paket di bawah berlaku
          untuk <strong className="text-[#13221b]">seluruh kamar kos Anda</strong>, tanpa tambahan
          biaya per pintu.
        </p>

        <div className="mt-6 space-y-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-2xl p-5 ${
                plan.isFeatured
                  ? "border-2 border-[#15803d] bg-[#f2f7f4]"
                  : "border border-[#d7e2dc] bg-white"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-[#13221b]">{plan.name}</h3>
                {plan.isFeatured ? (
                  <span className="rounded bg-[#15803d] px-2.5 py-1 text-xs font-bold text-white">
                    Paling Hemat & Pilihan Utama
                  </span>
                ) : null}
              </div>

              <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
                {plan.normalPrice ? (
                  <span className="font-receipt-mono text-base text-[#475a51] line-through">
                    {formatRupiah(plan.normalPrice)}
                  </span>
                ) : null}
                <span className="font-receipt-mono text-2xl font-extrabold text-[#13221b]">
                  {formatRupiah(plan.price)}
                </span>
                <span className="text-sm text-[#475a51]">/ {plan.durationLabel}</span>
              </div>

              <p className="mt-1 text-xs font-semibold text-[#15803d]">
                {plan.monthlyEquivalent}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#475a51]">{plan.summary}</p>

              <button
                type="button"
                onClick={() => openCheckout("cta_3_scarcity", plan.id)}
                className={`mt-4 flex min-h-[46px] w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                  plan.isFeatured
                    ? "bg-[#15803d] text-white hover:bg-[#166534]"
                    : "border border-[#15803d] bg-white text-[#15803d] hover:bg-[#f2f7f4]"
                }`}
              >
                Pilih {plan.name} Sekarang
              </button>
            </div>
          ))}
        </div>

        {/* Rekapitulasi total yang didapat */}
        <div className="mt-6 rounded-xl border border-[#d7e2dc] bg-white p-5">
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

        {/* Garansi 7 Hari */}
        <div className="mt-5 flex items-start gap-3.5 rounded-xl border border-[#15803d]/40 bg-[#f2f7f4] p-5">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#15803d]" />
          <div>
            <h3 className="text-base font-bold text-[#13221b]">{GUARANTEE_COPY.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-[#475a51]">
              {GUARANTEE_COPY.body}
            </p>
          </div>
        </div>
      </section>

      {/* BAGIAN 9: SCARCITY & URGENCY + TITIK CTA 3 */}
      <section
        className="mt-12 rounded-2xl border border-[#d7e2dc] bg-[#f2f7f4] p-5 sm:p-6"
        aria-labelledby="scarcity-heading"
      >
        <h2
          id="scarcity-heading"
          className="text-[22px] font-bold leading-[1.3] text-[#13221b] sm:text-[24px]"
        >
          Kuota Promo Paket Tahunan Rp249.000 Dibatasi untuk {initialPromoStatus.quotaLimit}{" "}
          Pemilik Kos Pertama
        </h2>
        <p className="mt-3 text-[15.5px] leading-[1.65] text-[#475a51]">
          Harga pembukaan Paket Tahunan <strong className="text-[#13221b]">Rp249.000/tahun</strong>{" "}
          di atas kami batasi hanya untuk{" "}
          <strong className="text-[#13221b]">
            {initialPromoStatus.quotaLimit} pemilik kos pendaftar pertama
          </strong>{" "}
          pada gelombang peluncuran ini, atau hingga hitungan mundur di bawah berakhir.
        </p>
        <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[#475a51]">
          Pembatasan ini kami lakukan agar tim kami bisa mendampingi setiap pemilik kos yang baru
          mendaftar lewat WhatsApp dengan fokus dan cepat. Begitu kuota{" "}
          {initialPromoStatus.quotaLimit} orang terpenuhi atau waktu habis, tarif Paket Tahunan
          kembali ke harga normal Rp299.000/tahun.
        </p>

        <PromoScarcityBlock initialStatus={initialPromoStatus} />

        {/* Titik CTA 3 (Akhir Penawaran) */}
        <div className="mt-6">
          <button
            type="button"
            onClick={() => openCheckout("cta_3_scarcity", "annual")}
            className="flex min-h-[54px] w-full items-center justify-center rounded-xl bg-[#15803d] px-5 py-4 text-base font-bold text-white transition-colors hover:bg-[#166534]"
          >
            Ambil Promo Sekarang
          </button>
          <p className="mt-3 text-center text-xs leading-relaxed text-[#475a51]">
            Untuk mendaftar, klik tombol di atas agar langsung terhubung ke halaman pembayaran QRIS
            yang mendukung seluruh aplikasi m-banking, GoPay, OVO, dan DANA. Begitu pembayaran
            berhasil, akses aplikasi langsung aktif seketika dan file bonus siap langsung diunduh.
            Jika ingin bertanya lebih dulu sebelum membayar, hubungi WhatsApp Customer Service ramah
            kami lewat tautan di bawah tombol ini.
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
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#d7e2dc] bg-white px-4 py-2.5 text-sm font-semibold text-[#13221b] hover:bg-[#f2f7f4]"
            >
              <MessageCircle className="h-4 w-4 text-[#15803d]" />
              Tanya Dulu ke WhatsApp CS Kami
            </a>
          </div>
        </div>
      </section>

      {/* BAGIAN TAMBAHAN: FAQ PENUTUP KERAGUAN */}
      <section className="mt-12" aria-labelledby="faq-heading">
        <h2
          id="faq-heading"
          className="text-[22px] font-bold leading-[1.3] text-[#13221b] sm:text-[24px]"
        >
          Masih ada pertanyaan sebelum mencoba? Berikut jawaban singkatnya:
        </h2>

        <FaqAccordion />

        <div className="mt-6">
          <button
            type="button"
            onClick={() => openCheckout("cta_4_faq", "annual")}
            className="flex min-h-[52px] w-full items-center justify-center rounded-xl bg-[#15803d] px-5 py-3.5 text-base font-bold text-white transition-colors hover:bg-[#166534]"
          >
            Mulai Pakai Sekarang
          </button>
          <p className="mt-2 text-center text-xs text-[#475a51]">
            Pembayaran aman lewat QRIS, langsung aktif, garansi 7 hari uang kembali.
          </p>
        </div>
      </section>

      <footer className="mt-12 border-t border-[#d7e2dc] pt-6 text-center text-xs text-[#475a51]">
        BantuKos &copy; {new Date().getFullYear()}
      </footer>

      <CheckoutModal
        isOpen={modalOpen}
        initialPlan={modalPlan}
        ctaPosition={modalCtaPos}
        variant={variant}
        promoActive={initialPromoStatus.promoActive}
        onClose={() => setModalOpen(false)}
      />
    </main>
  );
}
