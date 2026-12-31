import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect, vi, afterEach } from "vitest";
import type { LangCode } from "@/config/languages";
import type { CrossLink } from "@/lib/cross-links";
import { LEGAL_TOP_V10_COPY } from "@/lib/legal/top-copy";
import { HOME_COPY } from "@/app/[locale]/(legal)/legal/home-copy";
import { consultationLocaleSuffix } from "@/lib/locale";
import { INHERITANCE_CONTACT, intake } from "@/lib/legal/inheritance-intake";

const state = vi.hoisted(() => ({ locale: "ja" as LangCode }));
vi.mock("@/lib/getRequestLocale", () => ({ getRequestLocale: async () => state.locale }));
vi.mock("@/components/shared/CtaBand", () => ({ CtaBand: () => null }));
vi.mock("@/components/shared/CrossLinkBanner", () => ({
  CrossLinkBanner: ({link}: {link: CrossLink}) => createElement("aside", {}, link.targets.map(t => createElement("a", { key:t.href, href:(state.locale === "ja" ? "" : `/${state.locale}`) + t.href }, t.anchorI18n?.[state.locale] ?? t.anchor))),
}));
afterEach(() => vi.unstubAllEnvs());

for (const locale of ["ja", "en", "zh-tw", "zh"] as const) {
  for (const launched of [false, true]) {
    describe(`Legal home (${locale}, labor launched: ${launched})`, () => {
      async function page() {
        state.locale = locale;
        vi.stubEnv("NEXT_PUBLIC_SR_LAUNCHED", String(launched));
        vi.resetModules();
        return import("@/app/[locale]/(legal)/legal/page");
      }
      it("places the international network and all three consultation paths before other services", async () => {
        const mod = await page();
        const html = renderToStaticMarkup(await mod.default());
        const c = LEGAL_TOP_V10_COPY[locale];
        const h = HOME_COPY[locale];
        const prefix = locale === "ja" ? "" : `/${locale}`;
        expect(html.match(/<h1\b/g)).toHaveLength(1);
        expect(html).toContain(h.headline);
        expect(html).toContain("四葉行政書士事務所");
        const regions = {
          ja: ["台湾", "香港", "シンガポール"], en: ["Taiwan", "Hong Kong", "Singapore"],
          "zh-tw": ["台灣", "香港", "新加坡"], zh: ["台湾", "香港", "新加坡"],
        };
        for (const region of regions[locale]) expect(h.partners).toContain(region);
        expect(html.indexOf(h.partners)).toBeGreaterThan(html.indexOf("</h1>"));
        expect(html.indexOf(h.partners)).toBeLessThan(html.indexOf('href="#services"'));
        expect(html).toContain(h.timing);
        expect(html.replace(/<[^>]+>/g, "")).toContain(h.team);
        expect(html).toContain('<span class="whitespace-nowrap">士業.com</span>');
        expect(h.team).toContain("士業.com");
        expect(h.team).toContain("四葉不動産");
        if (locale === "ja") expect(h.team).toContain("四葉不動産が運営する「士業.com」");
        expect(html).not.toContain("士業ドットコム");
        expect(html).toContain(h.separate);
        const memberUrl = "https://www.samurai.co.jp/samurai/specialty/souzoku-yuigon";
        expect(html).not.toContain('href="https://www.samurai.co.jp/"');
        if (locale === "ja" || locale === "zh-tw") {
          expect(html.split(memberUrl)).toHaveLength(2);
          expect(html).toContain(locale === "ja" ? "相続に対応する専門家を探す" : "查找提供繼承服務的專業人士（日文）");
        } else {
          expect(html).not.toContain(memberUrl);
        }
        expect(html.indexOf(h.timing)).toBeLessThan(html.indexOf('id="international"'));
        const visaLink = html.indexOf(`href="${prefix}/legal/services/visa"`);
        for (const [id, fee] of [["international", "international"], ["family-trust", "family-trust"], ["will", "planning"]]) {
          expect(html).toContain(`href="#${id}"`);
          const section = html.split(`id="${id}"`)[1].split("</section>")[0];
          expect(html.indexOf(`id="${id}"`)).toBeLessThan(visaLink);
          expect(section).toContain(`href="${prefix}${INHERITANCE_CONTACT}"`);
          expect(section).toContain(`href="${prefix}/legal/ryokin#${fee}"`);
          expect(consultationLocaleSuffix("/legal", "", "#" + id)).toBe("#" + id);
          expect(consultationLocaleSuffix("/legal/ryokin", "", "#" + fee)).toBe("#" + fee);
        }
        expect(consultationLocaleSuffix("/legal", "", "#unknown")).toBe("");
        expect(html).toContain(`href="${prefix}/legal/services/inheritance#overseas"`);
        expect(html).toContain(c.chinese);
        expect(html).toContain(c.disclaimer);
        for (const path of ["visa","gaikokujin-shain","company","shogai-fukushi","inheritance","subsidy"]) expect(html).toContain(`href="${prefix}/legal/services/${path}"`);
        expect(html.includes(`href="${prefix}/legal/services/oyanakiato"`)).toBe(locale === "ja");
        expect(html).toContain(`href="${prefix}/legal/contact"`);
        expect(intake[locale].title.toLowerCase()).toContain(h.topics.will.name.toLowerCase());
        expect(intake[locale].title.toLowerCase()).toContain(h.topics["family-trust"].name.toLowerCase());
      });
      it("gates labor claims, links and FAQ answers with the launch state", async () => {
        const mod = await page();
        const html = renderToStaticMarkup(await mod.default());
        const c = LEGAL_TOP_V10_COPY[locale];
        const prefix = locale === "ja" ? "" : `/${locale}`;
        if (launched) {
          expect(html).toContain(c.dual);
          expect(html).toContain(`href="${prefix}/labor"`);
          expect(html).toContain(`href="${prefix}/labor/services/kaigo-roumu"`);
          expect(html).not.toContain(c.unavailable);
        } else {
          expect(html).not.toMatch(/href="(?:\/en|\/zh-tw|\/zh)?\/labor(?:\/|")/);
          expect(html).not.toContain(c.dual);
          expect(html).not.toContain(c.ghLabor);
          expect(html).toContain(c.unavailable);
        }
        const scripts = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(x => JSON.parse(x[1]));
        const faq = scripts.find(x => x["@type"] === "FAQPage");
        expect(faq.mainEntity).toHaveLength(5);
        HOME_COPY[locale].questions.forEach(({q, a}, i) => {
          expect(faq.mainEntity[i].name).toBe(q);
          expect(faq.mainEntity[i].acceptedAnswer.text).toBe(a);
        });
        expect(faq.mainEntity[4].acceptedAnswer.text).toBe(launched ? c.labor : c.unavailable);
      });
      it("keeps legal SEO metadata and localized canonical/alternates", async () => {
        const mod = await page();
        const metadata = await mod.generateMetadata();
        const prefix = locale === "ja" ? "" : `/${locale}`;
        expect(metadata.alternates?.canonical).toBe(`https://luck428.com${prefix}/legal`);
        expect(Object.keys(metadata.alternates?.languages ?? {})).toHaveLength(5);
        expect(metadata.title).toEqual({absolute: HOME_COPY[locale].title});
        expect(metadata.description).toContain(HOME_COPY[locale].partners);
      });
    });
  }
  it(`renders real independent engagement notes and localized labor destinations (${locale})`, async () => {
    state.locale=locale;
    const { getCrossLinks, INDEPENDENT_NOTES_TRIPLE } = await import("@/lib/cross-links");
    const { CrossLinkBanner } = await vi.importActual<typeof import("@/components/shared/CrossLinkBanner")>("@/components/shared/CrossLinkBanner");
    expect(getCrossLinks("/legal",false)).toEqual([]);
    const links=getCrossLinks(`/${locale}/legal`,true);
    expect(links.map(x=>x.id)).toEqual(["C17","C18"]);
    for (const link of links) {
      const html=renderToStaticMarkup(await CrossLinkBanner({link}));
      expect(html).toContain(INDEPENDENT_NOTES_TRIPLE[locale]);
      expect(html).toContain(`${locale === "ja" ? "" : `/${locale}`}${link.targets[0].href}`);
      expect(html).toContain(link.targets[0].anchorI18n?.[locale] ?? link.targets[0].anchor);
    }
  });
}
