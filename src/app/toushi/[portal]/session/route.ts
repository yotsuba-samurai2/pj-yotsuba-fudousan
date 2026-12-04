import { investorAbout, investorLocale } from "@/lib/investor-locales";
import { investorMaterialsPath, isInvestorPortal } from "@/lib/investor-path";
import { NextRequest, NextResponse } from "next/server";
import { COOKIE, OVERVIEW_COOKIE, commonAttemptScope, investorBudget, investorEmailDigest, investorGuestDigest, investorGuestEnd, investorKind, investorRegion, isInvestorId, issueMemberOverview } from "@/lib/investor-lounge";

import { TOKEN, SESSION, language, privateCookie, privateSessionSeconds } from "@/lib/private-club/policy";
import { cards } from "@/lib/private-club/store";
import { annexLogin } from "@/lib/private-club/view";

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
  // Only this fixed destination is accepted; never redirect to a supplied URL.
  const annex = form.get("intent") === "members" && form.get("destination") === "annex";
  const next = new URL(annex ? path + "/annex" : path, origin);
  const locale = investorLocale(form.get("lang"));
  if (locale !== "ja") next.searchParams.set("lang", locale);
  if (!annex) {
    const item = form.get("item");
    const budget = investorBudget(form.get("budget"));
    const kind = investorKind(form.get("kind"));
    const region = investorRegion(form.get("region"));
    if (isInvestorId(item)) next.searchParams.set("item",item);
    if (budget) next.searchParams.set("budget",budget);
    if (kind) next.searchParams.set("kind",kind);
    if (region) next.searchParams.set("region",region);
  }
  const cookieOptions = {
    path,
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    sameSite: "strict" as const,
  };
  if (form.get("intent") === "members" && !form.has("invite")) {
    const candidateProof = annex ? form.get("annex_invite") : null;
    const proof = candidateProof && TOKEN.test(candidateProof) ? candidateProof : null;
    const annexFailure = (status: string) => annexLogin(language(locale), path, path + "/annex", false, status, proof ?? undefined);
    if (candidateProof !== null && !proof) return annexFailure("invite-retry");
    try {
      const address = form.get("email") || "";
      const candidate = address.trim();
      const guest = /^[0-9]{8}$/.test(candidate);
      const ip = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || "unknown";
      const scope = commonAttemptScope(guest ? "lunch-guest:" + ip : ip);
      let access = null;
      if (scope && await reserveInvestorAttempt(scope)) {
        let digest: string | null = null;
        if (guest) {
          const now = Date.now();
          // A shared limiter bounds attempts across IP addresses. It does not
          // affect the regular email path. Unconfigured/expired guests fail closed.
          if (!annex && investorGuestDigest(undefined, now) && await reserveInvestorAttempt("lunch-guest-2026-12-02")) {
            digest = investorGuestDigest(candidate, now);
            if (digest) access = issueMemberOverview(digest, undefined, now, investorGuestEnd);
          }
        } else if (await investorOverviewRegistered(address)) {
          digest = investorEmailDigest(address);
          if (digest) access = issueMemberOverview(digest);
        }
        if (access && digest) {
          if (proof && !(await cards(proof, digest, language(locale))).length) return annexFailure("invite-retry");
          if (!(await auditInvestor("overview-"+digest,"sign_in"))) throw new Error();
        }
      }
      if (!access && proof) return annexFailure("members-retry");
      if (!access) next.searchParams.set("status", "members-retry");
      else if (!annex) next.searchParams.set("view", "members");
      const response = NextResponse.redirect(next, 303);
      if (access) response.cookies.set(OVERVIEW_COOKIE, access, {...cookieOptions, maxAge: 2 * 60 * 60});
      if (access && proof) response.cookies.set(SESSION, proof, {...privateCookie, maxAge:privateSessionSeconds});
      return response;
    } catch {
      if (proof) return annexFailure("unavailable");
      next.searchParams.set("status", "unavailable");
      return NextResponse.redirect(next, 303);
    }
  }
  const logout = form.get("intent") === "logout";
  if (!logout) next.searchParams.set("status", "members-retry");
  const response = NextResponse.redirect(logout ? investorAbout[locale] : next,303);
  response.cookies.set(COOKIE,"",{...cookieOptions,maxAge:0});
  if (logout) response.cookies.set(OVERVIEW_COOKIE,"",{...cookieOptions,maxAge:0});
  return response;
}
