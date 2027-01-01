import { renderToStaticMarkup, renderToReadableStream } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import type { LangCode } from "@/config/languages";
import { profile, profilePaths, sources } from "@/lib/uramatsu-inheritance";
import { overseasContact, references } from "@/lib/legal/overseas-contact";
import { INHERITANCE_CONTACT } from "@/lib/legal/inheritance-intake";
import Person, { generateMetadata } from "@/app/[locale]/(realestate)/about/uramatsu/page";
import Service from "@/app/[locale]/(legal)/legal/services/inheritance/page";
import Legal from "@/app/[locale]/(legal)/legal/page";

const state = vi.hoisted(() => ({ locale: "ja" as LangCode }));
vi.mock("@/lib/getRequestLocale", () => ({ getRequestLocale: async () => state.locale }));
vi.mock("@/components/shared/Breadcrumb", () => ({ Breadcrumb: () => null }));
vi.mock("@/components/shared/CtaBand", () => ({ CtaBand: () => null }));
vi.mock("@/components/shared/CrossLinkBanner", () => ({ CrossLinkBanner: () => null }));
vi.mock("@/components/shared/ConsultationGuide", () => ({ ConsultationGuide: () => null }));

describe("国際相続のプロフィールと国内連絡先", () => {
  for (const lang of ["ja", "zh-tw", "zh", "en"] as const) {
    it(lang + " / 公式経歴・原典・同一人物", async () => {
      state.locale = lang;
      const markup = renderToStaticMarkup(await Person());
      const links = profilePaths(lang);
      expect((await generateMetadata()).title).toContain(profile[lang].title);
      for (const s of [...Object.values(links), ...sources, "https://luck428.com/#uramatsu-joji",
        "https://luck428.com/legal/#organization", "25087022", "293544", profile[lang].heading]) expect(markup).toContain(s);
      expect(markup.match(/<h1\b/g)).toHaveLength(1);
      expect(markup).not.toMatch(/12年|12 years/);
    });
    it(lang + " / 税務と登記・相続フォーム", async () => {
      state.locale = lang;
      const stream = await renderToReadableStream(await Service());
      const markup = await new Response(stream).text();
      const copy = overseasContact[lang];
      for (const s of [...references, "tax-administrator", "domestic-contact", INHERITANCE_CONTACT,
        copy.title, copy.q1, copy.q2, profilePaths(lang).samurai]) expect(markup).toContain(s);
    });
    it(lang + " / 事務所からの参照", async () => {
      state.locale = lang;
      const markup = renderToStaticMarkup(await Legal());
      for (const s of ["#international-references", "#tax-administrator", profilePaths(lang).samurai]) expect(markup).toContain(s);
    });
  }
});
