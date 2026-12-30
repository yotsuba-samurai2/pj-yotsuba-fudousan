import { NextResponse } from "next/server";
import { isValidLocale } from "@/lib/locale";
import { propertyNewsItems } from "@/lib/property-news-server";
export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "no-store" };
export async function GET(request: Request) {
  const locale = new URL(request.url).searchParams.get("locale") ?? "ja";
  if (!isValidLocale(locale)) return NextResponse.json([], { status: 400, headers });
  try {
    return NextResponse.json(await propertyNewsItems(locale), { headers });
  } catch {
    return NextResponse.json([], { status: 503, headers });
  }
}
