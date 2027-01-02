import { LEGAL_NAV, OFFICE_COPY } from "@/lib/legal/office-copy";
import type { LangCode } from "@/config/languages";
import ja from "@/lib/data/layout-translations/ja.json";
import en from "@/lib/data/layout-translations/en.json";
import zhTw from "@/lib/data/layout-translations/zh-tw.json";
import zh from "@/lib/data/layout-translations/zh.json";

type Dictionary = Record<string, unknown>;
const layouts: Record<LangCode, Dictionary> = { ja, en, "zh-tw": zhTw, zh };

function isDictionary(value: unknown): value is Dictionary {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/**
 * Server payload preparation only: do not import into client components.
 * Public header/footer copy captured on 2026-09-13 is a small fallback, not a
 * replacement for DB translations. Keep it in sync when changing layout copy.
 * A failed DB read currently returns {}, which must never expose navigation keys.
 */
export function withLayoutTranslations(locale: LangCode, source: Dictionary): Dictionary {
  function fill(defaults: Dictionary, input: unknown, prefix = ""): Dictionary {
    const result: Dictionary = isDictionary(input) ? { ...input } : {};
    for (const [key, fallback] of Object.entries(defaults)) {
      const path = prefix ? `${prefix}.${key}` : key;
      const current = result[key];
      if (isDictionary(fallback)) {
        result[key] = fill(fallback, current, path);
      } else if (typeof current !== "string" || current === path) {
        // Empty strings are intentional for optional notices; retain them.
        result[key] = fallback;
      }
    }
    return result;
  }
  const result = fill(layouts[locale], source);
  // Only these editorial fields are code-owned. Do not mutate cached dictionaries
  // or replace the office details array (registration, hours, addresses, etc.).
  const copy = OFFICE_COPY[locale];
  const legal = isDictionary(result.legal) ? result.legal : {};
  const about = isDictionary(legal.aboutPage) ? legal.aboutPage : {};
  const columns = isDictionary(legal.columnPage) ? legal.columnPage : {};
  const officeInfo = Array.isArray(about.officeInfo) ? about.officeInfo.map(row =>
    isDictionary(row) && ["事業内容", "Business Activities", "業務內容", "业务内容"].includes(String(row.label))
      ? { ...row, value: copy.business } : row
  ) : about.officeInfo;
  result.legal = {
    ...legal,
    description: copy.short,
    tagline: copy.tagline,
    footerDescription1: copy.body,
    footerDescription2: "",
    aboutPage: { ...about, title: LEGAL_NAV[4].labels[locale], officeInfo, heroDescription1: copy.officeLead,
      heroDescription2: copy.intro, ctaDescription: copy.consult },
    columnPage: { ...columns, title: LEGAL_NAV[5].labels[locale], heroDescription1: copy.column, heroDescription2: "" },
  };
  return result;
}
