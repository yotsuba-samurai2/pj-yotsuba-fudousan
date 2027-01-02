"use client";

import { OFFICE_COPY } from "@/lib/legal/office-copy";
import { PhotoTouch } from "@/components/shared/PhotoTouch";
import Image from "next/image";
import essay from "@/components/column/PhotoEssay.module.css";

import { LocaleLink as Link } from "@/components/ui/LocaleLink";
import { ArrowRight } from "lucide-react";
import { ColumnPagination } from "@/components/column/ColumnPagination";
import { useTranslation } from "@/hooks/useTranslation";
import type { ColumnSummary } from "@/lib/column-shared";

type Props = {
  /** server（page.tsx）で取得・ローカライズ済みのコラム配列。SSR HTML にリンクを出すため props で受け取る */
  columns: ColumnSummary[];
  page: number;
  total: number;
  totalPages: number;
};

export default function LegalColumnListContent({ columns, page, total, totalPages }: Props) {
  const { t, locale } = useTranslation();
  // Only use articles already published in this locale on this page.
  const topics = [
    { match: /国際相続|跨境[繼继]承|國際繼承|国际继承|cross.border|international inheritance/i, anchor: "overseas" },
    { match: /相続不動産|実家の相続|相続預金|預金の相続|(?:繼承|继承).*(?:房|存款)|inherit.*(?:home|property|savings)/i, anchor: "home" },
    { match: /遺言|遺囑|遗嘱|家族信[託托]|\bwills?\b|family trusts?/i, anchor: "planning" },
  ];

  return (
    <>
      <section data-photo-page="journal" className={essay.journal}>
        <div>
          <p className={essay.kicker}>COLUMN</p>
          <h1>{t("legal.columnPage.title")}</h1>
          <p>{t("legal.columnPage.heroDescription1")}</p>
        </div>
        <figure data-photo-touch="" data-light="morning"><Image src="/images/yotsuba/cliff.webp" alt="" fill sizes="(max-width: 760px) 100vw, 52vw" loading="eager" fetchPriority="high" /><PhotoTouch controls reveal="album" /></figure>
      </section>

      <nav className="mx-auto mt-8 flex max-w-4xl flex-wrap gap-4 px-4" aria-label={t("legal.columnPage.title")}>
        {topics.map(({ match, anchor }, index) => {
          const article = columns.find(col => match.test(col.title));
          return <Link key={anchor} className="rounded-xl border border-border px-4 py-3 text-primary underline"
            href={article ? `/legal/column/${article.slug}` : `/legal/services/inheritance#${anchor}`}>
            {OFFICE_COPY[locale].topics[index]}
          </Link>;
        })}
      </nav>
      <section className="py-14 sm:py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {columns.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-surface p-12 text-center sm:p-16">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <ArrowRight size={24} className="text-primary" />
              </div>
              <p className="text-lg font-semibold">{t("common.column.emptyTitle")}</p>
              <p className="mt-2 text-sm text-text-muted">{t("common.column.emptyDescription")}</p>
            </div>
          ) : (
            <>
              <div className={essay.articles}>
                {columns.map((col) => (
                  <Link key={col.slug} href={`/legal/column/${col.slug}`} className="group block overflow-hidden rounded-xl border border-border bg-surface p-4 transition-all duration-300 hover:border-primary/30 hover:shadow-lg sm:p-6 md:p-8">
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-text-muted">{col.date.replace(/-/g, ".")}</span>
                      <span className="gradient-line rounded-full px-2.5 py-0.5 text-[10px] font-medium text-white">{col.category}</span>
                    </div>
                    <h2 className="mt-3 text-lg font-bold leading-relaxed group-hover:text-primary sm:text-xl">{col.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted line-clamp-2">{col.excerpt}</p>
                    <div className="mt-4 flex items-center text-xs font-medium text-primary">
                      {t("common.readMore")}<ArrowRight size={14} className="ml-1 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </Link>
                ))}
              </div>
              <ColumnPagination path="/legal/column" page={page} total={total} totalPages={totalPages} />
            </>
          )}
        </div>
      </section>
    </>
  );
}
