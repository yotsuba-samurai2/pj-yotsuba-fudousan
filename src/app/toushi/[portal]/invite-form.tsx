import type { InvestorBudget, InvestorKindFilter, InvestorRegion } from "@/lib/investor-lounge";
import type { InvestorLocale } from "@/lib/investor-locales";
import { investorCopy } from "./copy";
import s from "./portal.module.css";

export default function InviteForm({path,locale,item,budget,kind,region}:{path:string;locale:InvestorLocale;item?:string;budget?:InvestorBudget;kind?:InvestorKindFilter;region?:InvestorRegion}) {
  return <form method="post" action={path + "/session"} className={s.form}>
    <input type="hidden" name="lang" value={locale} />
    <input type="hidden" name="intent" value="members"/>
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
