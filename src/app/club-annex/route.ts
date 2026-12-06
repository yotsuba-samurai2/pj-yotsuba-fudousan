import { NextRequest, NextResponse } from "next/server";
import { investorMaterialsPath } from "@/lib/investor-path";
import { ORIGIN, language } from "@/lib/private-club/policy";
import { denied, headers, url } from "@/lib/private-club/view";

export const dynamic = "force-dynamic";

// The ordinary member cookie remains narrowly scoped. Leave authorization to
// the annex handler under that existing path; this short URL returns no data.
export function GET(req: NextRequest) {
  const lang = language(req.nextUrl.searchParams.get("lang"));
  const entry = investorMaterialsPath();
  if (!entry || req.nextUrl.origin !== ORIGIN) return denied(lang);
  const target = new URL(ORIGIN + url(entry + "/annex", "", lang));
  target.searchParams.set("entry", "1");
  return new NextResponse(null, {
    status: 302,
    headers: { ...headers, Location: target.toString() },
  });
}
export function HEAD(req: NextRequest) {
  const response = GET(req);
  return new NextResponse(null, { status: response.status, headers: response.headers });
}
