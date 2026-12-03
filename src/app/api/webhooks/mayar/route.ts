import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { sendPurchaseConfirmationEmail } from "@/lib/email-resend";
import { sendMetaCapiEvent } from "@/lib/meta-capi";
import { findOrderByMayarId, markOrderPaid } from "@/lib/promo-store";

function safeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function POST(req: NextRequest) {
  try {
    const secret = process.env.MAYAR_WEBHOOK_SECRET?.trim();
    if (secret) {
      const incomingToken =
        req.headers.get("x-callback-token") ||
        req.headers.get("x-mayar-signature") ||
        "";
      if (!incomingToken || !safeCompare(incomingToken, secret)) {
        return NextResponse.json({ error: "Unauthorized webhook" }, { status: 401 });
      }
    }

    const payload = (await req.json()) as {
      event?: string;
      data?: {
        id?: string;
        status?: string;
        productDescription?: string;
        description?: string;
      };
    };

    const eventName = (payload.event || "").toLowerCase();
    const statusText = (payload.data?.status || "").toLowerCase();
    const isPaidEvent =
      eventName === "payment.received" ||
      statusText === "paid" ||
      statusText === "success";

    if (!isPaidEvent) {
      return NextResponse.json({ received: true, ignored: true });
    }

    let orderId: string | null = null;
    const desc =
      payload.data?.productDescription || payload.data?.description || "";
    const match = desc.match(/BK-[A-Z0-9-]+/);
    if (match) {
      orderId = match[0];
    } else if (payload.data?.id) {
      const found = findOrderByMayarId(payload.data.id);
      if (found) orderId = found.id;
    }

    if (!orderId) {
      return NextResponse.json({ received: true, orderNotFound: true });
    }

    const { order, magicToken, alreadyPaid } = markOrderPaid(orderId);
    if (!order || alreadyPaid) {
      return NextResponse.json({ received: true, alreadyPaid });
    }

    const siteUrl = (
      process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
    ).replace(/\/+$/, "");

    await sendMetaCapiEvent({
      eventName: "Purchase",
      eventId: `pur_${order.id}`,
      email: order.email,
      phone: order.whatsapp,
      value: order.amount,
      currency: "IDR",
      eventSourceUrl: `${siteUrl}/terima-kasih`,
      customData: {
        order_id: order.id,
        plan: order.plan,
        variant: order.variant,
      },
    });

    if (magicToken) {
      const planLabel =
        order.plan === "monthly"
          ? "Paket 1 Bulan"
          : order.plan === "semiannual"
            ? "Paket 6 Bulan"
            : "Paket 1 Tahun";
      await sendPurchaseConfirmationEmail({
        to: order.email,
        name: order.name,
        orderId: order.id,
        planLabel,
        magicLinkUrl: `${siteUrl}/api/auth/magic?token=${encodeURIComponent(magicToken.token)}`,
        includesBonus: order.plan !== "monthly",
        siteUrl,
      });
    }

    return NextResponse.json({ received: true, orderId: order.id, status: "paid" });
  } catch (err) {
    console.error("[Mayar Webhook Error]", err);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
