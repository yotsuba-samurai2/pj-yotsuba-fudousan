import type { LangCode } from "@/config/languages";
import type { SchoolRentalCount } from "@/lib/rental-discovery";

const COPY = {
  ja: { public: "公開中", private: "紹介可能物件（非公開）", total: "紹介可能総数", unknown: "要確認", updated: "募集物件集計 最終更新", scope: "写真付き物件は公開中の賃貸を集計。募集比較一覧は賃料17.5万円以上・48㎡以上が対象です。非公開件数は、取得済みの募集データのうち同条件で募集中・申込なしを確認できた物件を重複除外して集計。未取得・未確認は0件と表示しません。" },
  en: { public: "Public listings", private: "Other homes we can introduce", total: "Total introducible", unknown: "To be confirmed", updated: "Listing count updated", scope: "Photo listings include published rentals. Comparison listings cover rent from ¥175,000 and area from 48 m². Unlisted counts cover retrieved listing data under the same criteria with confirmed active/no-application status, deduplicated. Unknown is not zero." },
  "zh-tw": { public: "公開物件", private: "可介紹物件（未公開）", total: "可介紹總數", unknown: "待確認", updated: "招租物件統計更新", scope: "照片物件統計公開招租房源。比較列表限月租17.5萬日圓以上、48㎡以上。非公開件數僅統計已取得、同條件、確認招租且無申請的去重物件。未確認不代表0件。" },
  zh: { public: "公开房源", private: "可介绍房源（未公开）", total: "可介绍总数", unknown: "待确认", updated: "招租房源统计更新", scope: "照片房源统计公开招租房源。比较列表限月租17.5万日元以上、48㎡以上。非公开数量仅统计已取得、同条件、确认招租且无申请的去重房源。未确认不代表0套。" },
} satisfies Record<LangCode, Record<string, string>>;

export function RentalDiscoveryStats({ stats, locale, compact = false }: { stats: SchoolRentalCount; locale: LangCode; compact?: boolean }) {
  const c = COPY[locale];
  return <div className="mt-3 text-sm">
    <dl className="flex flex-wrap gap-x-5 gap-y-2">
      <div><dt className="text-text-muted">{c.public}</dt><dd className="font-bold text-primary">{stats.publicListings}</dd></div>
      {!compact && <><div><dt className="text-text-muted">{c.private}</dt><dd>{stats.privateAvailableListings ?? c.unknown}</dd></div><div><dt className="text-text-muted">{c.total}</dt><dd>{stats.totalAvailableListings ?? c.unknown}</dd></div></>}
    </dl>
    {!compact && <><p className="mt-3 text-xs text-text-muted">{c.updated}：{stats.updatedAt ? <time dateTime={stats.updatedAt}>{new Intl.DateTimeFormat(locale === "ja" ? "ja-JP" : locale === "en" ? "en-GB" : locale === "zh-tw" ? "zh-TW" : "zh-CN", { timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(stats.updatedAt))}</time> : c.unknown}</p><p className="mt-2 text-xs leading-relaxed text-text-muted">{c.scope}</p></>}
  </div>;
}