import { NextRequest, NextResponse } from "next/server";
import { ORIGIN, language } from "@/lib/private-club/policy";
import { denied, standaloneAnnex } from "@/lib/private-club/view";

export const dynamic = "force-dynamic";
export function GET(req: NextRequest) {
  const l=language(req.nextUrl.searchParams.get("lang"));
  return req.nextUrl.origin===ORIGIN?standaloneAnnex(l,"/club-annex",undefined,false,true):denied(l);
}
export function HEAD(req: NextRequest) {
  const r=GET(req);
  return new NextResponse(null,{status:r.status,headers:r.headers});
}
