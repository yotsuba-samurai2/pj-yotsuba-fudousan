import { investorGuestDigest } from "@/lib/investor-lounge";
import type { InvestorBudget, InvestorKindFilter, InvestorRegion } from "@/lib/investor-lounge";
import type { InvestorLocale } from "@/lib/investor-locales";
import { investorCopy } from "./copy";
import s from "./portal.module.css";

export default function InviteForm({path,locale,item,budget,kind,region}:{path:string;locale:InvestorLocale;item?:string;budget?:InvestorBudget;kind?:InvestorKindFilter;region?:InvestorRegion}) {
  const allowGuest = investorGuestDigest() !== null;
  const guestLabel = {ja: "／ゲスト番号（8桁）", en: " or 8-digit guest number", zh: "或8位访客号码", "zh-tw": "或8位訪客號碼"}[locale];
  return <form method="post" action={path + "/session"} className={s.form}>
    <input type="hidden" name="lang" value={locale} />
    <input type="hidden" name="intent" value="members"/>
    {item && <input type="hidden" name="item" value={item}/>}
    {budget && <input type="hidden" name="budget" value={budget}/>}
    {kind && <input type="hidden" name="kind" value={kind}/>}
    {region && <input type="hidden" name="region" value={region}/>}
    <label>{investorCopy(locale,"email")}{allowGuest ? guestLabel : null}
      <input name="email" type={allowGuest ? "text" : "email"} inputMode="email" autoComplete={allowGuest ? "off" : "email"} autoCapitalize={allowGuest ? "none" : undefined} spellCheck={allowGuest ? false : undefined} maxLength={254} required />
    </label>
    <button>{investorCopy(locale,"enter")} →</button>
  </form>;
}
