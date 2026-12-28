import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { CtaBand } from "@/components/shared/CtaBand";
import type { LangCode } from "@/config/languages";
import { consultationCopy } from "@/lib/shared/consultation-copy";
import { contactErrors, contactFailure } from "@/lib/shared/contact-feedback";
import { contactIntentPreset } from "@/lib/shared/contact-intent-preset";
import { contactIntentParam } from "@/lib/gtag";
import { SCHOOL_TEMPLATE } from "@/lib/shared/property-intake";
import { addLocalePrefix, consultationLocaleSuffix } from "@/lib/locale";
import { contactBasePath } from "@/lib/shared/contact-cta";
import { categoryLabels } from "@/lib/inquiries/contact-schema";

const state = vi.hoisted(() => ({ locale: "ja" as LangCode }));
vi.mock("@/lib/getRequestLocale", () => ({ getRequestLocale: async () => state.locale }));

const cases = [
  ["/column/kaigai-owner-nyukyochu-yachin-minaoshi", "realestate", "management"],
  ["/legal/column/taiwan-inkan-shomei-isan-bunkatsu", "legal", "souzoku-legal"],
  ["/legal/column/taiwan-koseki-jokoseki-shutoku", "legal", "souzoku-legal"],
  ["/legal/column/souzoku-kaigai-gaikokuseki", "legal", "souzoku-legal"],
  ["/column/taiwan-jin-souzoku-tetsuzuki", "realestate", "souzoku"],
  ["/column/taiwan-souzoku-japan-fudosan", "realestate", "souzoku"],
  ["/column/kodate-akiya-group-home-ni-kasu", "realestate", "gh-owner"],
  ["/legal/column/group-home-kinrin-setsumei", "legal", "shogai-fukushi"],
  ["/legal/column/group-home-bukken-sagashikata-youto-chiiki", "legal", "shogai-fukushi"],
  ["/legal/column/group-home-shitei-kijun-bukken-menseki", "legal", "shogai-fukushi"],
  ["/column/chugokugo-oya-kodomo-ryugaku-sumai-shutoku-meigi", "realestate", "sale"],
  ["/gakku", "realestate", "bukken"],
] as const;

for (const locale of ["ja", "en", "zh-tw", "zh"] as const) {
  describe(locale, () => {
    it.each(cases)("matches only %s and uses an available form category", (path, business, category) => {
      const base = contactBasePath(addLocalePrefix(path, locale) + "?ignored#ignored")!;
      const entry = consultationCopy(base, locale)!;
      expect(entry.heading).not.toMatch(/[?？]/);
      expect(entry.business).toBe(business);
      expect(entry.href).toBe((business === "legal" ? "/legal" : "") + "/contact?intent=" + entry.intent + "#contact-form");
      expect(contactIntentParam(entry.intent)).toBe(entry.intent);
      expect(contactIntentPreset(entry.intent, business, locale)?.category).toBe(category);
      expect(categoryLabels[category]).toBeTruthy();
      expect(consultationCopy(base + "-other", locale)).toBeUndefined();
      expect([entry.heading, entry.details, entry.label].every(Boolean)).toBe(true);
      if (entry.topic === "school") {
        expect(contactIntentPreset(entry.intent, business, locale)?.placeholder).toBe(SCHOOL_TEMPLATE[locale]);
      }
      if (entry.topic === "operator") {
        expect(entry.alternative?.href).toBe("/contact?intent=bukken-gh#contact-form");
        const preset = contactIntentPreset("bukken-gh", "realestate", locale)!;
        expect(preset.category).toBe("bukken");
        expect(preset.message.includes("賃料")).toBe(locale === "ja");
      }
    });
    it("renders the same form anchors at the end, retaining alternate contact methods", async () => {
      state.locale = locale;
      for (const [path, businessKey] of cases) {
        const consultation = consultationCopy(path, locale)!;
        const html = renderToStaticMarkup(await CtaBand({ businessKey, consultation }));
        expect(html).toContain('href="' + addLocalePrefix(consultation.href, locale) + '"');
        if (consultation.alternative) expect(html).toContain('href="' + addLocalePrefix(consultation.alternative.href, locale) + '"');
        expect(html).toContain('href="' + addLocalePrefix("/line", locale) + '"');
        expect(html).toContain('href="tel:');
      }
    });
    it("shows field and server feedback without exposing raw server messages", () => {
      const fields = { name: ["test"], phone: ["test"], email: ["test"], message: ["test"] };
      const errors = contactErrors(locale, fields, { category: "gh-owner", email: "" });
      expect(Object.keys(errors)).toHaveLength(4);
      expect(errors.email).not.toBe(contactErrors(locale, fields, { category: "sale" }).email);
      expect(contactFailure(locale, 429)).not.toBe(contactFailure(locale, 503));
      expect(contactFailure(locale, 413)).not.toBe(contactFailure(locale, 409));
      expect(JSON.stringify(errors)).not.toContain("test");
      if (locale !== "ja") expect(JSON.stringify(errors)).not.toContain("ください");
    });
  });
}

it("carries only a single known choice when changing the form language", () => {
  expect(consultationLocaleSuffix("/legal/contact", "?extra=omit&intent=souzoku-legal", "#contact-form")).toBe("?intent=souzoku-legal#contact-form");
  expect(consultationLocaleSuffix("/contact", "?intent=gh-owner", "#contact-form")).toBe("?intent=gh-owner#contact-form");
  for (const input of ["?intent=souzoku-legal", "?intent=other", "?intent=gakku&intent=sale", "?intent=sale%26extra"]) {
    expect(consultationLocaleSuffix("/contact", input, "#contact-form")).toBe("");
  }
  expect(consultationLocaleSuffix("/contact", "?intent=sale", "#other")).toBe("");
});
