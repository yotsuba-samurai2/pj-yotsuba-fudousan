import { overseasContact, references } from "@/lib/legal/overseas-contact";
import { profile, profilePaths } from "@/lib/uramatsu-inheritance";
import Image from "next/image";
import { InheritanceFeeExamples } from "../../ryokin/InheritanceFees";
import { InheritanceLinks, ProfessionalInquiry } from "@/components/legal/InheritanceLinks";
import { InheritanceExamples } from "@/components/shared/InheritanceExamples";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { getRequestLocale } from "@/lib/getRequestLocale";
import { addLocalePrefix } from "@/lib/locale";
import { guideHref } from "@/lib/shared/consultation-guide";
import Link from "next/link";
import { LegalServicePage, H2 } from "@/components/shared/LegalServicePage";
import { ReadingArea, CopyButton, SampleMessage } from "@/components/legal/InheritanceTools";
import { destinationCopy, ESTIMATE_CONTACT, HOUSE_CONTACT, INHERITANCE_CONTACT, intake } from "@/lib/legal/inheritance-intake";
import { LineLink } from "@/components/shared/LineLink";
import { TelLink } from "@/components/shared/TelLink";
import { OFFICE } from "@/lib/shared/office-public";
import { GROUP_SITE_ORIGIN, groupLogoDimensions } from "@/config/group";
import { guide } from "./guide";
import type { LangCode } from "@/config/languages";

type InheritanceCopy = {
  metaTitle: string;
  crumbLabel: string;
  heroAlt: string;
  jizenJunbiColumnLabel?: string;
  registrationNote: string;
  internalLinks: { href: string; label: string }[];
};

