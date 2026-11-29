"use client";
import { useSyncExternalStore } from "react";
import type { InvestorBudget, InvestorKindFilter, InvestorRegion } from "@/lib/investor-lounge";
import type { InvestorLocale } from "@/lib/investor-locales";
import { investorCopy } from "./copy";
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
export default function InviteForm({ path, locale, item, budget, kind, region, allowDemo }: { path: string; locale: InvestorLocale; item?: string; budget?:InvestorBudget; kind?:InvestorKindFilter; region?:InvestorRegion; allowDemo:boolean }) {
  const invite = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  if (!allowDemo && !invite) return <p className={s.signInInstruction}>{investorCopy(locale,"inviteRequired")}</p>;
  return <form method="post" action={path + "/session"} className={s.form}>
    <input type="hidden" name="lang" value={locale} />
    {invite ? <input type="hidden" name="invite" value={invite} /> : <input type="hidden" name="intent" value="members"/>}
    {item && <input type="hidden" name="item" value={item}/>}
    {budget && <input type="hidden" name="budget" value={budget}/>}
    {kind && <input type="hidden" name="kind" value={kind}/>}
    {region && <input type="hidden" name="region" value={region}/>}
    <label>{investorCopy(locale,"email")}
      <input name="email" type="email" autoComplete="email" maxLength={254} required />
    </label>
    <button>{investorCopy(locale,"enter")} →</button>
  </form>;
}
