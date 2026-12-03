import { NextRequest, NextResponse } from "next/server";
import type { CtaPosition, PlanId, VariantId } from "@/lib/content";
import { createMayarQrisPayment } from "@/lib/mayar";
import { sendMetaCapiEvent } from "@/lib/meta-capi";
import { attachMayarPaymentId, createOrder } from "@/lib/promo-store";

function resolveSiteUrl(req: NextRequest): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/+$/, "");
  const proto = req.headers.get("x-forwarded-proto") || "http";
  const host = req.headers.get("host") || "localhost:3000";
  return `${proto}://${host}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      name?: string;
      whatsapp?: string;
      email?: string;
      plan?: PlanId;
      variant?: VariantId;
      ctaPosition?: CtaPosition;
      eventId?: string;
      eventSourceUrl?: string;
    };

    const name = (body.name || "").trim();
    const whatsapp = (body.whatsapp || "").trim();
    const email = (body.email || "").trim();
    const plan: PlanId =
      body.plan === "monthly" || body.plan === "semiannual" || body.plan === "annual"
        ? body.plan
        : "annual";
    const variant: VariantId = body.variant === "b" ? "b" : "a";
    const ctaPosition: CtaPosition = body.ctaPosition || "cta_1_hero";

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Nama lengkap wajib diisi minimal 2 huruf." },
        { status: 400 }
      );
    }
    if (whatsapp.replace(/\D/g, "").length < 9) {
      return NextResponse.json(
        { error: "Nomor WhatsApp aktif tidak valid." },
        { status: 400 }
      );
    }
    if (!email.includes("@") || !email.includes(".")) {
      return NextResponse.json(
        { error: "Alamat email tidak valid." },
        { status: 400 }
      );
    }

    const order = createOrder({
      name,
      whatsapp,
      email,
      plan,
      variant,
      ctaPosition,
    });

    const siteUrl = resolveSiteUrl(req);
    const payment = await createMayarQrisPayment(order, siteUrl);

    if (payment.mayarPaymentId) {
      attachMayarPaymentId(order.id, payment.mayarPaymentId);
    }

    await sendMetaCapiEvent({
      eventName: "InitiateCheckout",
      eventId: body.eventId || `ic_${order.id}`,
      email: order.email,
      phone: order.whatsapp,
      value: order.amount,
      currency: "IDR",
      eventSourceUrl: body.eventSourceUrl || siteUrl,
      clientIp: req.headers.get("x-forwarded-for") || undefined,
      userAgent: req.headers.get("user-agent") || undefined,
      customData: {
        order_id: order.id,
        plan: order.plan,
        variant: order.variant,
        cta_position: order.ctaPosition,
      },
    });

    return NextResponse.json({
      orderId: order.id,
      mode: payment.mode,
      checkoutUrl: payment.checkoutUrl,
    });
  } catch (err) {
    console.error("[Checkout API Error]", err);
    return NextResponse.json(
      { error: "Gagal memproses pendaftaran pembayaran. Coba ulangi beberapa saat lagi." },
      { status: 500 }
    );
  }
}
