import type { LangCode } from "@/config/languages";
import { SUBTOTAL_LABEL } from "./property-search-facts";
import { knownTokyoStation } from "./property-stations";

export const MONTHLY_BUDGETS = [150000, 180000, 200000, 220000, 250000, 280000, 300000, 350000, 400000, 500000, 600000];

type Query = Record<string, string | string[] | undefined>;

// Restrict both sides of the hand-off to public filter options. Do not forward
// arbitrary text, the original query string, addresses, or contact details.
function allowed(q: Query) {
  const station = typeof q.station === "string" ? knownTokyoStation(q.station) : undefined;
  const layout = typeof q.layout === "string" && /^[1-9](?:S?LDK|S?DK|K|R)$/.test(q.layout) ? q.layout : undefined;
  const budget = MONTHLY_BUDGETS.find(n => String(n) === q.maxMonthly);
  return { station, layout, budget };
}

export function rentalSearchQuery(q: Query, schoolSlug?: string) {
  const { station, layout, budget } = allowed(q);
  const sp = new URLSearchParams({ intent: schoolSlug ? "gakku-" + schoolSlug + "-rental" : "rental" });
  if (station) sp.set("station", station);
  if (layout) sp.set("layout", layout);
  if (budget) sp.set("maxMonthly", String(budget));
  return sp.toString();
}

export function rentalSearchNote(q: Query, locale: LangCode) {
  const { station, layout, budget } = allowed(q);
  const unit = { ja: "駅", en: " Station", "zh-tw": "站", zh: "站" }[locale];
  return [
    station && station + unit,
    layout,
    budget && SUBTOTAL_LABEL[locale] + " ≤ JPY " + budget.toLocaleString("en-US"),
  ].filter(Boolean).join(" / ");
}
