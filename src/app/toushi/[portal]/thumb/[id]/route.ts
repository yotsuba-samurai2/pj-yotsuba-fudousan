import {NextRequest, NextResponse} from "next/server";
import {INVESTOR_ROBOTS, isInvestorPortal} from "@/lib/investor-path";
import {COOKIE, investorThumbnail, isInvestorId, OVERVIEW_COOKIE} from "@/lib/investor-lounge";
import {loadInvestorCatalog} from "@/lib/investor-catalog";
import {fetchInvestorFile} from "@/lib/investor-pdf";
import {authorizeInvestorMember} from "@/lib/investor-invite-control";
import {authorizeInvestorOverview} from "@/lib/investor-audit";

export async function GET(request:NextRequest, {params}: {params:Promise<{id:string;portal:string}>}) {
  const {id,portal}=await params;
  const missing = () => new NextResponse(null,{status:404,headers:{"X-Robots-Tag":INVESTOR_ROBOTS,"Cache-Control":"private, no-store"}});
  if (!isInvestorPortal(portal) || !isInvestorId(id)) return missing();
  const member = await authorizeInvestorMember(request.cookies.get(COOKIE)?.value);
  if (!member && !(await authorizeInvestorOverview(request.cookies.get(OVERVIEW_COOKIE)?.value))) return missing();
  const photo = request.nextUrl.searchParams.get("photo");
  const key = investorThumbnail(await loadInvestorCatalog(member?.id ?? null),id,photo ?? undefined);
  if (!key) return missing();
  try {
    const file=await fetchInvestorFile(key);
    if (!file || !file.type.startsWith("image/")) return missing();
    const size = Number(file.response.headers.get("content-length"));
    if (size > 2_000_000) { await file.response.body?.cancel(); return missing(); }
    return new NextResponse(file.response.body,{headers:{
      "Content-Type":file.type, "Content-Length":String(size), "X-Content-Type-Options":"nosniff",
      "X-Robots-Tag":INVESTOR_ROBOTS,"Cache-Control":"private, no-store",
    }});
  } catch { return missing(); }
}
