import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup as render } from "react-dom/server";
import type { LangCode } from "@/config/languages";
import { addLocalePrefix } from "@/lib/locale";
import { destinationCopy } from "@/lib/legal/inheritance-intake";
import { StickyContactCta } from "../ContactCta";
import Legal, { generateMetadata as legalMeta } from "@/app/[locale]/(legal)/legal/contact/page";
import Realty, { generateMetadata as realtyMeta } from "@/app/[locale]/(realestate)/contact/page";

const state = vi.hoisted(() => ({ locale: "zh-tw" as LangCode, path: "" }));
vi.mock("next/navigation", () => ({ useRouter: () => ({}), usePathname: () => state.path }));
vi.mock("@/lib/getRequestLocale", () => ({ getRequestLocale: async () => state.locale }));
vi.mock("@/contexts/LanguageContext", () => ({ useLanguage: () => ({ locale: state.locale }) }));
vi.mock("@/hooks/useTranslation", () => ({
  useTranslation: () => ({ t: (key: string) => key, locale: state.locale }),
}));
vi.mock("@/components/shared/Breadcrumb", () => ({ Breadcrumb: () => null }));

beforeEach(() => {
  vi.stubEnv("INHERITANCE_LEGAL_NOTIFY_TO", undefined);
  vi.stubEnv("INHERITANCE_REALESTATE_NOTIFY_TO", undefined);
});
afterEach(() => { vi.unstubAllEnvs(); });

for (const [office, page, metadata, target, category, from] of [
  ["legal", Legal, legalMeta, "/legal/contact", "souzoku-legal", "/legal/services/inheritance"],
  ["realestate", Realty, realtyMeta, "/contact", "souzoku", "/souzoku/taiwan"],
] as const) {
  describe(office + " initial HTML", () => {
    it.each(["zh-tw", "ja", "zh", "en"] as const)("matches destination, form and metadata in %s", async locale => {
      state.locale = locale;
      state.path = addLocalePrefix(from, locale);
      const copy = destinationCopy(locale, office);
      const sticky = render(<StickyContactCta businessKey={office} />);
      expect(sticky).toContain('href="' + addLocalePrefix(copy.href, locale) + '"');
      expect(sticky).toContain(copy.line);
      expect(sticky).toContain(copy.operator);
      state.path = addLocalePrefix(target, locale);
      const query = { searchParams: Promise.resolve({ intent: category }) };
      const html = render(await page(query));
      expect(html).toContain(copy.title);
      expect(html).toContain(copy.operator);
      expect(html).toContain(copy.reception);
      expect(html).toContain(copy.separate);
      expect(html).toContain(copy.consent);
      const shared = { ja: "共有メール", "zh-tw": "共用信箱", zh: "共用邮箱", en: "shared inbox" }[locale];
      expect(copy.reception).toContain(shared);
      expect(copy.consent).toContain(shared);
      expect(html).toContain(copy.review);
      expect(html).toContain(copy.caution);
      expect(html).not.toContain(copy.complete);
      expect(html).toContain('id="consent"');
      expect(html).not.toContain('type="file"');
      expect(html.includes('id="request"')).toBe(office === "legal");
      expect(html).toContain('value="' + category + '" selected="">' + copy.title);
      expect(html).toContain('value="' + locale + '" selected=""');
      expect(html).not.toContain(office === "legal" ? "四葉不動産株式会社" : "四葉行政書士事務所");
      expect(html).not.toContain("samurai.co.jp");
      expect(render(<StickyContactCta businessKey={office} />)).toBe("");
      const meta = await metadata(query);
      expect(meta.title).toContain(copy.title);
      expect(meta.description).toBe(copy.intro);
      expect(meta.alternates?.canonical).toBe("https://luck428.com" + state.path);
      expect(meta.openGraph).toMatchObject({ description: copy.intro });
    });
    it("keeps private routing details out of the individual inbox form", async () => {
      vi.stubEnv("INHERITANCE_LEGAL_NOTIFY_TO", "legal@example.invalid");
      vi.stubEnv("INHERITANCE_REALESTATE_NOTIFY_TO", "house@example.invalid");
      state.locale = "en";
      state.path = addLocalePrefix(target, "en");
      const html = render(await page({ searchParams: Promise.resolve({ intent: category }) }));
      const copy = destinationCopy("en", office, false);
      expect(html).toContain(copy.reception);
      expect(html).toContain(copy.consent);
      expect(html).not.toContain("shared inbox");
      expect(html).not.toContain("@example.invalid");
    });
    it("asks the visitor to choose again instead of mixing different intents", async () => {
      state.locale = "zh-tw";
      const html = render(await page({ searchParams: Promise.resolve({ intent: ["souzoku", "souzoku-legal"] }) }));
      expect(html).not.toContain("<form");
      expect(html).toContain("請選擇您想諮詢的窗口");
      expect(html).toContain('href="/zh-tw/contact?intent=souzoku"');
      expect(html).toContain('href="/zh-tw/legal/contact?intent=souzoku-legal"');
    });
  });
}
