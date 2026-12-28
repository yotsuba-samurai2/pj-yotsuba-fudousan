import { describe, expect, it } from "vitest";
import { copy } from "@/app/[locale]/(realestate)/kaigai-owner/uru-kasu/copy";
import { REALESTATE_COLUMNS_DAILY_SEED } from "@/lib/data/realestate-columns-daily-seed";
import { addLocalePrefix, consultationLocaleSuffix } from "@/lib/locale";
import { OWNER_COMPARISON_PATH, RENT_REVIEW_SLUG, ownerSituations } from "@/lib/owner-rent-review";
import { contactIntentPreset } from "@/lib/shared/contact-intent-preset";
import { consultationCopy } from "@/lib/shared/consultation-copy";

const matches = REALESTATE_COLUMNS_DAILY_SEED.filter(c => c.slug === RENT_REVIEW_SLUG);

describe("海外オーナーの売却・賃料見直し", () => {
  it.each(["ja", "zh-tw", "zh", "en"] as const)("%s の見積もり、問い合わせ、翻訳の整合性", locale => {
    expect(matches).toHaveLength(1);
    const [base] = matches;
    expect(base.locales).toContain(locale);
    const article = locale === "ja" ? base : base.translations![locale]!;
    expect(article.faq).toHaveLength(4);
    for (const item of article.faq!) {
      expect(article.content).toContain(item.question);
      expect(article.content).toContain(item.answer);
    }
    const links = [...article.content.matchAll(/\]\(([^)]+)\)/g)].map(m => new URL(m[1], "https://luck428.com"));
    expect(links.filter(u => u.hostname === "luck428.com").map(u => u.pathname))
      .toEqual([addLocalePrefix(OWNER_COMPARISON_PATH, locale)]);
    expect(links.filter(u => u.hostname.endsWith(".go.jp"))).toHaveLength(4);
    const contact = consultationCopy("/column/" + RENT_REVIEW_SLUG, locale)!;
    expect(article.content).toContain("## " + contact.beforeHeading);
    expect(article.content.indexOf("## " + contact.beforeHeading)).toBeLessThan(article.content.indexOf("|"));
    expect(contact.intent).toBe("management");

    // Compare the printed table against the increase in yen, independent of the asking rent.
    const rows = article.content.split("\n").filter(s => s.startsWith("|")).slice(2);
    const numbers = (value: string) => [...value.replaceAll(",", "").matchAll(/\d+/g)]
      .map(m => Number(m[0]) * (locale === "en" ? 1 : 10000));
    expect(rows).toHaveLength(6);
    for (const [index, months] of [12, 18].entries()) {
      const values = rows.map(row => numbers(row.split("|")[index + 2]));
      const [before, after] = values[0];
      expect([before, after]).toEqual([200000, 230000]);
      const increase = after - before;
      expect(values.slice(1).flat()).toEqual([
        increase, increase * 12, increase * months, increase * 24, increase * (24 - months),
      ]);
    }

    const page = copy[locale];
    expect(page.faq).toHaveLength(5);
    expect(JSON.stringify([page, article])).not.toMatch(/漲薪|涨薪|加薪|jigyouyou-chinryou-zougaku-choutei/);
    for (const { id, intent } of ownerSituations) {
      expect(page.situations[id].contact).toBeTruthy();
      expect(page.situations[id].line).toContain("LINE");
      expect(contactIntentPreset(intent, "realestate", locale)?.category).toBe(intent);
      expect(consultationLocaleSuffix("/contact", "?intent=" + intent, "#contact-form"))
        .toBe("?intent=" + intent + "#contact-form");
    }
  });
});
