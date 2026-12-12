import type { LangCode } from "@/config/languages";
import type { Column } from "@/lib/column-shared";

const SOURCE_SLUG = "souzoku-kaigai-gaikokuseki";
const PATHS = [
  "/legal/column/taiwan-koseki-jokoseki-shutoku",
  "/legal/column/taiwan-inkan-shomei-isan-bunkatsu",
] as const;
const LABELS = {
  zh: ["台湾除户誊本哪里取？", "有台湾居住继承人的遗产分割协议书"],
  "zh-tw": ["台灣除戶謄本哪裡取？", "有台灣居住繼承人的遺產分割協議書"],
  en: ["Where to obtain a Taiwanese removed family register", "An estate division agreement when an heir lives in Taiwan"],
} as const;

/** Localize only the exact published legacy links, in the selected translation. */
export function fixOverseasInheritanceTaiwanLinks(
  column: Pick<Column, "slug" | "translations">,
  locale: LangCode,
  content: string,
): string {
  if (column.slug !== SOURCE_SLUG || !(locale === "zh" || locale === "zh-tw" || locale === "en") ||
      !content || column.translations?.[locale]?.content !== content) return content;

  return PATHS.reduce<string>((body, path, i) => {
    const label = LABELS[locale][i];
    const oldLink = `[${label}](https://luck428.com${path})`;
    const corrected = `[${label}](/${locale}${path})`;
    // The known article repeats these exact link anchors in its references.
    // Leave unexpected copies, code, and non-link text alone.
    const blocks = body.split(/(^[ ]{0,3}(?:```|~~~)[^\n]*(?:\n|$)[\s\S]*?^[ ]{0,3}(?:```|~~~)[^\n]*(?:\n|$))/m);
    const occurrences = blocks.reduce((n, block, j) => n + (j % 2 ? 0 : block.split(oldLink).length - 1), 0);
    if (occurrences < 1 || occurrences > 2) return body;
    return blocks.map((block, j) => j % 2 ? block : block.split(/(`[^`\n]*`)/).map((part,k) => k % 2 ? part : part.replaceAll(oldLink, corrected)).join("")).join("");
  }, content);
}
