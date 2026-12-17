import type { LangCode } from "@/config/languages";
import type { PublicProperty } from "@/lib/property-shared";

/** Keep the retired key readable for historical records only. Never infer a replacement fee. */
export type BrokerFee = "full" | "half" | "p033" | "free";
type DisplayFee = Exclude<BrokerFee, "p033">;
export const BROKER_FEES: readonly DisplayFee[] = ["full", "free"];
const DISCOUNTED: readonly DisplayFee[] = ["half", "free"];

const LABELS: Record<LangCode, { badge: Record<"half" | "free", string>; line: Record<DisplayFee, string>; filter: string; filterLead: string; all: string }> = {
  ja: {
    badge: { half: "仲介手数料 半額", free: "仲介手数料 無料" },
    line: { full: "仲介手数料：賃料1か月分＋消費税", half: "仲介手数料：半額（賃料0.5か月分＋消費税）", free: "仲介手数料：無料" },
    filter: "仲介手数料が無料・半額の物件",
    filterLead: "仲介手数料が無料または半額の賃貸物件です。保証料や保険料などは物件ごとにご確認ください。",
    all: "すべての物件を見る",
  },
  en: {
    badge: { half: "Half brokerage fee", free: "No brokerage fee" },
    line: { full: "Brokerage fee: one month's rent + consumption tax", half: "Brokerage fee: half (0.5 month's rent + consumption tax)", free: "Brokerage fee: free" },
    filter: "No or half brokerage fee",
    filterLead: "Rentals with no or half the usual brokerage fee. Check each listing for insurance and guarantor costs.",
    all: "View all listings",
  },
  "zh-tw": {
    badge: { half: "仲介費 半價", free: "仲介費 免費" },
    line: { full: "仲介費：1個月租金＋消費稅", half: "仲介費：半價（0.5個月租金＋消費稅）", free: "仲介費：免費" },
    filter: "免仲介費或仲介費減半的物件",
    filterLead: "以下為免仲介費或仲介費減半的出租物件。保險與保證費用請依個別物件確認。",
    all: "查看全部物件",
  },
  zh: {
    badge: { half: "中介费 半价", free: "中介费 免费" },
    line: { full: "中介费：1个月租金＋消费税", half: "中介费：半价（0.5个月租金＋消费税）", free: "中介费：免费" },
    filter: "免中介费或中介费减半的房源",
    filterLead: "以下为免中介费或中介费减半的出租房源。保险与担保费用请按房源确认。",
    all: "查看全部房源",
  },
};

export function brokerFeeCopy(locale: LangCode) {
  return LABELS[locale] ?? LABELS.ja;
}

export function brokerFeeOf(p: Pick<PublicProperty, "dealType" | "spec">): DisplayFee | null {
  if (p.dealType !== "rental" || p.spec.dealType !== "rental") return null;
  const fee = p.spec.brokerFee;
  return fee === "full" || fee === "half" || fee === "free" ? fee : null;
}

/** 無料と旧データの半額だけバッジを出す。満額は値引き表示をしない。 */
export function brokerFeeBadge(p: Pick<PublicProperty, "dealType" | "spec">, locale: LangCode): string | null {
  const fee = brokerFeeOf(p);
  return fee && fee !== "full" ? brokerFeeCopy(locale).badge[fee] : null;
}

/** 物件ページの賃料の近くに出す手数料の文言（設定がある賃貸だけ）。 */
export function brokerFeeLine(p: Pick<PublicProperty, "dealType" | "spec">, locale: LangCode): string | null {
  const fee = brokerFeeOf(p);
  return fee ? brokerFeeCopy(locale).line[fee] : null;
}

/** 借主手数料の賃料に対する倍率（税込）。未設定は不明。 */
export function brokerFeeRate(fee: BrokerFee | undefined | null): number | null {
  return fee && fee !== "p033" ? BROKER_FEE_PERCENT[fee] / 100 : null;
}

export function isDiscountedBrokerFee(p: Pick<PublicProperty, "dealType" | "spec">): boolean {
  const fee = brokerFeeOf(p);
  return fee !== null && DISCOUNTED.includes(fee);
}

/** Only spec.brokerFee is stored. Rates and amounts are derived, never persisted twice. */
export const BROKER_FEE_PERCENT = { full: 110, half: 55, free: 0 } as const;
export function brokerFeeAmount(p: Pick<PublicProperty, "dealType" | "spec" | "priceYen">): number | null {
  const fee = brokerFeeOf(p);
  if (!fee || !(fee in BROKER_FEE_PERCENT) || !Number.isSafeInteger(p.priceYen) || p.priceYen <= 0) return null;
  // Match existing yen estimates: round to the nearest yen; integer percentages avoid 1.1 floating error.
  return Math.round(p.priceYen * BROKER_FEE_PERCENT[fee] / 100);
}
export function brokerFeeAmountLabel(p: Pick<PublicProperty, "dealType" | "spec" | "priceYen">, locale: LangCode) {
  const amount = brokerFeeAmount(p);
  if (amount === null) return null;
  const n = amount.toLocaleString("ja-JP");
  return { ja: `${n}円（税込）`, en: `JPY ${n} (tax included)`, "zh-tw": `${n}日圓（含稅）`, zh: `${n}日元（含税）` }[locale];
}
