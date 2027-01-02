// /legal/about（事務所概要）＝フェーズI多言語化（2026-07-10）
// 本文＝LegalAboutPageContent（全文t()＝Firestore翻訳済み）＝触らない。ここはメタ＋パンくずのみCOPY化。
// メタtitleは全ロケール「事務所概要」相当（realestateの/aboutは「会社概要」のまま＝別事業体）。
// 業際：メタから社労士側の用語を除去（「補助金」のみ使用）。
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { getRequestLocale } from "@/lib/getRequestLocale";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import LegalAboutPageContent from "./LegalAboutPageContent";
import type { LangCode } from "@/config/languages";
import { InheritanceBand } from "@/components/legal/InheritanceBand";

// metaTitle：Bing Webmaster Tools「タイトルが短すぎる」対応（2026-07-25）＝地域（文京区小日向・
// 茗荷谷駅徒歩5分）＋士業（行政書士）を足して最終表示30〜40字に。社名はレイアウトのtitleテンプレート
// （%s | 四葉行政書士事務所）が付与＝ここでは書かない（重複防止）。
// title は表示ラベル（パンくず）専用＝長文化しない（JSON-LDのBreadcrumb名が崩れるため）。
const COPY: Record<
  LangCode,
  { title: string; metaTitle: string; desc: string; home: string }
> = {
  ja: {
    title: "事務所概要",
    metaTitle: "事務所概要｜文京区小日向・茗荷谷駅徒歩5分の行政書士",
    desc: "東京・文京区の四葉行政書士事務所。代表の浦松丈二が、台湾や米国など海外にご家族がいる相続、日本の戸籍収集や遺産分割協議書の作成についてご相談を承ります。",
    home: "ホーム",
  },
  en: {
    title: "About the Office",
    metaTitle: "About the Office | Administrative Scrivener in Bunkyo, Tokyo",
    desc: "Joji Uramatsu of Yotsuba Gyoseishoshi Office in Bunkyo, Tokyo helps families with heirs in Taiwan, the US and elsewhere gather Japanese family records and prepare estate division agreements.",
    home: "Home",
  },
  "zh-tw": {
    title: "事務所簡介",
    metaTitle: "事務所簡介｜文京區小日向・茗荷谷站步行5分鐘的行政書士",
    desc: "東京文京區四葉行政書士事務所代表浦松丈二，為家人住在台灣、美國等海外地區的您，提供日本戶籍蒐集及遺產分割協議書製作的諮詢。",
    home: "首頁",
  },
  zh: {
    title: "事务所简介",
    metaTitle: "事务所简介｜文京区小日向・茗荷谷站步行5分钟的行政书士",
    desc: "东京文京区四叶行政书士事务所代表浦松丈二，为家人住在台湾、美国等海外地区的您，提供日本户籍收集和遗产分割协议书制作方面的咨询。",
    home: "首页",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const c = COPY[locale] ?? COPY.ja;
  return buildPageMetadata({
    businessKey: "legal",
    title: c.metaTitle,
    description: c.desc,
    path: "/legal/about",
    locale,
  });
}

export default async function LegalAboutPage() {
  const locale = await getRequestLocale();
  const c = COPY[locale] ?? COPY.ja;
  return (
    <div>
      <BreadcrumbJsonLd businessKey="legal" items={[
        { name: c.home, href: "/legal" },
        { name: c.title, href: "/legal/about" },
      ]} />
      <LegalAboutPageContent />
      {/* ★2026-08-13 追加：CTA帯（LINE・お問い合わせ・電話）。
          3レーンとも column/[slug]・column・about だけ CtaBand が無く、
          PCでLINEへの導線が出ていなかった。contact / thanks には入れない。 */}
      <div className="mx-auto max-w-3xl px-4">
        <InheritanceBand locale={locale} />
      </div>
    </div>
  );
}
