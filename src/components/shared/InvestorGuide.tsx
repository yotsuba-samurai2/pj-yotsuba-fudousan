import Link from "next/link";
import type { LangCode } from "@/config/languages";
import { addLocalePrefix } from "@/lib/locale";
const COPY: Record<LangCode, { heading: string; description: string; match: string; inquire: string; join: string; hearing: string; premium: string; premiumText: string; consult: string; annex: string }> = {
  ja: { heading: "非公開物件とは？", description: "売主様のご意向などにより、一般には公開されない物件です。四葉不動産では、土地・一棟ビル・マンション・戸建て・区分など、常時300件以上の非公開物件情報を取り扱っています。", match: "ご予算や投資目的、ご希望のエリアに応じて物件をご紹介します。", inquire: "非公開物件について問い合わせる", join: "四葉倶楽部に入会する", hearing: "※入会に先立ち、簡単なヒアリングを行います。", premium: "四葉倶楽部プレミア 別館", premiumText: "30億円以上の大型不動産を対象とした投資家向けコーナーです。ホテル、一棟ビル、大型収益物件、開発用地などを扱います。", consult: "30億円以上の投資案件について相談する", annex: "招待を受けた方は別館へ" },
  en: { heading: "What are off-market properties?", description: "These properties are not generally made public, for reasons such as the seller's wishes. Yotsuba Real Estate handles information on more than 300 off-market properties at any time, including land, entire buildings, apartments, houses and individual units.", match: "We introduce properties suited to your budget, investment goals and preferred areas.", inquire: "Ask about off-market properties", join: "Join Yotsuba Club", hearing: "A brief interview is held before joining.", premium: "Yotsuba Club Premium Annex", premiumText: "A special investor corner for large properties of JPY 3 billion or more, including hotels, entire buildings, large income properties and development land.", consult: "Consult about investments of JPY 3 billion or more", annex: "Invited members: enter the Annex" },
  "zh-tw": { heading: "什麼是非公開物件？", description: "因賣方意願等原因，這些物件不向一般大眾公開。四葉不動產常時掌握300件以上非公開物件資訊，包括土地、整棟大樓、公寓、獨棟住宅及區分所有物件。", match: "我們依照您的預算、投資目的及希望地區介紹物件。", inquire: "洽詢非公開物件", join: "加入四葉俱樂部", hearing: "※入會前將進行簡單訪談。", premium: "四葉俱樂部 Premium 別館", premiumText: "專為30億日圓以上大型不動產設立的投資者專區，涵蓋飯店、整棟大樓、大型收益物件及開發用地等。", consult: "洽詢30億日圓以上投資案件", annex: "受邀者前往別館" },
  zh: { heading: "什么是非公开房源？", description: "由于卖方意愿等原因，这些房源不向公众公开。四叶不动产常时掌握300件以上非公开房源信息，包括土地、整栋楼、公寓、独栋住宅及区分所有房源。", match: "我们根据您的预算、投资目的及意向区域介绍房源。", inquire: "咨询非公开房源", join: "加入四叶俱乐部", hearing: "※入会前将进行简单访谈。", premium: "四叶俱乐部 Premium 别馆", premiumText: "面向30亿日元以上大型不动产的投资者专区，涵盖酒店、整栋楼、大型收益房产和开发用地等。", consult: "咨询30亿日元以上投资项目", annex: "受邀者前往别馆" },
};
const ANNEX_NOTE: Record<LangCode, string> = {
  ja: "30億円以上の案件はご相談いただけます。別館での物件表示は現行基準（原則30億円以上）に従います。",
  en: "Inquiries from JPY 3 billion are welcome. Listings in the Annex follow the current criteria (generally JPY 3 billion or more).",
  "zh-tw": "歡迎洽詢30億日圓以上的案件。別館物件顯示依現行標準（原則上30億日圓以上）。",
  zh: "欢迎咨询30亿日元以上的项目。别馆房源显示遵循现行标准（原则上30亿日元以上）。",
};
const button = "inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const secondary = "inline-flex min-h-12 items-center justify-center rounded-lg border border-primary px-5 py-3 text-sm font-semibold text-primary-dark hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
export function InvestorGuide({ locale }: { locale: LangCode }) {
  const c = COPY[locale] ?? COPY.ja;
  const contact = (intent: string) => addLocalePrefix(`/contact?intent=${intent}`, locale);
  return (
    <div className="my-10 grid gap-6">
      <section aria-labelledby="off-market-heading" className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <h2 id="off-market-heading" className="font-serif text-2xl font-bold text-ink">{c.heading}</h2>
        <p className="mt-4 leading-relaxed text-text">{c.description}</p>
        <p className="mt-3 leading-relaxed text-text">{c.match}</p>
        <div className="mt-5 flex flex-wrap gap-3"><Link href={contact("off-market")} className={button}>{c.inquire}</Link><Link href={contact("club-join")} className={secondary}>{c.join}</Link></div>
        <p className="mt-3 text-sm text-text-muted">{c.hearing}</p>
      </section>
      <section aria-labelledby="premium-heading" className="rounded-2xl border border-primary bg-surface p-6 sm:p-8">
        <h2 id="premium-heading" className="font-serif text-2xl font-bold text-ink">{c.premium}</h2>
        <p className="mt-4 leading-relaxed text-text">{c.premiumText}</p>
      <p className="mt-3 text-sm text-text-muted">{ANNEX_NOTE[locale] ?? ANNEX_NOTE.ja}</p>
        <div className="mt-5 flex flex-wrap gap-3"><Link href={contact("large-investment")} className={button}>{c.consult}</Link><a href={`/club-annex?lang=${locale}`} className={secondary}>{c.annex}</a></div>
      </section>
    </div>
  );
}
