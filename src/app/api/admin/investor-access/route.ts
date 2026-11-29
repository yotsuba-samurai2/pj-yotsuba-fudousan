import { NextRequest, NextResponse } from "next/server";
import { AuthError, verifyInquiryOwner } from "@/lib/api-auth";
import { listInvestorActivity } from "@/lib/investor-audit";
import { grants } from "@/lib/investor-lounge";

const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" };
export async function GET(request: NextRequest) {
  try {
    await verifyInquiryOwner(request);
    const names = new Map(grants().map((grant) => [grant.id, grant.name]));
    const activity = await listInvestorActivity();
    return NextResponse.json(activity.map((row) => ({ ...row, name: names.get(row.member) ?? null })), { headers });
  } catch (error) {
    return NextResponse.json({ error: "閲覧履歴を取得できませんでした。" }, { status: error instanceof AuthError ? error.status : 503, headers });
  }
}
