"use client";

import { useState } from "react";
import { Maximize2, X } from "lucide-react";
import {
  ProofCashflowVector,
  ProofReceiptVector,
  ProofWhatsAppVector,
} from "./VectorMockups";
import { SOCIAL_PROOF_SECTION } from "@/lib/content";

export function ProofGallery() {
  const [zoomId, setZoomId] = useState<string | null>(null);

  function renderArtwork(id: string) {
    if (id === "kuitansi") return <ProofReceiptVector />;
    if (id === "whatsapp") return <ProofWhatsAppVector />;
    return <ProofCashflowVector />;
  }

  const zoomedItem = SOCIAL_PROOF_SECTION.items.find((item) => item.id === zoomId);

  return (
    <>
      <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
        {SOCIAL_PROOF_SECTION.items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-xl border border-[#d7e2dc] bg-[#f2f7f4] p-4"
          >
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#13221b]">{item.title}</h3>
                <button
                  type="button"
                  onClick={() => setZoomId(item.id)}
                  className="inline-flex shrink-0 items-center gap-1 rounded border border-[#d7e2dc] bg-white px-2 py-1 text-xs font-medium text-[#13221b] hover:bg-[#f2f7f4]"
                >
                  <Maximize2 className="h-3 w-3" />
                  Perbesar
                </button>
              </div>
              {renderArtwork(item.id)}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#475a51]">{item.caption}</p>
          </div>
        ))}
      </div>

      {/* Modal perbesar lokal tanpa keluar dari halaman */}
      {zoomedItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Perbesar ${zoomedItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setZoomId(null)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-[#d7e2dc] bg-[#f2f7f4] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-base font-bold text-[#13221b]">{zoomedItem.title}</h4>
              <button
                type="button"
                onClick={() => setZoomId(null)}
                aria-label="Tutup tampilan besar"
                className="rounded border border-[#d7e2dc] bg-white p-1.5 text-[#13221b]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {renderArtwork(zoomedItem.id)}
            <p className="mt-3 text-sm text-[#475a51]">{zoomedItem.caption}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
