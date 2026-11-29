import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { AuthError, verifyInquiryOwner } from "@/lib/api-auth";
import { allowsDemoOverview } from "@/lib/investor-lounge";
import { setInvestorOverviewMember } from "@/lib/investor-audit";

const input = z.object({ email: z.string().trim().max(254).pipe(z.email()), enabled: z.boolean() });
const headers = {"Cache-Control":"private, no-store","X-Robots-Tag":"noindex"};
export async function POST(request: NextRequest) {
  try {
    await verifyInquiryOwner(request);
    if (!allowsDemoOverview()) return NextResponse.json({ok:false},{status:404,headers});
    if (!request.headers.get("content-type")?.startsWith("application/json")) {
      return NextResponse.json({ok:false},{status:400,headers});
    }
    const reader = request.body?.getReader();
    if (!reader) return NextResponse.json({ok:false},{status:400,headers});
    const decoder = new TextDecoder();
    let body = "";
    let count = 0;
    for (;;) {
      const part = await reader.read();
      if (part.done) break;
      count += part.value.byteLength;
      if (count > 1024) {
        await reader.cancel();
        return NextResponse.json({ok:false},{status:413,headers});
      }
      body += decoder.decode(part.value,{stream:true});
    }
    body += decoder.decode();
    let value: unknown;
    try { value = JSON.parse(body); } catch { return NextResponse.json({ok:false},{status:400,headers}); }
    const parsed = input.safeParse(value);
    if (!parsed.success) return NextResponse.json({ok:false},{status:400,headers});
    await setInvestorOverviewMember(parsed.data.email, parsed.data.enabled);
    return NextResponse.json({ok:true},{headers});
  } catch (error) {
    return NextResponse.json({ok:false},{status:error instanceof AuthError ? error.status : 503,headers});
  }
}
