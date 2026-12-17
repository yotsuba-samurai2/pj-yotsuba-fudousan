import type { LangCode } from "@/config/languages";
import type { PublicProperty } from "./property-shared";
import { formatAreaL, formatPropertyPriceL } from "./property-i18n";
import { stationFilterKey } from "./property-stations";

export const SUBTOTAL_LABEL = {
  ja: "賃料＋管理費・共益費", en: "Rent + management/common fees",
  "zh-tw": "租金＋管理費與共益費", zh: "租金＋管理费与共益费",
} satisfies Record<LangCode, string>;

// Only add a single unambiguous monthly fee. Qualifiers, separate charges,
// deposits, rates, ranges and missing values must never turn into a zero.
export function rentalSubtotal(p: PublicProperty): number | undefined {
  if (p.spec.dealType !== "rental" || !Number.isSafeInteger(p.priceYen) || p.priceYen <= 0) return;
  const value = p.spec.managementFee?.normalize("NFKC").trim() ?? "";
  const match = /^(?:(?:管理費・共益費|管理費|共益費)(?:として)?\s*)?(?:月額\s*)?(なし|(?:\d{1,3}(?:,\d{3})+|\d+)円)$/.exec(value);
  if (!match) return;
  const extra = match[1] === "なし" ? 0 : Number(match[1].replace(/[,円]/g, ""));
  const total = p.priceYen + extra;
  return Number.isSafeInteger(total) ? total : undefined;
}

export function subtotalLabel(p: PublicProperty, locale: LangCode) {
  const total = rentalSubtotal(p);
  if (total === undefined) return;
  return SUBTOTAL_LABEL[locale] + " " + formatPropertyPriceL({ dealType: "rental", priceYen: total }, locale);
}

function clean(s?: string) {
  if (!s || /未確認|確認中|要確認|unconfirmed|unknown|未确认|确认中|待確認|待确认/i.test(s)) return "";
  return s.trim().replace(/\s+/g, " ");
}

/** Facts visible in the listing. Use the actual access wording, not calculated travel estimates. */
export function propertySearchText(p: PublicProperty, locale: LangCode) {
  if (p.spec.dealType !== "rental") return {title:p.title, summary:""};
  const spec = p.spec;
  const translated = locale === "ja" ? undefined : p.translations?.[locale]?.spec;
  const access = clean(locale === "ja" ? spec.accessText : translated?.accessText);
  const first = access.split(/[／、;；\n]| \/ /)[0];
  const walk = first.match(/(?:[「『]([^」』]+)[」』]|(?:^|\s)([^\s「」]+))駅\s*徒歩\s*([0-9０-９]+)分/);
  const station = walk ? stationFilterKey(walk[1] || walk[2]) + "駅 徒歩" + walk[3] + "分" : "";
  const transit = locale === "ja" ? station : first.length <= 45 ? first : "";
  const layout = /^[0-9０-９]+[SLDKR＋+0-9]*$/i.test(spec.layout) ? spec.layout : "";
  const area = spec.exclusiveAreaSqm > 0 ? formatAreaL(spec.exclusiveAreaSqm, locale) : "";
  const type = { ja:"賃貸", en:"For rent", "zh-tw":"出租", zh:"出租" }[locale];
  const facts = [type, layout, area].filter(Boolean).join(" ");
  const title = [p.title, facts, transit].filter(Boolean).join(" | ");
  const rent = formatPropertyPriceL(p, locale);
  const amount = clean(locale === "ja" ? spec.managementFee : translated?.managementFee);
  const fee = !amount || /^(?:管理費|共益費)/.test(amount) ? amount : {
    ja: "管理費・共益費 ", en: "Management/common fees ", "zh-tw": "管理費與共益費 ", zh: "管理费与共益费 ",
  }[locale] + amount;
  const summary = [facts, rent, fee, subtotalLabel(p, locale), access].filter(Boolean).join(" · ");
  return { title, summary };
}
