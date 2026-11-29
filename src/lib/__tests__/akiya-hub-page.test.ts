import { cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import type { LangCode } from "@/config/languages";
import { AKIYA_RENTAL } from "@/lib/shared/akiya-rental-copy";
import Page, { generateMetadata } from "@/app/[locale]/(realestate)/souzoku/akiya/page";

const state = vi.hoisted(() => ({ locale: "ja" as LangCode }));
vi.mock("@/lib/getRequestLocale", () => ({ getRequestLocale: async () => state.locale }));
vi.mock("@/contexts/LanguageContext", () => ({ useLanguage: () => ({ locale: state.locale }) }));

async function resolveServerComponents(node: ReactNode): Promise<ReactNode> {
  if (Array.isArray(node)) return Promise.all(node.map(resolveServerComponents));
  if (!isValidElement(node)) return node;
  const element = node as ReactElement<{ children?: ReactNode }>;
  if (typeof element.type === "function" && element.type.constructor.name === "AsyncFunction") {
    const Component = element.type as (props: unknown) => Promise<ReactNode>;
    return resolveServerComponents(await Component(element.props));
  }
  if (element.props.children === undefined) return element;
  return cloneElement(element, {}, await resolveServerComponents(element.props.children));
}

const meaning = {
  ja: { hero: /片付ける前に.*貸すか売るか/, columns: ["貸す場合", "売る場合"] },
  en: { hero: /renting or selling.*before clearing/, columns: ["Renting", "Selling"] },
  "zh-tw": { hero: /清理前.*諮詢出租或出售/, columns: ["出租", "出售"] },
  zh: { hero: /清理前.*咨询出租或出售/, columns: ["出租", "出售"] },
};

describe("vacant-home enquiry before clearing out", () => {
  for (const locale of ["ja", "en", "zh-tw", "zh"] as const) {
    const prefix = locale === "ja" ? "" : "/" + locale;

    it("shows both options before the detailed rental comparison in " + locale, async () => {
      state.locale = locale;
      const copy = AKIYA_RENTAL[locale];
      const html = renderToStaticMarkup(await resolveServerComponents(await Page()));
      const h1 = html.match(/<h1\b[^>]*>(.*?)<\/h1>/)?.[1] ?? "";
      expect(h1).toMatch(meaning[locale].hero);
      expect(html).toContain(copy.lead);
      expect(html).toContain('href="#akiya-options"');
      const comparisonStart = html.indexOf('id="akiya-options"');
      const comparisonEnd = html.indexOf("</table>", comparisonStart);
      expect(comparisonStart).toBeGreaterThan(html.indexOf("</h1>"));
      expect(comparisonEnd).toBeGreaterThan(comparisonStart);
      expect(comparisonEnd).toBeLessThan(html.indexOf(copy.table));
      const comparison = html.slice(comparisonStart, comparisonEnd);
      for (const header of meaning[locale].columns) {
        expect(comparison).toContain(">" + header + "</th>");
      }
      expect(comparison.match(/scope="row"/g)).toHaveLength(4);
      expect(html).toContain("https://www.city.bunkyo.lg.jp/b032/p007802.html");
      expect(html).toContain("https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/3306.htm");
      expect(html.split('href="' + prefix + '/contact?intent=akiya"')).toHaveLength(3);
      expect(html.match(/<table/g)).toHaveLength(2);
    });

    it("preserves canonical and hreflang while updating snippets in " + locale, async () => {
      state.locale = locale;
      const copy = AKIYA_RENTAL[locale];
      const metadata = await generateMetadata();
      expect(metadata.title).toEqual({ absolute: copy.title });
      expect(metadata.description).toBe(copy.description);
      expect(metadata.alternates?.canonical).toBe("https://luck428.com" + prefix + "/souzoku/akiya");
      expect(metadata.alternates?.languages).toEqual({
        ja: "https://luck428.com/souzoku/akiya",
        en: "https://luck428.com/en/souzoku/akiya",
        "zh-Hant": "https://luck428.com/zh-tw/souzoku/akiya",
        "zh-Hans": "https://luck428.com/zh/souzoku/akiya",
        "x-default": "https://luck428.com/souzoku/akiya",
      });
    });
  }
});
