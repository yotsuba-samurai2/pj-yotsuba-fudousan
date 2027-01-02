import type { Metadata } from "next";
import { TenantLayoutShell } from "@/components/layout/TenantLayout";
import { OrganizationJsonLd } from "@/components/seo/OrganizationJsonLd";
import { fetchTranslations } from "@/lib/getTranslationData";
import { OFFICE_COPY } from "@/lib/legal/office-copy";
import { legalSocial, getNestedValue, BUSINESS_SEO, BUSINESS_URLS, SITE_URL } from "@/lib/seo";
import { getRequestLocale } from "@/lib/getRequestLocale";
import type { LangCode } from "@/config/languages";
import { getColumnLanguageIndex } from "@/lib/column-language-index";

export async function generateMetadata(): Promise<Metadata> {
  // 旧実装のCookie参照はリクエストAPI＝配下全ルートを動的化するため、
  // [locale] ルートセグメント（root params）から取得する（SEO監査2026-08-24 P0-1）
  const locale: LangCode = await getRequestLocale();
  const t = await fetchTranslations(locale);

  const title = OFFICE_COPY[locale].short + " | 四葉行政書士事務所";
  const template = getNestedValue(t, "legal.meta.titleTemplate") || "%s | 四葉行政書士事務所";
  const { description, image, alt } = legalSocial(locale);
  const biz = BUSINESS_SEO.legal;
  const url = BUSINESS_URLS.legal;

  return {
    metadataBase: new URL("https://luck428gyosei.com"),
    title: { default: title, template },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: biz.name,
      locale: locale === "ja" ? "ja_JP" : locale === "en" ? "en_US" : locale === "zh-tw" ? "zh_TW" : "zh_CN",
      type: "website",
      // 行政書士サイト既定のOG画像（SEO監査2026-08-24 P1-4：旧実装は og:image なし）。
      // 相対パスだと本layoutの metadataBase（luck428gyosei.com）で解決されるため、
      // 正規ホスト（luck428.com）の絶対URLで出力する
      images: [
        { url: `${SITE_URL}${image}`, width: 1200, height: 630, alt },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: `${SITE_URL}${image}`, alt }],
    },
  };
}

export default async function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const columnLocales = await getColumnLanguageIndex("legal");
  return (
    <TenantLayoutShell businessKey="legal" columnLocales={columnLocales}>
      <OrganizationJsonLd businessKey="legal" locale={await getRequestLocale()} />
      {/* WebSiteノードは出力しない（SEO監査2026-08-24 P1-1）：Googleのサイト名はホスト単位のため、
          サブディレクトリ /legal に別サイト名を主張しない。サイト名＝「四葉グループ」は
          (realestate)/layout.tsx の WebSiteJsonLd が1箇所で出力する。事業体は LegalService（Organization）で表現 */}
      {children}
    </TenantLayoutShell>
  );
}
