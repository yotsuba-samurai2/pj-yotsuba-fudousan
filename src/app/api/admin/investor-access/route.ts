import { NextRequest, NextResponse } from "next/server";
import { AuthError, verifyInquiryOwner } from "@/lib/api-auth";
import { investorWatchSnapshot } from "@/lib/investor-audit";
import { parseWatchFilter, type WatchFilter } from "@/lib/investor-watch-shared";

const headers = { "Cache-Control": "private, no-store, max-age=0", "X-Robots-Tag": "noindex, nofollow", "Vary": "Authorization" };
export async function GET(request: NextRequest) {
  try {
    await verifyInquiryOwner(request);
    let filter: WatchFilter;
    try { filter = parseWatchFilter(request.nextUrl.searchParams); }
    catch { return NextResponse.json({ error: "検索条件を確認してください。" }, { status: 400, headers }); }
    return NextResponse.json(await investorWatchSnapshot(filter), { headers });
  } catch (error) {
    return NextResponse.json({ error: "閲覧履歴を取得できませんでした。" }, { status: error instanceof AuthError ? error.status : 503, headers });
  }
}
