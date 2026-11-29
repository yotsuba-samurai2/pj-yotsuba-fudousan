import Image from "next/image";
import type { InvestorLocale } from "@/lib/investor-locales";
import { investorCopy } from "./copy";
import s from "./portal.module.css";

export default function ClubWordmark({ locale }: { locale: InvestorLocale }) {
  const title = investorCopy(locale, "title");
  return locale === "ja"
    ? <Image className={s.clubLettering} src="/investor-brand/club-lettering-ja.webp" width={960} height={192} unoptimized alt={title}/>
    : <span className={s.clubWordmark}>{title}</span>;
}
