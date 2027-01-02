import { PhotoTouch } from "@/components/shared/PhotoTouch";
import { SceneLight } from "@/components/shared/SceneLight";
import { overseasContact } from "@/lib/legal/overseas-contact";
import { profile, profilePaths } from "@/lib/uramatsu-inheritance";
import { guideHref } from "@/lib/shared/consultation-guide";
import { ConsultationGuide } from "@/components/shared/ConsultationGuide";
import { CustomerVoicesPreview } from "@/components/shared/CustomerVoices";
import Image from "next/image";
import { ArrowDown, ArrowRight, Earth, House, Feather } from "lucide-react";
import { ReadingArea } from "@/components/legal/InheritanceTools";
import { FAMILY_TRUST_PATH } from "@/lib/legal/family-trust-copy";
import { InheritanceLinks } from "@/components/legal/InheritanceLinks";
import { INHERITANCE_CONTACT } from "@/lib/legal/inheritance-intake";
import { HOME_COPY } from "./home-copy";
import styles from "./LegalHome.module.css";
import type { Metadata } from "next";
import { BCP47_BY_LOCALE, buildPageMetadata } from "@/lib/seo";
import { getRequestLocale } from "@/lib/getRequestLocale";
import { addLocalePrefix } from "@/lib/locale";
import Link from "next/link";
import { CtaBand } from "@/components/shared/CtaBand";
import type { LangCode } from "@/config/languages";
import { SR_BIO } from "@/lib/shared/sr-label";
import { srCredentialLabel } from "@/lib/shared/sr-registration";
import { SR_LAUNCHED } from "@/lib/shared/office";
import { LEGAL_TOP_V10_COPY } from "@/lib/legal/top-copy";
import { getCrossLinks } from "@/lib/cross-links";
import { CrossLinkBanner } from "@/components/shared/CrossLinkBanner";
import { Faq } from "@/components/shared/Faq";

type LegalTopCopy = {
  services: { href: string; label: string; sub: string }[];
  repName: string;
  repBio: string;
  profileLabel: string;
  membershipsHeading: string;
  nav: { href: string; label: string }[];
};

const MEMBERSHIPS = [
  { name: "日本行政書士会連合会", url: "https://www.gyosei.or.jp/" },
  { name: "東京都行政書士会", url: "https://www.tokyo-gyosei.or.jp/" },
  { name: "東京都行政書士会 文京支部", url: "https://gyosei-bunkyo.org/" },
];

