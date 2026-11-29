import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import type { LangCode } from "@/config/languages";
import Page from "@/app/[locale]/(legal)/legal/services/inheritance/page";

const { fixture } = vi.hoisted(() => ({ fixture: { locale: "ja" as LangCode } }));
vi.mock("@/lib/getRequestLocale", () => ({ getRequestLocale: async () => fixture.locale }));
vi.mock("@/components/shared/Placeholder", () => ({ Placeholder: () => null }));
vi.mock("@/components/shared/LegalServicePage", () => ({
  H2: ({ children }: { children: ReactNode }) => <h2>{children}</h2>,
  LegalServicePage: ({ children, hideCta }: { children: ReactNode; hideCta?: boolean }) =>
    <main data-generic-cta={String(!hideCta)}>{children}</main>,
}));

describe("international inheritance entry", () => {
  it.each([
    ["ja", "", "/legal/column/souzoku-kaigai-gaikokuseki"],
    ["en", "/en", "/en/legal/column/souzoku-kaigai-gaikokuseki"],
    ["zh-tw", "/zh-tw", "/zh-tw/souzoku/taiwan"],
    ["zh", "/zh", "/zh/legal/column/chugoku-tairiku-souzokunin-shinzoku-koshosho-ryoji-ninsho"],
  ] as const)("uses the right inquiry and resource in %s", async (locale, prefix, guide) => {
    fixture.locale = locale;
    const html = renderToStaticMarkup(await Page());
    expect(html).toContain(`href="${prefix}/legal/contact?intent=souzoku-legal"`);
    expect(html).toContain(`href="${guide}"`);
    expect(html).toContain("565507/PA2-2.pdf");
    expect(html).not.toContain("pannfu202404.pdf");
    expect(html).toContain(`data-generic-cta="${String(locale !== "zh")}"`);
    if (locale === "zh-tw") {
      expect(html).toContain("ris.gov.tw/");
      expect(html).toContain("/legal/column/taiwan-inkan-shomei-isan-bunkatsu");
    } else {
      expect(html).not.toMatch(/ris\.gov\.tw|taiwan-inkan-shomei|taiwan-koseki|taiwan-coast/);
    }
    if (locale === "zh") {
      expect(html).not.toMatch(/台湾|台灣|印鑑證明|戸政|户政|繁体中文/);
      expect(html).not.toMatch(/\/souzoku\/(taiwan|chinese)|\/zh-tw\/|LINE/);
    }
  });
});
