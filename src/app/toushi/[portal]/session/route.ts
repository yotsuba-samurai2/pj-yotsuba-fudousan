import { investorAbout, investorLocale } from "@/lib/investor-locales";
import { investorMaterialsPath, isInvestorPortal } from "@/lib/investor-path";
import { NextRequest, NextResponse } from "next/server";
import { COOKIE, OVERVIEW_COOKIE, SESSION_SECONDS, allowsDemoOverview, commonAttemptScope, findInvite, investorBudget, investorEmailDigest, investorKind, investorRegion, isInvestorId, issueMemberOverview, signIn } from "@/lib/investor-lounge";

import { inviteCanAccess } from "@/lib/investor-invite-control";
import { auditInvestor, investorOverviewRegistered, reserveInvestorAttempt } from "@/lib/investor-audit";

export async function POST(request: NextRequest, {params}: {params: Promise<{portal:string}>}) {
  if (!isInvestorPortal((await params).portal)) return new NextResponse(null,{status:404});
  const contentType = request.headers.get("content-type") || "";
  const origin = request.headers.get("origin");
  const devHost = request.headers.get("host") || "";
  const expected = process.env.INVESTOR_ORIGIN ||
    (process.env.NODE_ENV === "development" && /^(localhost|127\.0\.0\.1):[0-9]+$/.test(devHost)
      ? "http://" + devHost : "https://luck428.com");
  if (origin !== expected ||
      !contentType.startsWith("application/x-www-form-urlencoded")) {
    return new NextResponse(null, { status: 403 });
  }
  const path = investorMaterialsPath();
  return path ? submit(request, expected, path) : new NextResponse(null, {status:404});
}

async function submit(request: NextRequest, origin: string, path: string) {
  // Keep the POST body small even if Content-Length is missing or incorrect.
  const reader = request.body?.getReader();
  if (!reader) return new NextResponse(null, { status: 400 });
  const decoder = new TextDecoder();
  let body = "";
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 2048) {
      await reader.cancel();
      return new NextResponse(null, { status: 413 });
    }
    body += decoder.decode(value, { stream: true });
  }
  body += decoder.decode();
  const form = new URLSearchParams(body);
  // Reject obsolete cached forms without sending mail or changing a member session.
  if (form.get("intent") === "email-start" || form.get("intent") === "email-code") {
    return new NextResponse(null, { status: 404 });
  }
  const next = new URL(path, origin);
  const locale = investorLocale(form.get("lang"));
  if (locale !== "ja") next.searchParams.set("lang", locale);
  const item = form.get("item");
  const budget = investorBudget(form.get("budget"));
  const kind = investorKind(form.get("kind"));
  const region = investorRegion(form.get("region"));
  if (isInvestorId(item)) next.searchParams.set("item",item);
  if (budget) next.searchParams.set("budget",budget);
  if (kind) next.searchParams.set("kind",kind);
  if (region) next.searchParams.set("region",region);
  const cookieOptions = {
    path,
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    sameSite: "strict" as const,
  };
  if (form.get("intent") === "members" && !form.has("invite")) {
    if (!allowsDemoOverview()) {
      next.searchParams.set("status", "invite-required");
      return NextResponse.redirect(next, 303);
    }
    try {
      const scope = commonAttemptScope(request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || "unknown");
      const address = form.get("email") || "";
      let access = null;
      if (scope && await reserveInvestorAttempt(scope)) {
        const enrolled = await investorOverviewRegistered(address);
        const digest = investorEmailDigest(address);
        access = enrolled && digest ? issueMemberOverview(digest) : null;
        if (access && digest && !(await auditInvestor("overview-"+digest,"sign_in"))) throw new Error();
      }
      if (!access) next.searchParams.set("status", "members-retry");
      else {
        next.searchParams.set("view", "members");
      }
      const response = NextResponse.redirect(next, 303);
      if (access) response.cookies.set(OVERVIEW_COOKIE, access, {...cookieOptions, maxAge: 2 * 60 * 60});
      return response;
    } catch {
      next.searchParams.set("status", "unavailable");
      return NextResponse.redirect(next, 303);
    }
  }
  const logout = form.get("intent") === "logout";
  const member = logout ? null : findInvite(form.get("invite") || "");
  let token = null;
  if (member) {
    try {
      if (await reserveInvestorAttempt(member.id) && await inviteCanAccess(member)) {
        token = signIn(member, form.get("email") || "");
        if (token && !(await auditInvestor(member.id, "sign_in"))) throw new Error();
      }
    } catch {
      next.searchParams.set("status", "unavailable");
      return NextResponse.redirect(next, 303);
    }
  }
  if (token) {
    next.searchParams.set("view", "private");
  }
  if (!logout && !token) {
    next.searchParams.set("status", "retry");
  }
  const response = NextResponse.redirect(logout ? investorAbout[locale] : next, 303);
  response.cookies.set(COOKIE, token || "", {...cookieOptions, maxAge: token ? SESSION_SECONDS : 0});
  if (logout) response.cookies.set(OVERVIEW_COOKIE, "", {...cookieOptions, maxAge: 0});
  return response;
}
