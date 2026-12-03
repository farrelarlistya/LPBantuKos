import { NextRequest, NextResponse } from "next/server";
import { sendPurchaseConfirmationEmail } from "@/lib/email-resend";
import { sendMetaCapiEvent } from "@/lib/meta-capi";
import { markOrderPaid } from "@/lib/promo-store";

export async function GET(req: NextRequest) {
  // Hanya tersedia saat MAYAR_API_KEY belum dikonfigurasi (pengujian lokal)
  if (process.env.MAYAR_API_KEY?.trim()) {
    return NextResponse.json(
      { error: "Simulasi dinonaktifkan saat kunci produksi Mayar aktif." },
      { status: 403 }
    );
  }

  const orderId = req.nextUrl.searchParams.get("order") || "";
  if (!orderId) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  const { order, magicToken, alreadyPaid } = markOrderPaid(orderId);
  if (!order) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  const proto = req.headers.get("x-forwarded-proto") || "http";
  const host = req.headers.get("host") || "localhost:3000";
  const siteUrl = `${proto}://${host}`;

  if (!alreadyPaid) {
    await sendMetaCapiEvent({
      eventName: "Purchase",
      eventId: `pur_${order.id}`,
      email: order.email,
      phone: order.whatsapp,
      value: order.amount,
      currency: "IDR",
      eventSourceUrl: `${siteUrl}/terima-kasih`,
      clientIp: req.headers.get("x-forwarded-for") || undefined,
      userAgent: req.headers.get("user-agent") || undefined,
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
  }

  return NextResponse.redirect(
    new URL(`/terima-kasih?order=${encodeURIComponent(order.id)}&simulasi=1`, req.url)
  );
}
