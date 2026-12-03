import { NextRequest, NextResponse } from "next/server";
import { verifyWhatsappAndPin } from "@/lib/promo-store";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { whatsapp?: string; pin?: string };
    const whatsapp = (body.whatsapp || "").trim();
    const pin = (body.pin || "").trim();

    if (whatsapp.replace(/\D/g, "").length < 9 || !/^\d{6}$/.test(pin)) {
      return NextResponse.json(
        { error: "Masukkan Nomor WhatsApp aktif dan PIN 6 angka dengan benar." },
        { status: 400 }
      );
    }

    const account = verifyWhatsappAndPin(whatsapp, pin);
    if (!account) {
      return NextResponse.json(
        { error: "Nomor WhatsApp atau PIN 6 angka belum cocok." },
        { status: 401 }
      );
    }

    return NextResponse.json({
      ok: true,
      name: account.name,
      whatsapp: account.whatsapp,
      plan: account.plan,
      activeUntil: account.activeUntil,
    });
  } catch {
    return NextResponse.json({ error: "Gagal memproses masuk akun." }, { status: 500 });
  }
}
