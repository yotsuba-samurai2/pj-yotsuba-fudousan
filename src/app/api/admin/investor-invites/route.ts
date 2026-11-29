import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { AuthError, verifyInquiryOwner } from "@/lib/api-auth";
import { changeInviteControl } from "@/lib/investor-invite-control";
import { opaqueId } from "@/lib/investor-watch-shared";

const command = z.strictObject({ id: z.string().regex(opaqueId), action: z.enum(["confirm","revoke"]), actionTag: z.string().regex(/^[a-f0-9]{64}$/) });
const headers = { "Cache-Control": "private, no-store, max-age=0", "X-Robots-Tag": "noindex, nofollow", "Vary": "Authorization" };
const reply = (status: number) => NextResponse.json({ ok: status === 200 }, { status, headers });
export async function POST(req: NextRequest) {
  try {
    await verifyInquiryOwner(req);
    if (req.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return reply(415);
    const reader = req.body?.getReader();
    if (!reader) return reply(400);
    let length = 0, body = "";
    const decoder = new TextDecoder();
    for (;;) {
      const {value,done} = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > 512) { await reader.cancel(); return reply(413); }
      body += decoder.decode(value,{stream:true});
    }
    let input: unknown;
    try { input = JSON.parse(body + decoder.decode()); } catch { return reply(400); }
    const parsed = command.safeParse(input);
    if (!parsed.success) return reply(400);
    const { id, action, actionTag } = parsed.data;
    return reply(await changeInviteControl(id, action, actionTag) ? 200 : 409);
  } catch (e) { return reply(e instanceof AuthError ? e.status : 503); }
}
