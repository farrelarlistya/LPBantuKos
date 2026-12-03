import fs from "fs";
import path from "path";
import { LandingPageClient } from "@/components/LandingPageClient";
import type { VariantId } from "@/lib/content";
import { getPromoStatus } from "@/lib/promo-store";

export const dynamic = "force-dynamic";

interface PageProps {
  searchParams: Promise<{ v?: string }>;
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const variant: VariantId = params.v === "b" ? "b" : "a";
  const initialPromoStatus = getPromoStatus();
  const whatsappCs = process.env.NEXT_PUBLIC_WHATSAPP_CS || "6281234567890";
  const hasDemoVideo = fs.existsSync(
    path.join(process.cwd(), "public", "video", "bantukos-demo.mp4")
  );
  const serverNowMs = Date.now();

  return (
    <LandingPageClient
      variant={variant}
      initialPromoStatus={initialPromoStatus}
      whatsappCs={whatsappCs}
      hasDemoVideo={hasDemoVideo}
      serverNowMs={serverNowMs}
    />
  );
}
