import { NextRequest, NextResponse } from "next/server";
import { consumeMagicToken, issueMagicTokenByEmail } from "@/lib/promo-store";

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token") || "";
  if (!token) {
    return NextResponse.redirect(new URL("/masuk?magic=invalid", req.url));
  }

  const account = consumeMagicToken(token);
  if (!account) {
    return NextResponse.redirect(new URL("/masuk?magic=expired", req.url));
  }

  return NextResponse.redirect(
    new URL(
      `/masuk?magic=ok&nama=${encodeURIComponent(account.name)}&wa=${encodeURIComponent(account.whatsapp)}`,
      req.url
    )
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { email?: string };
    const email = (body.email || "").trim().toLowerCase();
    if (!email.includes("@")) {
      return NextResponse.json(
        { error: "Masukkan alamat email yang terdaftar saat pembayaran." },
        { status: 400 }
      );
    }

    const record = issueMagicTokenByEmail(email);
    const proto = req.headers.get("x-forwarded-proto") || "http";
    const host = req.headers.get("host") || "localhost:3000";
    const siteUrl = `${proto}://${host}`;

    if (record) {
      const apiKey = process.env.RESEND_API_KEY?.trim();
      const magicUrl = `${siteUrl}/api/auth/magic?token=${encodeURIComponent(record.token)}`;
      if (apiKey) {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM_EMAIL || "BantuKos <halo@bantukos.example>",
            to: [record.email],
            subject: "Tautan Masuk Sekali Klik BantuKos",
            html: `<p>Klik tautan berikut untuk langsung masuk ke BantuKos (berlaku 15 menit): <a href="${magicUrl}">${magicUrl}</a></p>`,
          }),
        });
      } else {
        console.info("[BantuKos Dev Magic Link]", magicUrl);
      }
    }

    return NextResponse.json({
      ok: true,
      message:
        "Jika email terdaftar, tautan masuk sekali klik telah dikirim ke kotak masuk Anda.",
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal mengirim tautan masuk." },
      { status: 500 }
    );
  }
}
