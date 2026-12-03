export function SolutionPhoneVector() {
  return (
    <figure className="overflow-hidden rounded-xl border border-[#d7e2dc] bg-[#f2f7f4] p-4 sm:p-6">
      <div className="mx-auto max-w-sm rounded-2xl border-2 border-[#13221b] bg-white p-4">
        <div className="mb-3 flex items-center justify-between border-b border-[#d7e2dc] pb-2.5">
          <div>
            <p className="text-xs text-[#475a51]">BantuKos</p>
            <p className="text-sm font-bold text-[#13221b]">Kos Melati Jaya (12 Kamar)</p>
          </div>
          <span className="rounded bg-[#f2f7f4] px-2 py-1 text-xs font-semibold text-[#15803d]">
            Token Mandiri
          </span>
        </div>

        <div className="mb-3 grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-lg border border-[#d7e2dc] bg-[#f2f7f4] p-2.5">
            <p className="text-[#475a51]">Sudah Lunas</p>
            <p className="font-receipt-mono mt-0.5 text-base font-bold text-[#15803d]">9 Kamar</p>
          </div>
          <div className="rounded-lg border border-amber-200 bg-[#fef3c7] p-2.5">
            <p className="text-[#92400e]">Perlu Ditagih</p>
            <p className="font-receipt-mono mt-0.5 text-base font-bold text-[#92400e]">3 Kamar</p>
          </div>
        </div>

        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between rounded-lg border border-[#d7e2dc] px-3 py-2">
            <div>
              <p className="font-semibold text-[#13221b]">Kamar B-01 (Sari)</p>
              <p className="text-[#475a51]">Jatuh tempo hari ini</p>
            </div>
            <span className="rounded bg-[#15803d] px-2.5 py-1 font-semibold text-white">
              Kirim WA
            </span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-[#d7e2dc] px-3 py-2">
            <div>
              <p className="font-semibold text-[#13221b]">Kas Kos Bulan Ini</p>
              <p className="text-[#475a51]">Terpisah dari uang belanja</p>
            </div>
            <span className="font-receipt-mono font-bold text-[#13221b]">Rp10.850.000</span>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-[#475a51]">
        Ilustrasi grafik tampilan BantuKos di layar HP (aset foto nyata akan dipasang saat rilis)
      </figcaption>
    </figure>
  );
}

export function ProofReceiptVector() {
  return (
    <div className="rounded-lg border border-[#d7e2dc] bg-white p-4 text-xs">
      <div className="flex items-start justify-between border-b border-dashed border-[#d7e2dc] pb-3">
        <div>
          <p className="font-bold text-[#13221b]">KOS MELATI JAYA</p>
          <p className="text-[#475a51]">Tanda Terima Pembayaran Sewa</p>
        </div>
        <span className="rounded bg-[#15803d] px-2 py-0.5 font-bold text-white">LUNAS</span>
      </div>
      <div className="mt-3 space-y-1.5 text-[#475a51]">
        <div className="flex justify-between">
          <span>No. Kuitansi</span>
          <span className="font-receipt-mono font-semibold text-[#13221b]">BK-2026-041</span>
        </div>
        <div className="flex justify-between">
          <span>Penghuni</span>
          <span className="font-semibold text-[#13221b]">Sari Wulandari (B-03)</span>
        </div>
        <div className="flex justify-between">
          <span>Periode Sewa</span>
          <span className="text-[#13221b]">Desember 2026</span>
        </div>
        <div className="flex justify-between border-t border-[#d7e2dc] pt-2 text-sm font-bold text-[#13221b]">
          <span>Total Diterima</span>
          <span className="font-receipt-mono text-[#15803d]">Rp1.200.000</span>
        </div>
      </div>
      <p className="mt-3 text-[11px] text-[#475a51]">
        Dicatat lewat BantuKos pada 03 Des 2026
      </p>
    </div>
  );
}

export function ProofWhatsAppVector() {
  return (
    <div className="rounded-lg border border-[#d7e2dc] bg-[#f2f7f4] p-4 text-xs">
      <div className="mb-2 flex items-center justify-between border-b border-[#d7e2dc] pb-2">
        <span className="font-bold text-[#13221b]">WhatsApp Pribadi Anda</span>
        <span className="text-[#15803d]">Nomor Asli Pemilik</span>
      </div>
      <div className="ml-auto max-w-[92%] rounded-lg border border-[#d7e2dc] bg-white p-3 leading-relaxed text-[#13221b]">
        <p>
          Selamat pagi Mas Andi, izin mengingatkan jadwal sewa Kamar A-02 untuk bulan ini sebesar{" "}
          <strong className="font-receipt-mono">Rp1.150.000</strong> (sewa kamar + iuran kebersihan).
        </p>
        <p className="mt-1.5">
          Kalau sudah transfer, kabari saya ya Mas agar langsung saya kirimkan kuitansi resminya. Terima kasih.
        </p>
        <p className="mt-1.5 text-right text-[11px] text-[#15803d]">08.15 WIB - Dibaca</p>
      </div>
    </div>
  );
}

export function ProofCashflowVector() {
  return (
    <div className="rounded-lg border border-[#d7e2dc] bg-white p-4 text-xs">
      <div className="mb-3 flex items-center justify-between border-b border-[#d7e2dc] pb-2">
        <span className="font-bold text-[#13221b]">Laporan Kas Kos Bulanan</span>
        <span className="text-[#475a51]">Khusus Rekening Kos</span>
      </div>
      <div className="space-y-2">
        <div className="flex justify-between rounded bg-[#f2f7f4] px-3 py-2">
          <span className="text-[#475a51]">Total Sewa Masuk (12 kamar)</span>
          <span className="font-receipt-mono font-bold text-[#13221b]">Rp14.400.000</span>
        </div>
        <div className="flex justify-between rounded bg-amber-50 px-3 py-2">
          <span className="text-[#92400e]">Ganti keran, token umum, sampah</span>
          <span className="font-receipt-mono font-bold text-[#92400e]">- Rp650.000</span>
        </div>
        <div className="flex justify-between rounded bg-[#15803d] px-3 py-2.5 text-sm font-bold text-white">
          <span>Sisa Untung Bersih Kos</span>
          <span className="font-receipt-mono">Rp13.750.000</span>
        </div>
      </div>
    </div>
  );
}
