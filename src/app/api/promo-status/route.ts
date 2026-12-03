import { NextResponse } from "next/server";
import { getPromoStatus } from "@/lib/promo-store";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(getPromoStatus());
}
