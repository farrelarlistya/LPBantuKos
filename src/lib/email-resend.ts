export async function sendPurchaseConfirmationEmail(input: {
  to: string;
  name: string;
  orderId: string;
  planLabel: string;
  magicLinkUrl: string;
  includesBonus: boolean;
  siteUrl: string;
}): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.RESEND_FROM_EMAIL || "BantuKos <halo@bantukos.example>";

  if (!apiKey) {
    console.info("[BantuKos Dev Email]", {
      to: input.to,
      orderId: input.orderId,
      magicLinkUrl: input.magicLinkUrl,
      includesBonus: input.includesBonus,
    });
    return;
  }

  const bonusSection = input.includesBonus
    ? `
      <p><strong>3 Panduan Bonus Siap Pakai Anda:</strong></p>
      <ul>
        <li><a href="${input.siteUrl}/api/bonus/checklist-serah-terima-kamar?order=${encodeURIComponent(input.orderId)}">Checklist Serah Terima Kamar Anti Debat Deposit</a></li>
        <li><a href="${input.siteUrl}/api/bonus/tata-tertib-perjanjian-kos?order=${encodeURIComponent(input.orderId)}">Draf Tata Tertib dan Perjanjian Sewa Kos 1 Halaman</a></li>
        <li><a href="${input.siteUrl}/api/bonus/panduan-cas-elektronik-penyesuaian-sewa?order=${encodeURIComponent(input.orderId)}">Panduan Hitung Cas Elektronik dan Penyesuaian Tarif Sewa</a></li>
      </ul>
    `
    : "";

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [input.to],
        subject: `Akses BantuKos Anda Aktif (${input.orderId})`,
        html: `
          <div style="font-family: sans-serif; color: #13221B; line-height: 1.6; max-width: 560px;">
            <h2>Halo ${input.name}, terima kasih sudah bergabung di BantuKos</h2>
            <p>Pembayaran untuk <strong>${input.planLabel}</strong> telah kami terima (Kode Pesanan: ${input.orderId}).</p>
            <p>Klik tautan di bawah ini untuk langsung masuk dan mengatur PIN 6 angka pribadi Anda:</p>
            <p><a href="${input.magicLinkUrl}" style="display:inline-block;padding:12px 20px;background:#15803D;color:#ffffff;text-decoration:none;border-radius:8px;font-weight:bold;">Masuk ke BantuKos Sekarang</a></p>
            ${bonusSection}
            <p style="font-size: 13px; color: #475A51;">Simpan Nomor WhatsApp yang Anda daftarkan beserta PIN 6 angka untuk masuk dari HP mana saja.</p>
          </div>
        `,
      }),
    });
  } catch {
    // Non-blocking email notification
  }
}
