import { photoForColumn } from "@/lib/column-photos";
import { notFound } from "next/navigation";
import {
  getLaborColumnBySlug,
  getLaborColumns,
  getLocalizedColumn,
  isLocaleAllowed,
} from "@/lib/columns";
import { buildPageMetadata } from "@/lib/seo";
import { getRequestLocale } from "@/lib/getRequestLocale";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { BlogPostingJsonLd } from "@/components/seo/BlogPostingJsonLd";
import { FAQJsonLd } from "@/components/seo/FAQJsonLd";
import { SpeakableJsonLd } from "@/components/seo/SpeakableJsonLd";
import { CtaBand } from "@/components/shared/CtaBand";
import { OverseasTaxReference } from "@/components/labor/OverseasTaxReference";
import { ZehitomoLinks } from "@/components/labor/ZehitomoLinks";

import { LaborColumnDetailPageContent } from "./PageContent";
import type { Metadata } from "next";
import type { LangCode } from "@/config/languages";
import { getColumnLinkOverrides } from "@/lib/column-link-overrides";
import { getColumnIllustrationAlt, resolveColumnIllustration } from "@/lib/column-illustrations";


type Props = { params: Promise<{ slug: string }> };

// コラムはDBの記事でコードのデプロイと独立に増えるため、詳細はオンデマンド生成にする
// （物件詳細と同じ）。全記事×4言語をビルドのたびに事前生成すると、東京のDBへの往復が
// 約1,400ページ分かかり、Vercel のビルドが約30分になっていた（2026-09-23）。
// 生成後は [locale]/layout.tsx の revalidate（1時間）と /api/admin/revalidate で更新される。
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const base = await getLaborColumnBySlug(slug);
  if (!base) return {};
  const locale: LangCode = await getRequestLocale();
  if (!isLocaleAllowed(base, locale)) return {};
  const col = getLocalizedColumn(base, locale);
  const illustration = resolveColumnIllustration(base);
  return buildPageMetadata({
    businessKey: "labor",
    title: col.title,
    description: col.excerpt,
    path: `/labor/column/${col.slug}`,
    keywords: col.keywords,
    type: "article",
    publishedTime: col.date,
    modifiedTime: col.modifiedDate ?? col.date,
    section: col.category,
    image: illustration.src,
    locale,
    // hreflang を公開ロケールのみに限定（未公開ロケールの404 URLをGoogleに広告しない）。
    availableLocales: base.locales,
  });
}

export default async function LaborColumnDetailPage({ params }: Props) {
  const { slug } = await params;
  const base = await getLaborColumnBySlug(slug);
  if (!base) notFound();

  const locale: LangCode = await getRequestLocale();
  if (!isLocaleAllowed(base, locale)) notFound();
  const col = getLocalizedColumn(base, locale);
  const resolvedIllustration = resolveColumnIllustration(base);
  const illustration = {
    ...resolvedIllustration,
    photo: photoForColumn(base.business, slug),
    alt: getColumnIllustrationAlt(resolvedIllustration, locale, col.title),
  };

  const [allLaborColumns, linkOverrides] = await Promise.all([
    getLaborColumns(locale),
    getColumnLinkOverrides(col.content),
  ]);
  const sorted = [...allLaborColumns].sort((a, b) =>
    b.date.localeCompare(a.date),
  );
  const idx = sorted.findIndex((c) => c.slug === slug);
  const prev = idx < sorted.length - 1 ? sorted[idx + 1] : null;
  const next = idx > 0 ? sorted[idx - 1] : null;

  return (
    <div>
      <BlogPostingJsonLd
        businessKey="labor"
        column={col}
        image={illustration.src}
        locale={locale}
      />
      <BreadcrumbJsonLd
        businessKey="labor"
        items={[
          { name: "ホーム", href: "/labor" },
          { name: "コラム", href: "/labor/column" },
          { name: col.title, href: `/labor/column/${col.slug}` },
        ]}
      />
      {col.faq && col.faq.length > 0 && <FAQJsonLd items={col.faq} />}
      <SpeakableJsonLd
        businessKey="labor"
        path={`/labor/column/${col.slug}`}
        headline={col.title}
        summary={col.excerpt}
      />
      <LaborColumnDetailPageContent
        col={col}
        prev={prev}
        next={next}
        linkOverrides={linkOverrides}
        illustration={illustration}
      />
      <OverseasTaxReference slug={slug} locale={locale} />
      {/* ★2026-08-13 追加：コラム記事の末尾にCTA帯を置く。
          3レーンとも column/[slug]・column・about にだけ CtaBand が無く、
          PCではLINEへの導線が出ていなかった（SPは MobileStickyBar があるので出る）。
          コラムは検索・AIから直接入ってくる入口で、読み終えた直後がいちばん動く。
          contact / thanks には入れない（フォームの前後で導線が割れるため）。 */}
      <div className="mx-auto max-w-3xl px-4">
        <CtaBand businessKey="labor" />
      </div>
      {locale === "ja" && slug === "sharoushi-komonryo-nan-no-taika" && <ZehitomoLinks />}
    </div>
  );
}
