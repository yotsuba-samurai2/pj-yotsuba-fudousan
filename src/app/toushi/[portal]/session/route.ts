import { investorAbout, investorLocale } from "@/lib/investor-locales";
import { investorMaterialsPath, isInvestorPortal } from "@/lib/investor-path";
import { NextRequest, NextResponse } from "next/server";
import { COOKIE, OVERVIEW_COOKIE, SESSION_SECONDS, allowsDemoOverview, commonAttemptScope, findInvite, investorBudget, investorEmailDigest, investorKind, investorRegion, isInvestorId, issueMemberOverview, normalizeEmail, signIn } from "@/lib/investor-lounge";

import { inviteCanAccess } from "@/lib/investor-invite-control";
import { auditInvestor, consumeInvestorChallenge, investorOverviewRegistered, reserveInvestorAttempt } from "@/lib/investor-audit";

import { Resend } from "resend";
import { FROM_EMAIL } from "@/lib/contact-mail";
import { activeGrantsForEmail, CHALLENGE_COOKIE, CHALLENGE_SECONDS, challengeGrant, createChallenge, emailLoginEnabled, readChallenge } from "@/lib/investor-email-challenge";
import { investorAuditScope } from "@/lib/investor-audit-scope";
import { emailLoginCopy } from "../email-login-copy";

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
  const intent = form.get("intent");
  if (intent === "email-start" || intent === "email-code") {
    if (!emailLoginEnabled()) return new NextResponse(null,{status:404});
    const redirect = (status: string) => {
      next.searchParams.set("status",status);
      return NextResponse.redirect(next,303);
    };
    try {
      if (intent === "email-start") {
        const address = normalizeEmail(form.get("email") || "");
        const ip = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || "unknown";
        const ipScope = commonAttemptScope("email-login:"+ip);
        const addressDigest = investorEmailDigest(address);
        let eligible = null;
        if (ipScope && addressDigest && await reserveInvestorAttempt(ipScope) &&
            await reserveInvestorAttempt("email-send-"+addressDigest)) {
          const candidates = activeGrantsForEmail(address);
          const active = [];
          for (const candidate of candidates) if (await inviteCanAccess(candidate)) active.push(candidate);
          if (active.length === 1) eligible = active[0];
        }
        const challenge = createChallenge(eligible);
        if (eligible) {
          const copy = emailLoginCopy(locale);
          const {error} = await new Resend(process.env.RESEND_API_KEY).emails.send({
            from: `Yotsuba Club <${FROM_EMAIL}>`, to: eligible.email,
            subject:copy.subject, text:copy.mail+"\n\n"+challenge.code,
          },{idempotencyKey:"investor-login/"+challenge.nonce});
          if (error) console.error("investor_email_code_send_failed");
        }
        const response = redirect("code-sent");
        response.cookies.set(CHALLENGE_COOKIE,challenge.cookie,{...cookieOptions,maxAge:CHALLENGE_SECONDS});
        return response;
      }
      const challenge = readChallenge(request.cookies.get(CHALLENGE_COOKIE)?.value);
      if (!challenge || !(await reserveInvestorAttempt("email-verify-"+challenge.nonce))) return redirect("code-retry");
      const member = challengeGrant(challenge,form.get("code") || "");
      if (!member || !(await inviteCanAccess(member)) || !(await consumeInvestorChallenge(challenge.nonce))) return redirect("code-retry");
      const token=signIn(member,member.email);
      if (!token || !(await auditInvestor(member.id,"sign_in"))) return redirect("unavailable");
      next.searchParams.set("view","private");
      const response=NextResponse.redirect(next,303);
      response.cookies.set(CHALLENGE_COOKIE,"",{...cookieOptions,maxAge:0});
      response.cookies.set(COOKIE,token,{...cookieOptions,maxAge:SESSION_SECONDS});
      return response;
    } catch {
      return redirect(intent === "email-start" ? "code-sent" : "code-retry");
    }
  }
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
      if (emailLoginEnabled() && process.env.INVESTOR_RETIRE_OWNER_INVITES === "enabled" && investorAuditScope().isOwner(member)) {
        return NextResponse.redirect(next,303);
      }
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
  if (logout) {
    response.cookies.set(OVERVIEW_COOKIE, "", {...cookieOptions, maxAge: 0});
    response.cookies.set(CHALLENGE_COOKIE, "", {...cookieOptions, maxAge: 0});
  }
  return response;
}