const COPY: Record<LangCode, LegalTopCopy> = {
  ja: {
    services: [
      { href: "/legal/services/shogai-fukushi", label: "障害福祉サービスの指定申請", sub: "グループホーム開設を法人設立から運営まで" },
      { href: "/legal/services/visa", label: "在留資格・ビザ申請", sub: "中国語・英語で相談できる申請取次" },
      { href: "/legal/services/gaikokujin-shain", label: "外国人社員の受け入れ", sub: "企業の人事・総務へ。認定証明書から入国後の届出まで" },
      { href: "/legal/services/oyanakiato", label: "親なき後の備え", sub: "障害のあるお子さんの暮らしと実家に備えるご家族へ" },
      { href: "/legal/services/company", label: "会社設立・各種許認可", sub: "外国人の起業・経営管理ビザにも対応" },
      { href: "/legal/services/subsidy", label: "補助金申請サポート", sub: "元記者が書く「伝わる事業計画書」" },
    ],
    repName: "浦松 丈二（うらまつ・じょうじ）",
    repBio:
      `元毎日新聞中国総局長（記者歴34年）。行政書士（登録番号 第25087022号）・宅地建物取引士。${SR_LAUNCHED ? srCredentialLabel("ja") : SR_BIO.ja}。「事実を整理して、伝わる形にする」——記者として34年続けた仕事を、いまは行政書士の書類と申請に注いでいます。`,
    profileLabel: "プロフィール：",
    membershipsHeading: "所属団体",
    nav: [
      { href: "/legal/ryokin", label: "報酬額表" },
      { href: "/legal/nagare", label: "受任の流れ" },
      { href: "/legal/faq", label: "よくある質問" },
      { href: "/legal/column", label: "コラム" },
      { href: "/legal/about", label: "事務所概要" },
    ],
  },
  en: {
    services: [
      { href: "/legal/services/shogai-fukushi", label: "Disability-Welfare Service Designation", sub: "From incorporation to opening and running a group home" },
      { href: "/legal/services/visa", label: "Visa & Residence Status", sub: "Certified application agent—consultations in Chinese and English" },
      { href: "/legal/services/gaikokujin-shain", label: "Bringing Employees from Overseas", sub: "For HR and admin teams—from the certificate of eligibility to post-arrival filings" },
      { href: "/legal/services/company", label: "Company Formation & Licensing", sub: "Also for foreign founders and business-manager visas" },
      { href: "/legal/services/subsidy", label: "Subsidy Application Support", sub: "Business plans that persuade, written by a former journalist" },
    ],
    repName: "Joji Uramatsu",
    // 2026-09-05 月次点検（NEW-SR-3）：社労士表記は SR_BIO.en（SR_LAUNCHED 連動）。12c8022 で en だけ取りこぼしていた
    repBio:
      `Former China General Bureau Chief of the Mainichi Shimbun (34 years as a journalist). Gyoseishoshi (Reg. No. 25087022) and Licensed Real Estate Transaction Specialist. ${SR_LAUNCHED ? srCredentialLabel("en") : SR_BIO.en}. Thirty-four years of turning facts into clear writing now go into every application we file.`,
    profileLabel: "Profile: ",
    membershipsHeading: "Memberships",
    nav: [
      { href: "/legal/ryokin", label: "Fees" },
      { href: "/legal/nagare", label: "How Engagement Works" },
      { href: "/legal/faq", label: "FAQ" },
      { href: "/legal/column", label: "Column" },
      { href: "/legal/about", label: "About the Office" },
    ],
  },
  "zh-tw": {
    services: [
      { href: "/legal/services/shogai-fukushi", label: "障礙福祉服務指定申請", sub: "從法人設立到團體家屋的開設與營運" },
      { href: "/legal/services/visa", label: "在留資格（簽證）申請", sub: "可用中文・英文諮詢的申請取次" },
      { href: "/legal/services/gaikokujin-shain", label: "外籍員工的接受準備", sub: "為企業人事・總務。從在留資格認定證明書到入境後的申報" },
      { href: "/legal/services/company", label: "公司設立・各類許可", sub: "外國人創業・經營管理簽證亦可對應" },
      { href: "/legal/services/subsidy", label: "補助金申請支援", sub: "前記者執筆「能打動人的事業計畫書」" },
    ],
    repName: "浦松 丈二（Uramatsu Joji）",
    repBio:
      `曾任每日新聞中國總局長（記者資歷34年）。行政書士（登錄編號 第25087022號）・宅地建物取引士。${SR_LAUNCHED ? srCredentialLabel("zh-tw") : SR_BIO.zhTw}。「把事實整理成能傳達的形式」——34年的記者功夫，現在傾注於行政書士的文件與申請。`,
    profileLabel: "個人檔案：",
    membershipsHeading: "所屬團體",
    nav: [
      { href: "/legal/ryokin", label: "報酬額表" },
      { href: "/legal/nagare", label: "受任流程" },
      { href: "/legal/faq", label: "常見問題" },
      { href: "/legal/column", label: "專欄" },
      { href: "/legal/about", label: "事務所簡介" },
    ],
  },
  zh: {
    services: [
      { href: "/legal/services/shogai-fukushi", label: "残障福祉服务指定申请", sub: "从法人设立到团体家屋的开设与运营" },
      { href: "/legal/services/visa", label: "在留资格（签证）申请", sub: "可用中文・英文咨询的申请取次" },
      { href: "/legal/services/gaikokujin-shain", label: "外籍员工的接收准备", sub: "为企业人事・总务。从在留资格认定证明书到入境后的申报" },
      { href: "/legal/services/company", label: "公司设立・各类许可", sub: "外国人创业・经营管理签证亦可对应" },
      { href: "/legal/services/subsidy", label: "补助金申请支援", sub: "前记者执笔“能打动人的事业计划书”" },
    ],
    repName: "浦松 丈二（Uramatsu Joji）",
    repBio:
      `曾任每日新闻中国总局长（记者经历34年）。行政书士（登录编号 第25087022号）・宅地建物取引士。${SR_LAUNCHED ? srCredentialLabel("zh") : SR_BIO.zh}。“把事实整理成能传达的形式”——34年的记者功夫，现在倾注于行政书士的文件与申请。`,
    profileLabel: "个人简介：",
    membershipsHeading: "所属团体",
    nav: [
      { href: "/legal/ryokin", label: "报酬额表" },
      { href: "/legal/nagare", label: "受任流程" },
      { href: "/legal/faq", label: "常见问题" },
      { href: "/legal/column", label: "专栏" },
      { href: "/legal/about", label: "事务所简介" },
    ],
  },
};

