"use client";
import { useSyncExternalStore } from "react";
import type { InvestorBudget, InvestorKindFilter, InvestorRegion } from "@/lib/investor-lounge";
import type { InvestorLocale } from "@/lib/investor-locales";
import { investorCopy } from "./copy";
import { emailLoginCopy } from "./email-login-copy";
import s from "./portal.module.css";

function subscribe(update: () => void) {
  window.addEventListener("hashchange", update);
  return () => window.removeEventListener("hashchange", update);
}
function snapshot() {
  const token = new URLSearchParams(window.location.hash.slice(1)).get("invite") || "";
  return /^[A-Za-z0-9_-]{43}$/.test(token) ? token : "";
}
const serverSnapshot = () => "";
export default function InviteForm({ path, locale, item, budget, kind, region, allowDemo, emailLogin, status }: { path: string; locale: InvestorLocale; item?: string; budget?:InvestorBudget; kind?:InvestorKindFilter; region?:InvestorRegion; allowDemo:boolean; emailLogin:boolean; status?:string }) {
  const invite = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const otp = emailLoginCopy(locale);
  const useCode = emailLogin && !invite;
  const check = useCode && (status === "code-sent" || status === "code-retry");
  if (!emailLogin && !allowDemo && !invite) return <p className={s.signInInstruction}>{investorCopy(locale,"inviteRequired")}</p>;
  return <form method="post" action={path + "/session"} className={s.form}>
    <input type="hidden" name="lang" value={locale} />
    {useCode ? <input type="hidden" name="intent" value={check ? "email-code" : "email-start"}/> : invite ? <input type="hidden" name="invite" value={invite} /> : <input type="hidden" name="intent" value="members"/>}
    {item && <input type="hidden" name="item" value={item}/>}
    {budget && <input type="hidden" name="budget" value={budget}/>}
    {kind && <input type="hidden" name="kind" value={kind}/>}
    {region && <input type="hidden" name="region" value={region}/>}
    {check ? <><p role="status">{status === "code-retry" ? otp.failed : otp.sent}</p><label>{otp.code}<input name="code" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{8}" maxLength={8} required /></label></> : <label>{investorCopy(locale,"email")}
      <input name="email" type="email" autoComplete="email" maxLength={254} required />
    </label>}
    <button>{useCode && !check ? otp.send : investorCopy(locale,"enter")} →</button>
    {check && <a href={path + "?" + new URLSearchParams({lang:locale,...(item ? {item} : {}),...(budget ? {budget} : {}),...(kind ? {kind} : {}),...(region ? {region} : {})})}>{otp.restart}</a>}
  </form>;
}
