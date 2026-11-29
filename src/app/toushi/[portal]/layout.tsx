import type { Metadata } from "next";
import { headers } from "next/headers";
import { investorLanguage, investorLocale } from "@/lib/investor-locales";
import { investorCopy } from "./copy";

export async function generateMetadata(): Promise<Metadata> {
  const locale = investorLocale((await headers()).get("x-investor-language"));
  return {
    title: investorCopy(locale,"title") + " | " + investorCopy(locale,"company"),
    description: investorCopy(locale,"description"),
    referrer: "same-origin",
    robots: { index:false, follow:false, noarchive:true, nosnippet:true, noimageindex:true },
  };
}
export default async function InvestorLayout({children}: {children:React.ReactNode}) {
  const locale = investorLocale((await headers()).get("x-investor-language"));
  return <html lang={investorLanguage[locale]}><body style={{margin:0}}>{children}</body></html>;
}
