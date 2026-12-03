import type { OrderRecord } from "./promo-store";

export interface MayarPaymentResult {
  mode: "mayar" | "simulation";
  checkoutUrl: string;
  mayarPaymentId?: string;
}

export async function createMayarQrisPayment(
  order: OrderRecord,
  siteUrl: string
): Promise<MayarPaymentResult> {
  const apiKey = process.env.MAYAR_API_KEY?.trim();
  const baseUrl = (process.env.MAYAR_BASE_URL || "https://api.mayar.id/hl/v1").replace(
    /\/+$/,
    ""
  );

  if (!apiKey) {
    // Mode simulasi lokal ketika kunci API Mayar belum diisi di .env.local
    return {
      mode: "simulation",
      checkoutUrl: `${siteUrl}/api/checkout/simulasi?order=${encodeURIComponent(order.id)}`,
    };
  }

  const planLabel =
    order.plan === "monthly"
      ? "Paket 1 Bulan"
      : order.plan === "semiannual"
        ? "Paket 6 Bulan"
        : "Paket 1 Tahun";

  const redirectUrl = `${siteUrl}/terima-kasih?order=${encodeURIComponent(order.id)}`;

  const response = await fetch(`${baseUrl}/payment/create`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: order.name,
      email: order.email,
      amount: order.amount,
      mobile: order.whatsapp,
      redirectUrl,
      description: `BantuKos ${planLabel} (${order.id})`,
      expiredAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Mayar API error (${response.status}): ${errorText}`);
  }

  const payload = (await response.json()) as {
    data?: { id?: string; link?: string };
  };

  if (!payload.data?.link) {
    throw new Error("Mayar API tidak mengembalikan tautan pembayaran.");
  }

  return {
    mode: "mayar",
    checkoutUrl: payload.data.link,
    mayarPaymentId: payload.data.id,
  };
}
