"use client";

import { LocaleLink as Link } from "@/components/ui/LocaleLink";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { OWNER_COMPARISON_PATH, RENT_REVIEW_SLUG } from "@/lib/owner-rent-review";
import { addLocalePrefix } from "@/lib/locale";
import { consultationPath } from "@/lib/shared/consultation-path";
import ColumnBody from "@/components/column/ColumnBody";
import {
  ColumnArticleHero,
  type ColumnArticleHeroIllustration,
} from "@/components/column/ColumnArticleHero";
import { RelatedColumnsSection } from "@/components/column/RelatedColumnsSection";
import { WakeariColumnHubLink } from "@/components/wakeari/WakeariColumnHubLink";
import type { ReactNode } from "react";
import type { ColumnLinkOverrides } from "@/lib/column-language-links";
import type { Column, ColumnSummary } from "@/lib/column-shared";

type Props = {
  col: Column;
  linkOverrides: ColumnLinkOverrides;
  prev: ColumnSummary | null;
  next: ColumnSummary | null;
  related: ColumnSummary[];
  illustration: ColumnArticleHeroIllustration;
  /** 2026-09-23：受け皿（/wakeari 配下）へ送る対象の slug。未指定・対応表に無い slug は何も出ない（ja のみ渡す） */
  wakeariHubSlug?: string;
  /** 本文直後に差す要素（2026-09-24：コラム→受け皿の「この記事に関係する相談窓口」。page.tsx が ja・対象slugのときだけ渡す） */
  afterBody?: ReactNode;
};

const RELATED_HEADING: Record<string, string> = {
  ja: "関連記事",
  en: "Related Articles",
  "zh-tw": "相關文章",
  zh: "相关文章",
};

export default function ColumnDetailContent({ col, linkOverrides, prev, next, related, illustration, wakeariHubSlug, afterBody }: Props) {
  const { t, locale } = useTranslation();
  // 翻訳原稿の絶対URLもローカル確認時は同一オリジンで開く。
  const comparisonPath = addLocalePrefix(OWNER_COMPARISON_PATH, locale);
  const content = col.slug === RENT_REVIEW_SLUG
    ? col.content.replace(`(https://luck428.com${comparisonPath})`, `(${comparisonPath})`)
    : col.content;
  const articleContact = consultationPath("/column/" + col.slug, locale);

  return (
    <>
      <ColumnArticleHero
        date={col.date}
        category={col.category}
        title={col.title}
        illustration={illustration}
      />

      {/* ─── 本文 ─── */}
      <section className="py-10 sm:py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Author */}
          <div className="mb-12 flex items-center gap-4 border-b border-border pb-8">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full">
              <Image
                src="/uramatsu.png"
                alt={col.author?.name || t("realestate.columnDetail.authorName")}
                width={48}
                height={48}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-bold">
                {col.author?.name || t("realestate.columnDetail.authorName")}
              </p>
              <p className="text-xs text-text-muted">
                {col.author?.title || t("realestate.columnDetail.authorTitle")}
              </p>
              <a
                href="https://www.samurai.co.jp/samurai/reserve/uramatsu-joji"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-0.5 inline-block text-xs text-primary hover:text-primary-dark"
              >
                {locale === "ja" ? "プロフィール（士業ドットコム）↗" : "Profile (samurai.co.jp) ↗"}
              </a>
            </div>
          </div>

          {/* Summary for Speakable */}
          <p className="article-summary sr-only">{col.excerpt}</p>

          {/* Content */}
          <ColumnBody content={content} linkOverrides={linkOverrides} />

          {afterBody}

          {/* Prev / Next */}
          {(prev || next) && <div className="mt-16 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
            {prev ? (
              <Link
                href={`/column/${prev.slug}`}
                className="group rounded-lg border border-border bg-surface p-4 transition-all hover:border-primary/30 hover:shadow-md"
              >
                <p className="text-[10px] text-text-muted">{t("common.prevArticle")}</p>
                <p className="mt-1 text-sm font-bold leading-relaxed group-hover:text-primary line-clamp-2">
                  {prev.title}
                </p>
              </Link>
            ) : (
              <div />
            )}
            {next ? (
              <Link
                href={`/column/${next.slug}`}
                className="group rounded-lg border border-border bg-surface p-4 text-right transition-all hover:border-primary/30 hover:shadow-md"
              >
                <p className="text-[10px] text-text-muted">{t("common.nextArticle")}</p>
                <p className="mt-1 text-sm font-bold leading-relaxed group-hover:text-primary line-clamp-2">
                  {next.title}
                </p>
              </Link>
            ) : (
              <div />
            )}
          </div>}
        </div>
      </section>

      {/* ─── この記事に関係する相談窓口（2026-09-23・受け皿への1本。対応表に無い slug は何も出ない） ─── */}
      {wakeariHubSlug && <WakeariColumnHubLink slug={wakeariHubSlug} />}

      {/* ─── 関連記事 ─── */}
      <RelatedColumnsSection
        columns={related}
        locale={locale}
        heading={RELATED_HEADING[locale] ?? RELATED_HEADING.ja}
      />

      {/* 対象記事は直後の専用 CtaBand に集約し、区分なしの汎用フォームと競合させない。 */}
      {!articleContact && (
        <section className="border-t border-border bg-surface-dim py-14 sm:py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold sm:text-2xl md:text-3xl">
              {t("common.cta.feelFreeToContact")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-text-muted">
              {t("realestate.columnDetail.ctaDescription")}
            </p>
            <div className="mt-10">
              <Link
                href="/contact"
                className="gradient-line inline-flex items-center gap-2 rounded-md px-10 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:shadow-xl hover:brightness-110"
              >
                {t("common.cta.contactUs")}
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
