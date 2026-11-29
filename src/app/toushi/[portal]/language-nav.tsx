"use client";
import type { InvestorBudget, InvestorKindFilter, InvestorRegion } from "@/lib/investor-lounge";
import { investorLocales, languageName, investorLanguage, type InvestorLocale } from "@/lib/investor-locales";
import { investorCopy } from "./copy";

type Props = {path:string; locale:InvestorLocale; view?:"private"|"members"; item?:string; folder?:string; budget?:InvestorBudget; kind?:InvestorKindFilter; region?:InvestorRegion};
export default function LanguageNav({path, locale, view, item, folder, budget, kind, region}: Props) {
  return <nav aria-label={investorCopy(locale,"language")}>
    {investorLocales.map(code => {
      const query = new URLSearchParams({
        ...(code !== "ja" ? {lang:code} : {}), ...(view ? {view} : {}),
        ...(item ? {item} : {}), ...(folder ? {folder} : {}), ...(budget ? {budget} : {}), ...(kind ? {kind} : {}), ...(region ? {region} : {}),
      });
      const href = path + (query.size ? "?" + query.toString() : "");
      return <a key={code} href={href} lang={investorLanguage[code]} aria-current={locale===code ? "page" : undefined}
        onClick={event=>{event.currentTarget.hash=window.location.hash;}}>{languageName[code]}</a>;
    })}
  </nav>;
}
