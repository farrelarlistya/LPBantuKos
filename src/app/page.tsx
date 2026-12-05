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

  const finalVideoPath = path.join(process.cwd(), "public", "video", "finalVideoHero.mp4");
  const fallbackVideoPath = path.join(process.cwd(), "public", "video", "bantukos-demo.mp4");
  const demoVideoSrc = fs.existsSync(finalVideoPath)
    ? "/video/finalVideoHero.mp4"
    : fs.existsSync(fallbackVideoPath)
      ? "/video/bantukos-demo.mp4"
      : null;

  const serverNowMs = Date.now();

  return (
    <LandingPageClient
      variant={variant}
      initialPromoStatus={initialPromoStatus}
      whatsappCs={whatsappCs}
      hasDemoVideo={Boolean(demoVideoSrc)}
      demoVideoSrc={demoVideoSrc}
      serverNowMs={serverNowMs}
    />
  );
}
