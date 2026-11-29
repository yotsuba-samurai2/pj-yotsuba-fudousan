import { INVESTOR_ROBOTS, isInvestorPortal } from "@/lib/investor-path";
import { NextRequest, NextResponse } from "next/server";
import { COOKIE, getDocument } from "@/lib/investor-lounge";
import { authorizeInvestorMember } from "@/lib/investor-invite-control";
import { auditInvestor } from "@/lib/investor-audit";
import { fetchInvestorFile } from "@/lib/investor-pdf";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string; portal: string }> }) {
  const { id, portal } = await params;
  if (!isInvestorPortal(portal)) return new NextResponse(null,{status:404});
  const member = await authorizeInvestorMember(request.cookies.get(COOKIE)?.value);
  const doc = getDocument(member, id);
  if (!member || !doc) return new NextResponse(null, { status: 404 });
  try {
    const file = await fetchInvestorFile(doc.storageKey);
    if (!file) return new NextResponse(null, { status: 404 });
    if (!(await auditInvestor(member.id, "document_open", id))) {
      await file.response.body?.cancel();
      return new NextResponse(null, { status: 503 });
    }
    return new NextResponse(file.response.body, { headers: {
      "Cache-Control": "private, no-store, max-age=0",
      "Content-Type": file.type,
      "Content-Disposition": `inline; filename="${doc.id}.${file.extension}"`,
      "Content-Length": file.response.headers.get("content-length")!,
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": INVESTOR_ROBOTS,
    }});
  } catch {
    return new NextResponse(null, { status: 503 });
  }
}