const COPY: Record<LangCode, InheritanceCopy> = {
  ja: {
    metaTitle: "相続・遺言の書類作成｜四葉行政書士事務所",
    crumbLabel: "相続・遺言・信託",
    heroAlt: "相続の手続きのイメージ（家系図・和風家屋・書類）",
    jizenJunbiColumnLabel:
      "相続が起きる前に——帰省中に集めておく書類（売買契約書・建築確認済証）｜四葉不動産のコラム",
    registrationNote:
      "相続登記は、自分が相続人になったことと、その不動産の所有権を相続で取得したことの両方を知った日から、原則3年以内に申請します。2024年4月1日より前に両方を知っていた未登記の不動産は、原則2027年3月31日までです。両方を知ったのが2024年4月1日以降なら、相続がそれ以前に始まっていても、知った日から原則3年以内です。",
    internalLinks: [
      { href: "/legal/services/oyanakiato", label: "親なき後の備え｜障害のある子と実家をどうするか" },
      { href: "/legal/ryokin", label: "報酬額表" },
      { href: "/legal/nagare", label: "受任の流れ" },
      { href: "/legal/faq", label: "よくある質問" },
    ],
  },
  en: {
    metaTitle: "Inheritance & Will Document Preparation｜四葉行政書士事務所",
    crumbLabel: "Inheritance, Wills & Trusts",
    heroAlt: "Imagery of inheritance procedures: a family tree, a traditional Japanese house, and documents",
    registrationNote:
      "In principle, apply to register inherited property in Japan within three years of learning both that you are an heir and that you inherited ownership of the property. If you knew both before April 1, 2024 and the property remains unregistered in your name, the deadline is generally March 31, 2027. If you learned both on or after April 1, 2024, the three-year period runs from the date you learned both, even if the inheritance began earlier.",
    internalLinks: [
      { href: "/legal/ryokin", label: "Fees" },
      { href: "/legal/nagare", label: "How Engagement Works" },
      { href: "/legal/faq", label: "FAQ" },
    ],
  },
  "zh-tw": {
    metaTitle: "繼承・遺囑文件製作｜四葉行政書士事務所",
    crumbLabel: "繼承・遺囑・信託",
    heroAlt: "繼承手續的意象（家系圖・日式家屋・文件）",
    registrationNote:
      "原則上，應自知道自己是繼承人，且知道自己因繼承取得該筆不動產所有權之日起3年內，申請日本的繼承登記。若在2024年4月1日前已知悉這兩件事、但尚未登記，原則上應最遲於2027年3月31日提出申請。若於2024年4月1日當天或之後才知悉這兩件事，即使繼承早已開始，仍自知悉之日起算3年。",
    internalLinks: [
      { href: "/legal/ryokin", label: "報酬額表" },
      { href: "/legal/nagare", label: "受任流程" },
      { href: "/legal/faq", label: "常見問題" },
    ],
  },
  zh: {
    metaTitle: "继承・遗嘱文件制作｜四葉行政書士事務所",
    crumbLabel: "继承・遗嘱・信托",
    heroAlt: "继承手续的意象（家系图・日式家屋・文件）",
    registrationNote:
      "原则上，应在知道自己是继承人、且知道自己因继承取得该不动产所有权之日起3年内，申请日本的继承登记。如在2024年4月1日前已知晓这两项事实但尚未登记，原则上应于2027年3月31日之前（含当天）提出申请。如在2024年4月1日当天或之后才知晓这两项事实，即使继承早已开始，仍从知晓之日起计算3年。",
    internalLinks: [
      { href: "/legal/ryokin", label: "报酬额表" },
      { href: "/legal/nagare", label: "受任流程" },
      { href: "/legal/faq", label: "常见问题" },
    ],
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const c = COPY[locale] ?? COPY.ja;
  return buildPageMetadata({
    businessKey: "legal",
    title: c.metaTitle,
    description: guide[locale].lead,
    path: "/legal/services/inheritance",
    locale,
    absoluteTitle: true,
  });
}

export default async function Page() {
  const locale = await getRequestLocale();
  const c = COPY[locale] ?? COPY.ja;
  const g = guide[locale];
  const contact = overseasContact[locale];
  const t = intake[locale];
  const office = destinationCopy(locale, "legal");
  const local = (path: string) => addLocalePrefix(path, locale);
  const fees = (id: string) => local("/legal/ryokin#" + id);
  const link = "inline-flex min-h-11 items-center py-2 text-sm font-semibold text-primary underline underline-offset-4";
  const primary = "inline-flex min-h-12 items-center justify-center rounded-lg bg-primary-dark px-5 py-3 text-center font-semibold text-white hover:bg-primary";
  const ask = <Link className={primary} href={local(INHERITANCE_CONTACT)}>{g.ask}</Link>;
  const line = <LineLink className={link} location="page_cta" page="inheritance">{t.line}</LineLink>;
  const directions = ["taiwan-heirs", "taiwan-accounts", "us-heirs", "us-accounts"];
  return (
    <LegalServicePage
      slug="inheritance"
      crumbLabel={c.crumbLabel}
      footerContent={
        <section className="pb-14">
          <div className="border-t border-border pt-6">
            <Image src="/yotsuba/legal-horizontal.png" alt="四葉行政書士事務所" {...groupLogoDimensions.legal.horizontal}
              sizes="220px" className="h-10 w-auto max-w-full object-contain object-left" />
            <h2 className="mt-4 font-serif text-xl font-semibold">{t.title}</h2>
            <p className="mt-2 text-sm leading-6">{t.caution}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
              {locale === "ja" && line}
              {ask}
              {locale !== "ja" && line}
              <TelLink className={link} location="cta_band" phone="+81361619428">+81 3-6161-9428</TelLink>
            </div>
          </div>
          <ProfessionalInquiry locale={locale} />
          <InheritanceLinks locale={locale} purposes={["members", "guide", "memo"]} />
        </section>
      }
      serviceName={office.title}
      heroAlt={c.heroAlt}
      introFirst
      h1={g.heading}
      lead={
        <ReadingArea>
          <p>{g.lead}</p>
          <div className="mt-5 grid gap-2 sm:flex sm:flex-wrap">
            {locale === "ja" && line}
            {ask}
            <Link className="inline-flex min-h-12 items-center justify-center rounded-lg border border-primary px-5 py-2 font-semibold text-primary" href="#fee-examples">
              {g.fees}
            </Link>
          </div>
          <div className="flex flex-wrap gap-x-5">
            {locale !== "zh" && locale !== "ja" && line}
            <a className={link + " max-w-full [overflow-wrap:anywhere]"} href={`mailto:${OFFICE.email}`}>{OFFICE.email}（{office.shared}）</a>
            {locale === "zh" && line}
          </div>
          <p className="text-sm leading-6 text-text-muted">{t.caution}</p>
          <SampleMessage locale={locale} text={g.sample} />
          <p className="my-3 border-l-2 border-[#2D6A4F] pl-4 text-sm leading-6">{g.place}</p>
          <nav aria-label={c.crumbLabel} className="flex flex-wrap gap-x-4 border-t border-border py-1">
            <a className={link} href="#inheritance-examples">{g.examples}</a>
            <a className={link} href="#home">{g.homeLink}</a>
            <a className={link} href="#scope">{g.bank}</a>
            <a className={link} href="#overseas">{g.international}</a>
            <a className={link} href="#planning">{g.plans}</a>
            <a className={link} href="#faq">{g.faq}</a>
          </nav>
        </ReadingArea>
      }
      internalLinks={c.internalLinks}
    >
      <ReadingArea>
        <div className="space-y-9 leading-7 [&_section]:scroll-mt-28 [&_h3]:font-semibold [&_h3]:text-primary-dark">
          <section id="scope">
            <H2>{g.scope}</H2>
            <p className="mt-3">{g.work}</p>
            <Link className={link} href="#fee-examples">{g.fees}</Link>
            <h3 className="mt-3">{g.bank}</h3>
            <p id="remittance" className="mt-1 scroll-mt-28">{g.bankText}</p>
            <Link className={link} href={fees("bank")}>{g.bank} · {g.detail}</Link>
          </section>

          <InheritanceExamples locale={locale} documentActions={
            <div className="mt-3 flex flex-wrap items-center gap-x-6 text-sm">
              <a className={link} href="#fee-examples">{g.fees}</a>
              <Link href={local(ESTIMATE_CONTACT)} className={primary}>{g.estimate}</Link>
              <Link href={fees("international")} className={link}>{g.feesIntl}</Link>
            </div>
          } />

          <InheritanceFeeExamples locale={locale} detailLabel={g.detail} />

          <section id="overseas" className="scroll-mt-28">
            <H2>{g.international}</H2>
            {(locale === "en" ? [2, 3, 0, 1] : [0, 1, 2, 3]).map(index => {
              const id = directions[index];
              const [heading, text] = g.countries[index];
              const family = index < 2 ? "zh-tw" : "en";
              const url = addLocalePrefix("/legal/services/inheritance#" + id, family);
              return (
                <section key={id} id={id} className="mt-5 border-t border-border pt-4">
                  <h3>{heading}</h3>
                  <p className="mt-2">{text}</p>
                  <CopyButton locale={locale} label={g.share[index < 2 ? 0 : 1]} text={GROUP_SITE_ORIGIN + url} />
                </section>
              );
            })}
            <div className="mt-3 flex flex-wrap items-center gap-x-6">
              <Link className={link} href={fees("international")}>{g.feesIntl}</Link>
              <Link className={link} href={local(INHERITANCE_CONTACT)}>{g.other}</Link>
            </div>
          </section>

          <article id="tax-administrator" className="scroll-mt-24 rounded-xl border border-border p-5 sm:p-7">
            <H2>{contact.title}</H2>
            <p className="mt-3 font-medium">{contact.lead}</p>
            <h3 className="mt-5">{contact.column}</h3>
            <p className="mt-2">{contact.example}</p>
            <h3 className="mt-5">{contact.q1}</h3>
            <p className="mt-2">{contact.a1}</p>
            <h3 id="domestic-contact" className="mt-5 scroll-mt-24">{contact.q2}</h3>
            <p className="mt-2">{contact.a2}</p>
            <p className="mt-5 border-t border-border pt-4">{contact.next}</p>
            <Link className={link} href={local(INHERITANCE_CONTACT)}>{g.ask} →</Link>
            <p className="mt-3 text-sm text-text-muted">{({ ja: "出典確認日", "zh-tw": "資料查閱日期", zh: "资料查阅日期", en: "Sources checked" } as const)[locale]} <time dateTime="2027-01-01">2027-01-01</time></p>
            <ul className="mt-3 flex flex-wrap gap-x-5">
              {references.map((url, i) => (
                <li key={url}><a className={link} href={url} hrefLang="ja" rel="noreferrer">{contact.sources[i]}</a></li>
              ))}
            </ul>
          </article>

          <section id="home" className="rounded-xl bg-primary-tint p-5 sm:p-7">
            <H2>{g.home}</H2>
            <dl className="my-4 space-y-3">
              {g.states.map(([label, text]) => (
                <div key={label} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-4">
                  <dt className="font-semibold text-primary-dark">{label}</dt>
                  <dd className="text-sm leading-6">{text}</dd>
                </div>
              ))}
            </dl>
            <Link className={link} href={local(INHERITANCE_CONTACT)}>{office.title}｜{office.operator}</Link>
            <p className="mt-5 border-t border-primary/20 pt-4 text-sm leading-6">{g.notice}</p>
            <Link prefetch={false} className={link} href={guideHref(local("/souzoku"))} rel="noreferrer">{g.property}</Link>
            <p>
              <Link prefetch={false} className={link} href={guideHref(local(HOUSE_CONTACT))} rel="noreferrer">
                {g.house}
              </Link>
            </p>
            {locale === "zh-tw" && <p><Link prefetch={false} className={link} href={guideHref("/zh-tw/souzoku/taiwan")} rel="noreferrer">台灣家屬辦理日本繼承的第一步</Link></p>}
            {locale === "ja" && <>
              <p><Link prefetch={false} className={link} href={guideHref("/souzoku/chinese")} rel="noreferrer">中国語で相談できる不動産相続</Link></p>
              <p><Link prefetch={false} className={link} href={guideHref("/column/obon-kisei-jikka-tanaoroshi")} rel="noreferrer">{c.jizenJunbiColumnLabel}</Link></p>
            </>}
            <p className="mt-3 text-sm leading-6 text-text-muted">{c.registrationNote}</p>
          </section>

          <section id="planning" className="scroll-mt-28">
            <H2>{g.plans}</H2>
            <p className="mt-2">{g.planText}</p>
            <Link className={link} href={fees("planning")}>{g.detail}</Link>
            <p><Link className={link} href={fees("family-trust")}>
              {{ ja: "家族信託の料金", en: "Family trust fees", "zh-tw": "家族信託收費", zh: "家族信托费用" }[locale]}
            </Link></p>
          </section>
          <section id="faq">
            <H2>{g.faq}</H2>
            <h3 className="mt-4">{g.travel}</h3>
            <p className="mt-2">{g.answer}</p>
            <h3 className="mt-4">{g.roles}</h3>
            <p className="mt-2">{g.terms}</p>
            <p className="my-4 text-sm text-text-muted">{g.disclaimer}</p>
            <p><Link className={link} href={guideHref(local("/about/uramatsu"))}>浦松丈二 · 四葉行政書士事務所</Link></p>
            <a className={link} href={profilePaths(locale).samurai} hrefLang={locale === "zh" ? "zh-CN" : locale} rel="noreferrer">
              {profile[locale].booking}
            </a>
          </section>
        </div>
      </ReadingArea>
    </LegalServicePage>
  );
}
