import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { getRequestLocale } from "@/lib/getRequestLocale";
import { getColumnPage, getColumnPageLocales, columnPagePath } from "@/lib/columns";
import { notFound } from "next/navigation";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { ColumnCollectionJsonLd } from "@/components/seo/ColumnCollectionJsonLd";
import { InheritanceBand } from "@/components/legal/InheritanceBand";
import LegalColumnListContent from "./LegalColumnListContent";


const META_BY_LOCALE: Record<string, { title: string; description: string }> = {
  ja: {
    title: "コラム",
    description:
      "海外に相続人や銀行口座があるときの確認事項、日本の戸籍や預金、相続不動産、遺言・家族信託について四葉行政書士事務所が解説します。",
  },
  en: {
    title: "Column",
    description:
      "Examples and practical guides to working with heirs overseas, obtaining Japanese family records, inheriting homes and savings, and planning with wills and family trusts.",
  },
  "zh-tw": {
    title: "專欄",
    description:
      "透過實例，說明如何與住在海外的家人一起辦理繼承，以及日本戶籍、存款、房屋繼承、遺囑與家族信託的相關手續。",
  },
  zh: {
    title: "专栏",
    description:
      "结合实例，介绍如何与身在海外的家人一起办理继承，以及日本户籍、存款、房产继承、遗嘱和家族信托的相关手续。",
  },
};

export async function generateColumnMetadata(page: number): Promise<Metadata> {
  const locale = await getRequestLocale();
  const m = META_BY_LOCALE[locale] ?? META_BY_LOCALE.ja;
  const availableLocales = await getColumnPageLocales("legal", page);
  if (!availableLocales.includes(locale)) notFound();
  return buildPageMetadata({
    availableLocales,
    businessKey: "legal",
    title: page === 1 ? m.title : `${m.title} | ${page}`,
    description: m.description,
    path: columnPagePath("/legal/column", page),
    locale,
  });
}

export async function renderColumnList(page: number) {
  const locale = await getRequestLocale();
  const result = await getColumnPage("legal", locale, page);
  if (page > result.totalPages) notFound();
  const { columns } = result;
  const m = META_BY_LOCALE[locale] ?? META_BY_LOCALE.ja;

  return (
    <div>
      <BreadcrumbJsonLd businessKey="legal" items={[
        { name: "ホーム", href: "/legal" },
        { name: "コラム", href: "/legal/column" },
      ]} />
      {columns.length > 0 && (
        <ColumnCollectionJsonLd
          businessKey="legal"
          columns={columns}
          page={page}
          pageSize={result.pageSize}
          total={result.total}
          name={m.title}
          description={m.description}
          locale={locale}
        />
      )}
      <LegalColumnListContent columns={columns} page={page} total={result.total} totalPages={result.totalPages} />
      {/* ★2026-08-13 追加：CTA帯（LINE・お問い合わせ・電話）。
          3レーンとも column/[slug]・column・about だけ CtaBand が無く、
          PCでLINEへの導線が出ていなかった。contact / thanks には入れない。 */}
      <div className="mx-auto max-w-3xl px-4">
        <InheritanceBand locale={locale} />
      </div>
    </div>
  );
}
