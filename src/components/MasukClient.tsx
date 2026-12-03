"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Mail, MessageCircle } from "lucide-react";
import { BRAND_NAME } from "@/lib/content";

interface Props {
  magicStatus?: string;
  magicName?: string;
  magicWa?: string;
  whatsappCs: string;
}

export function MasukClient({
  magicStatus,
  magicName,
  magicWa,
  whatsappCs,
}: Props) {
  const [whatsapp, setWhatsapp] = useState(magicWa || "");
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loggedUser, setLoggedUser] = useState<{
    name: string;
    whatsapp: string;
    plan: string;
    activeUntil: string;
  } | null>(
    magicStatus === "ok" && magicName && magicWa
      ? {
          name: magicName,
          whatsapp: magicWa,
          plan: "Terverifikasi lewat tautan masuk",
          activeUntil: "",
        }
      : null
  );

  const [showMagicForm, setShowMagicForm] = useState(false);
  const [emailRecovery, setEmailRecovery] = useState("");
  const [magicMsg, setMagicMsg] = useState<string | null>(null);

  async function handlePinLogin(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ whatsapp, pin }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        name?: string;
        whatsapp?: string;
        plan?: string;
        activeUntil?: string;
      };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Gagal masuk ke akun.");
      }
      setLoggedUser({
        name: data.name || "Pemilik Kos",
        whatsapp: data.whatsapp || whatsapp,
        plan: data.plan || "aktif",
        activeUntil: data.activeUntil || "",
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Gagal masuk ke akun.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSendMagic(e: React.FormEvent) {
    e.preventDefault();
    setMagicMsg(null);
    const res = await fetch("/api/auth/magic", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: emailRecovery }),
    });
    const data = (await res.json()) as { message?: string; error?: string };
    setMagicMsg(data.message || data.error || "Permintaan diproses.");
  }

  const waResetHref = `https://wa.me/${whatsappCs}?text=${encodeURIComponent(
    `Halo admin ${BRAND_NAME}, saya lupa PIN 6 angka untuk akun WhatsApp ${whatsapp || "(isi nomor Anda)"}. Mohon bantuannya ya.`
  )}`;

  if (loggedUser) {
    return (
      <div className="rounded-2xl border border-[#15803d]/40 bg-[#f2f7f4] p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#15803d]" />
          <div>
            <h1 className="text-xl font-extrabold text-[#13221b]">
              Halo, {loggedUser.name}
            </h1>
            <p className="mt-1 text-sm text-[#475a51]">
              Akun WhatsApp <span className="font-receipt-mono">{loggedUser.whatsapp}</span>{" "}
              terverifikasi aktif ({loggedUser.plan}).
            </p>
            {loggedUser.activeUntil ? (
              <p className="mt-1 text-xs text-[#475a51]">
                Aktif sampai: {new Date(loggedUser.activeUntil).toLocaleDateString("id-ID")}
              </p>
            ) : null}
          </div>
        </div>
        <div className="mt-5 rounded-xl border border-[#d7e2dc] bg-white p-4 text-sm text-[#475a51]">
          Halaman ini adalah gerbang autentikasi BantuKos (Nomor WhatsApp + PIN 6 angka). Modul
          dashboard pencatatan kamar kos MVP akan langsung terpasang setelah tahap pembuatan fitur
          inti selesai.
        </div>
        <Link
          href="/"
          className="mt-4 inline-flex text-sm font-semibold text-[#15803d] hover:underline"
        >
          Kembali ke halaman depan
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#d7e2dc] bg-white p-6">
        <h1 className="text-2xl font-extrabold text-[#13221b]">Masuk ke {BRAND_NAME}</h1>
        <p className="mt-1 text-sm text-[#475a51]">
          Masukkan Nomor WhatsApp yang terdaftar beserta PIN 6 angka Anda.
        </p>

        {magicStatus === "invalid" || magicStatus === "expired" ? (
          <div className="mt-3 rounded-lg border border-amber-200 bg-[#fef3c7] px-3 py-2 text-xs text-[#92400e]">
            Tautan masuk dari email sudah kedaluwarsa atau pernah dipakai. Gunakan PIN 6 angka atau
            minta tautan baru di bawah.
          </div>
        ) : null}

        <form onSubmit={handlePinLogin} className="mt-5 space-y-4">
          <div>
            <label htmlFor="login-wa" className="block text-xs font-semibold text-[#13221b]">
              Nomor WhatsApp Terdaftar
            </label>
            <input
              id="login-wa"
              type="tel"
              required
              placeholder="Contoh: 081234567890"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#d7e2dc] px-3 py-2.5 text-sm text-[#13221b] focus:border-[#15803d] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="login-pin" className="block text-xs font-semibold text-[#13221b]">
              PIN 6 Angka
            </label>
            <input
              id="login-pin"
              type="password"
              inputMode="numeric"
              maxLength={6}
              required
              placeholder="******"
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))}
              className="font-receipt-mono mt-1 w-full rounded-lg border border-[#d7e2dc] px-3 py-2.5 text-base tracking-[0.35em] text-[#13221b] focus:border-[#15803d] focus:outline-none"
            />
          </div>

          {errorMsg ? (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
              {errorMsg}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#15803d] px-4 py-3 text-sm font-bold text-white hover:bg-[#166534] disabled:opacity-60"
          >
            {loading ? "Memeriksa..." : "Masuk Sekarang"}
          </button>
        </form>

        {/* Opsi pemulihan hybrid tanpa biaya WA API */}
        <div className="mt-5 space-y-2 border-t border-[#d7e2dc] pt-4 text-xs">
          <button
            type="button"
            onClick={() => setShowMagicForm((v) => !v)}
            className="inline-flex items-center gap-1.5 font-semibold text-[#13221b] hover:text-[#15803d]"
          >
            <Mail className="h-3.5 w-3.5" />
            Lupa PIN? Kirim tautan masuk sekali klik ke Email
          </button>

          {showMagicForm ? (
            <form onSubmit={handleSendMagic} className="mt-2 flex gap-2">
              <input
                type="email"
                required
                placeholder="Email yang dipakai saat bayar"
                value={emailRecovery}
                onChange={(e) => setEmailRecovery(e.target.value)}
                className="flex-1 rounded-lg border border-[#d7e2dc] px-3 py-2 text-xs text-[#13221b]"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#13221b] px-3 py-2 text-xs font-semibold text-white"
              >
                Kirim
              </button>
            </form>
          ) : null}

          {magicMsg ? <p className="text-xs font-medium text-[#15803d]">{magicMsg}</p> : null}

          <div className="pt-1">
            <a
              href={waResetHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#15803d] hover:underline"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Jarang buka email? Minta bantuan reset PIN ke WhatsApp Admin
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
