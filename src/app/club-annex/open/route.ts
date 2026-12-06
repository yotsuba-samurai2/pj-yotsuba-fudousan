import { NextRequest, NextResponse } from "next/server";
import { investorMaterialsPath } from "@/lib/investor-path";
import { ORIGIN, language } from "@/lib/private-club/policy";
import { denied, opening } from "@/lib/private-club/view";

export const dynamic = "force-dynamic";
export function GET(req: NextRequest) {
  const l = language(req.nextUrl.searchParams.get("lang"));
  const path = investorMaterialsPath();
  // The token stays in the fragment until the sign-in flow posts it to this origin.
  return path && req.nextUrl.origin === ORIGIN ? opening(l, path+"/annex") : denied(l);
}
export function HEAD(req: NextRequest) {
  const r=GET(req);
  return new NextResponse(null,{status:r.status,headers:r.headers});
}
