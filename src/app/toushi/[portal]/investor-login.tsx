import { allowsDemoOverview, type InvestorBudget, type InvestorKindFilter, type InvestorRegion } from "@/lib/investor-lounge";
import Image from "next/image";
import {investorEmail, investorLanguage, type InvestorLocale} from "@/lib/investor-locales";
import {investorCopy} from "./copy";
import InviteForm from "./invite-form";
import LanguageNav from "./language-nav";
import ClubWordmark from "./club-wordmark";
import CopyEmail from "./copy-email";
import PropertySearchRequest from "./property-search-request";
import { emailLoginEnabled } from "@/lib/investor-email-challenge";
import { emailLoginCopy } from "./email-login-copy";
import s from "./portal.module.css";

export default function InvestorLogin({path,locale,item,budget,kind,region,status}:{
  path:string; locale:InvestorLocale; item?:string; budget?:InvestorBudget; kind?:InvestorKindFilter; region?:InvestorRegion; status?:string;
}) {
  const emailLogin = emailLoginEnabled();
  const t = (key:Parameters<typeof investorCopy>[1])=>investorCopy(locale,key);
  return <main className={s.signInShell} lang={investorLanguage[locale]}>
    <div className={s.signInArt}>
      <Image src="/hero/yotsuba-club-entrance-rita.webp" alt="" fill sizes="(max-width: 780px) 100vw, 55vw" priority/>
      <div className={s.signInMotto}>
        <div className={s.mottoSignature}>
          <Image className={s.signInMottoArt} src="/investor-brand/club-motto-rita-fine.webp" width={800} height={366} alt={t("mottoArt")} unoptimized/>
          <span>{t("mottoLabel")}</span>
        </div>
      </div>
    </div>
    <section className={s.signInPaper} aria-labelledby="folia-signin-title">
      <div className={s.signInHeader}>
        <span className={s.signInCompany}>{t("company")}</span><LanguageNav path={path} locale={locale} item={item} budget={budget} kind={kind} region={region}/>
      </div>
      <div className={s.signInContent}>
        <p className={s.signInEyebrow}>PRIVATE PROPERTY CLUB</p>
        <h1 id="folia-signin-title" className={s.clubHeroLockup}><span className={s.clubSeal} aria-hidden="true"/><ClubWordmark locale={locale}/></h1>
        <div className={s.signInLine} aria-hidden="true"/>
        <div className={s.signInWelcome}>
          <p>{t("welcomeStory")}</p>
        </div>
        <section className={s.signInBox} aria-labelledby="club-login-heading">
          <h2 id="club-login-heading">{t("loginHeading")}</h2>
          <p className={s.signInInstruction}>{emailLogin ? emailLoginCopy(locale).instruction : t("loginInstruction")}</p>
          {status === "retry" && <p role="alert" className={s.warning}>{t("retry")}</p>}
          {status === "unavailable" && <p role="alert" className={s.warning}>{t("unavailable")}</p>}
          {status === "invite-required" && <p role="alert" className={s.warning}>{t("inviteRequired")}</p>}
          {status === "members-retry" && <p role="alert" className={s.warning}>{t("memberRetry")}</p>}
          <InviteForm path={path} locale={locale} item={item} budget={budget} kind={kind} region={region} allowDemo={allowsDemoOverview()} emailLogin={emailLogin} status={status}/>
          <p className={s.note}>{t("auditNotice")}</p>
        </section>
        <PropertySearchRequest locale={locale}/>
        <aside className={s.signInDiscreet} aria-labelledby="folia-discretion">
          <h2 id="folia-discretion">{t("discreetTitle")}</h2><p>{t("discreetBody")}</p><p>{t("discreetReferral")}</p>
        </aside>
      </div>
      <div className={s.signInFooter}><span>{t("company")}</span><div className={s.signInEmail}><a href={"mailto:" + investorEmail}>{t("emailCta")} →</a><CopyEmail locale={locale}/></div></div>
    </section>
  </main>;
}