const TOPICS = [
  { id: "international", Icon: Earth, image: "koseki-ichiranzu", fees: "/legal/ryokin#international" },
  { id: "family-trust", Icon: House, image: "ninni-kouken", fees: FAMILY_TRUST_PATH },
  { id: "will", Icon: Feather, image: "yuigon", fees: "/legal/ryokin#planning" },
] as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const home = HOME_COPY[locale];
  return buildPageMetadata({
    businessKey: "legal",
    title: home.title,
    description: [home.headline, home.partners, home.lead].join(" "),
    path: "/legal",
    locale,
    // absoluteTitle=true 維持：サイトトップ（/・/legal）は title に社名を含める方式で統一しているため、
    // レイアウトの「%s | 四葉行政書士事務所」テンプレートは付与しない（社名重複防止）。
    absoluteTitle: true,
  });
}

export default async function LegalPage() {
  const locale = await getRequestLocale();
  const c = COPY[locale] ?? COPY.ja;
  const v = LEGAL_TOP_V10_COPY[locale];
  const crossLinks = getCrossLinks("/legal", SR_LAUNCHED);
  const foreignCross = crossLinks.find(link => link.id === "C17");
  const ghCross = crossLinks.find(link => link.id === "C18");
  const home = HOME_COPY[locale];
  const [beforeName, afterName] = home.team.split("士業.com");
  const local = (path: string) => addLocalePrefix(path, locale);
  const faqs = [...home.questions, { q: v.laborQuestion, a: SR_LAUNCHED ? v.labor : v.unavailable }];
  return (
    <>
      <ReadingArea>
        <div className={styles.home} lang={BCP47_BY_LOCALE[locale]}>
          <section data-photo-page="legal" className={styles.hero}>
            <div className={styles.spread}>
              <div className={styles.intro}>
                <p className={styles.office} lang="ja">四葉行政書士事務所</p>
                <h1 className="font-serif">{home.headline}</h1>
                <p className={styles.partners}>{home.partners}</p>
                <p className={styles.lead}>{home.lead}</p>
                <div data-photo-press="" className={styles.actions}>
                  <Link className={styles.primary} href={local(INHERITANCE_CONTACT)}>
                    {home.ask}<ArrowRight size={18} aria-hidden />
                  </Link>
                  <a className={styles.more} href="#services">{home.guide}<ArrowDown size={16} aria-hidden /></a>
                </div>
              </div>
              <figure data-photo-touch="" className={styles.cover}>
                <Image src="/images/yotsuba/window.webp" alt="" fill fetchPriority="high" loading="eager"
                  sizes="(min-width: 1472px) 722px, (min-width: 768px) 49vw, 100vw" />
                <SceneLight scene="window" />
                <PhotoTouch controls autoReveal reveal="album" />
              </figure>
            </div>
          </section>
          <nav className={styles.index} aria-label={home.guide} id="services">
            <div className={styles.list}>
              {TOPICS.map(({ id, Icon }) => (
                <a key={id} href={`#${id}`}>
                  <Icon size={29} strokeWidth={1.4} aria-hidden />
                  <span>
                    <strong className="font-serif">{home.topics[id].name}</strong>
                    <span>{home.topics[id].situation}</span>
                  </span>
                  <ArrowDown size={18} aria-hidden />
                </a>
              ))}
            </div>
          </nav>
          <div className={styles.services}>
            <section className={styles.team} aria-labelledby="team-heading">
              <div>
                <h2 className="font-serif" id="team-heading">{home.teamHeading}</h2>
                <InheritanceLinks locale={locale} purposes={["members"]} />
              </div>
              <div>
                <p>{home.timing}</p>
                <p>{beforeName}<span className="whitespace-nowrap">士業.com</span>{afterName}</p>
                <p className={styles.scope}>{home.separate}{locale === "en" ? " " : ""}{home.scope}</p>
              </div>
            </section>
            {TOPICS.map(({ id, image, fees }) => {
              const topic = home.topics[id];
              return (
                <section className={styles.topic} id={id} key={id} aria-labelledby={`title-${id}`}>
                  <Image src={`/hero/legal-${image}-16x9.webp`} alt="" width={800} height={450}
                    sizes="(min-width: 1024px) 415px, (min-width: 768px) 40vw, 90vw" />
                  <div>
                    <h2 id={`title-${id}`} className={styles.label}>{topic.name}</h2>
                    <p className={`font-serif ${styles.example}`}>{topic.example}</p>
                    <p className={styles.support}>{topic.support}</p>
                    {id === "international" &&
                      <Link className={styles.detail} href={local("/legal/services/inheritance#overseas")}>{home.details}</Link>}
                    <div className={styles.actions}>
                      <Link className={styles.ask} href={local(INHERITANCE_CONTACT)}>
                        {topic.ask}<ArrowRight size={17} aria-hidden />
                      </Link>
                      <Link className={styles.more} href={local(fees)}>{topic.fees}<ArrowRight size={16} aria-hidden /></Link>
                    </div>
                  </div>
                </section>
              );
            })}
            <Link className={styles.domestic} href={local("/legal/services/inheritance")}>
              {home.domestic}<ArrowRight size={19} aria-hidden />
            </Link>
          </div>
        </div>
      </ReadingArea>

      <div className="mx-auto max-w-5xl px-4">
        {/* 代表紹介（E-E-A-T） */}
        <section className="mt-10 flex flex-col items-start gap-4 rounded-2xl border border-border bg-surface p-5 sm:flex-row">
          <Image
            src="/staff/uramatsu.webp"
            alt="四葉行政書士事務所 代表 浦松丈二"
            width={160}
            height={213}
            sizes="(min-width: 640px) 160px, 128px"
            className="w-32 flex-shrink-0 rounded-xl object-cover sm:w-40"
          />
          <div>
            <p className="mb-2 text-sm font-semibold text-primary">{v.chineseTitle}</p>
            <h2 className="font-serif text-lg font-semibold text-ink">{c.repName}</h2>
            <p className="mt-2 leading-relaxed text-text">{v.chinese}</p>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">{c.repBio}</p>
            <Link className="mt-2 inline-flex min-h-11 items-center text-sm text-primary underline"
              href={addLocalePrefix("/about/uramatsu", locale) + "#international-references"}>
              {profile[locale].evidence} →
            </Link>
            <Link className="flex min-h-11 items-center text-sm text-primary underline"
              href={addLocalePrefix("/legal/services/inheritance", locale) + "#tax-administrator"}>
              {overseasContact[locale].title} →
            </Link>
            <p className="mt-2 text-xs">
              {c.profileLabel} <Link href={guideHref(addLocalePrefix("/about/uramatsu", locale))} className="text-primary underline">{c.repName}</Link> ／
              <a
                href={profilePaths(locale).samurai}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center text-primary underline"
                hrefLang={locale === "zh" ? "zh-CN" : locale}
              >
                {profile[locale].booking}
              </a>
              ／
              <a
                href="https://www.wikidata.org/wiki/Q139738129"
                target="_blank"
                rel="noreferrer"
                className="text-primary underline"
              >
                Wikidata
              </a>
            </p>
          </div>
        </section>

        <ConsultationGuide source="legal" locale={locale} />

        <div className="mt-10"><Faq bare items={faqs} heading={v.faqTitle} ariaLabel={v.faqTitle} withJsonLd inLanguage={BCP47_BY_LOCALE[locale]} /></div>
        <p className="mt-4 text-sm leading-relaxed text-text-muted">{v.disclaimer}</p>

        <section className="mt-12">
          <h2 className="font-serif text-2xl font-semibold text-ink">{v.otherTitle}</h2>
          <div className="mt-4 grid gap-x-8 sm:grid-cols-2">
            {c.services.map(service => (
              <Link key={service.href} href={local(service.href)}
                className="flex items-center justify-between gap-4 border-b border-border py-4 hover:underline">
                <div>
                  <h3 className="font-semibold text-ink">{service.label}</h3>
                  <p className="mt-1 text-sm text-text-muted">{service.sub}</p>
                </div>
                <ArrowRight className="shrink-0 text-primary" size={17} aria-hidden />
              </Link>
            ))}
          </div>
          <Link href={local("/legal/contact")} className="mt-5 inline-block text-primary underline">{v.contactCta}</Link>
          {SR_LAUNCHED && <p className="mt-6 text-sm leading-relaxed text-text">{v.dual}</p>}
          {foreignCross && <CrossLinkBanner link={foreignCross} lead={v.labor} />}
          {ghCross && <CrossLinkBanner link={ghCross} lead={v.ghLabor} />}
        </section>
        <CustomerVoicesPreview businessKey="legal" locale={locale} />

        {/* 所属団体（固有名詞＝全ロケール日本語正式名） */}
        <section className="mt-10 rounded-2xl border border-border bg-surface p-4 text-sm">
          <h2 className="font-serif text-base font-semibold text-ink">{c.membershipsHeading}</h2>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-primary">
            {MEMBERSHIPS.map((m) => (
              <li key={m.url}>
                <a href={m.url} target="_blank" rel="noreferrer" className="underline">
                  {m.name}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* 導線 */}
        <nav aria-label="site links" className="mt-10 flex flex-wrap gap-x-4 gap-y-1 text-sm text-primary">
          {c.nav.map((n) => (
            <Link key={n.href} href={addLocalePrefix(n.href, locale)} className="underline">
              {n.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* 既存の言語別問い合わせ導線 */}
      <div className="mx-auto max-w-5xl px-4">
        <CtaBand businessKey="legal" sharedLine />
      </div>
      {/* いい相続との相互リンクは TenantLayout のフッター（資格表記の直下）へ移設した
          （浦松指示 2026-08-07）。このページ固有の実装は持たない。 */}
    </>
  );
}
