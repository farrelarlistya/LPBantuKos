import { NextRequest, NextResponse } from "next/server";
import { getOrder, setAccountPin } from "@/lib/promo-store";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { orderId?: string; pin?: string };
    const orderId = (body.orderId || "").trim();
    const pin = (body.pin || "").trim();

    if (!orderId) {
      return NextResponse.json({ error: "Kode pesanan tidak ditemukan." }, { status: 400 });
    }
    if (!/^\d{6}$/.test(pin)) {
      return NextResponse.json(
        { error: "PIN harus terdiri dari tepat 6 angka." },
        { status: 400 }
      );
    }

    const { order } = getOrder(orderId);
    if (!order || order.status !== "paid") {
      return NextResponse.json(
        { error: "Pesanan belum lunas atau tidak valid." },
        { status: 403 }
      );
    }

    const updated = setAccountPin(order.whatsapp, pin);
    if (!updated) {
      return NextResponse.json({ error: "Akun tidak ditemukan." }, { status: 404 });
    }

    return NextResponse.json({
      ok: true,
      whatsapp: updated.whatsapp,
      message: "PIN 6 angka berhasil disimpan.",
    });
  } catch {
    return NextResponse.json({ error: "Gagal menyimpan PIN." }, { status: 500 });
  }
}
