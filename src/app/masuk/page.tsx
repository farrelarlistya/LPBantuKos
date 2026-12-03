import { MasukClient } from "@/components/MasukClient";

export const dynamic = "force-dynamic";

interface PageProps {
  searchParams: Promise<{ magic?: string; nama?: string; wa?: string }>;
}

export default async function MasukPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const whatsappCs = process.env.NEXT_PUBLIC_WHATSAPP_CS || "6281234567890";

  return (
    <main className="mx-auto max-w-[480px] px-4 py-10 sm:py-16">
      <MasukClient
        magicStatus={params.magic}
        magicName={params.nama}
        magicWa={params.wa}
        whatsappCs={whatsappCs}
      />
    </main>
  );
}
