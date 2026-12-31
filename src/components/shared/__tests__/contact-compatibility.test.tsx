import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup as render } from "react-dom/server";
import type { LangCode } from "@/config/languages";
import type { PublicProperty } from "@/lib/property-shared";
import { SOURCE_FIELD_LABEL } from "@/lib/shared/contact-intake";
import Detail from "@/app/[locale]/(realestate)/bukken/[slug]/page";
import Contact from "@/app/[locale]/(realestate)/contact/page";
import LegalContact from "@/app/[locale]/(legal)/legal/contact/page";

const state = vi.hoisted(() => ({
  locale: "ja" as LangCode,
  path: "",
  read: vi.fn<(slug: string) => Promise<PublicProperty | undefined>>(),
}));
vi.mock("@/lib/properties", async () => {
  const { getLocalizedProperty, isPropertyLocaleAllowed } = await import("@/lib/property-shared");
  return { getPublicPropertyBySlug: state.read, getLocalizedProperty, isPropertyLocaleAllowed };
});
vi.mock("@/lib/getRequestLocale", () => ({ getRequestLocale: async () => state.locale }));
vi.mock("next/navigation", () => ({ useRouter: () => ({}), usePathname: () => state.path }));
vi.mock("@/contexts/LanguageContext", () => ({ useLanguage: () => ({ locale: state.locale }) }));
vi.mock("@/hooks/useTranslation", () => ({
  useTranslation: () => ({ t: (key: string) => key, locale: state.locale }),
}));
vi.mock("@/components/shared/Breadcrumb", () => ({ Breadcrumb: () => null }));
vi.mock("@/components/shared/CtaBand", () => ({ CtaBand: () => null }));

const titles = { ja: "試験物件", en: "Test home", "zh-tw": "測試房屋", zh: "测试房屋" };
const questions = {
  ja: { rental: "初期費用", sale: "諸費用" },
  en: { rental: "move-in costs", sale: "purchase costs" },
  "zh-tw": { rental: "入住初期費用", sale: "購屋相關費用" },
  zh: { rental: "入住初期费用", sale: "购房相关费用" },
};

function listing(intent: "rental" | "sale"): PublicProperty {
  const spec: PublicProperty["spec"] = intent === "rental"
    ? {
        dealType: "rental", buildingType: "マンション", layout: "1K", exclusiveAreaSqm: 25,
        structure: "RC", floors: "3階", floorLocated: "2階", builtYm: "2022-01", deliveryYm: "即時",
        accessText: "", managementFee: "なし", deposit: "", keyMoney: "", guaranteeDeposit: "",
        renewalFee: "", insurance: "", guarantor: "", otherFees: "", contractType: "", contractPeriod: "", conditions: "",
      }
    : {
        dealType: "house", landAreaSqm: 100, privateRoadAreaSqm: 0, buildingAreaSqm: 85,
        builtYm: "2020-01", deliveryYm: "即時",
      };
  return {
    slug: "test-" + intent, status: "published", dealType: spec.dealType, spec,
    category: "other", tradeMode: "broker", priceYen: intent === "rental" ? 100000 : 30000000,
    title: titles.ja, description: "", images: [], access: [], locationText: "",
    infoUpdatedAt: "2026-01-01", nextUpdateAt: "2026-01-15", locales: ["ja", "en", "zh-tw", "zh"],
    translations: {
      en: { title: titles.en, description: "" },
      "zh-tw": { title: titles["zh-tw"], description: "" },
      zh: { title: titles.zh, description: "" },
    },
  };
}

function checkForm(html: string, category: "" | "sale" | "rental") {
  expect(html).toContain('id="contact-form"');
  expect(html).toContain(SOURCE_FIELD_LABEL[state.locale]);
  expect(html).toMatch(/<input[^>]+id="email"[^>]+required/);
  const phone = html.match(/<input[^>]+id="phone"[^>]*>/)?.[0];
  expect(phone).toBeDefined();
  expect(phone?.includes("required")).toBe(category === "rental");
  const options = html.match(/<select[^>]+id="category"[^>]*>([\s\S]*?)<\/select>/)?.[1];
  expect(options).toContain('value="' + category + '" selected');
  expect(html).not.toMatch(/id="(request|replyLocale|consent)"/);
}

describe.each(["ja", "en", "zh-tw", "zh"] as const)("従来の問い合わせ %s", locale => {
  const prefix = locale === "ja" ? "" : "/" + locale;
  beforeEach(() => {
    state.locale = locale;
    state.read.mockReset();
  });

  for (const [path, page] of [["/contact", Contact], ["/legal/contact", LegalContact]] as const) {
    it(path + " の一般フォームは種別と相談文が空のまま開く", async () => {
      state.path = prefix + path;
      const html = render(await page({}));
      checkForm(html, "");
      expect(html).toMatch(/<textarea[^>]+id="message"[^>]*><\/textarea>/);
      expect(html).toContain('value="other"');
      expect(html).toContain(path === "/contact" ? 'value="management"' : 'value="kyoninka"');
      expect(state.read).not.toHaveBeenCalled();
    });
  }

  it.each(["rental", "sale"] as const)("物件詳細の %s リンクを辿ると物件別の相談文を表示", async intent => {
    const property = listing(intent);
    const { slug } = property;
    state.read.mockResolvedValue(property);
    state.path = prefix + "/bukken/" + slug;
    const detail = render(await Detail({ params: Promise.resolve({ slug }) }));
    const href = detail.match(/href="([^"]*\blisting=[^"]*)"/)?.[1]?.replaceAll("&amp;", "&");
    expect(href).toBe(prefix + "/contact?intent=" + intent + "&listing=" + slug + "#contact-form");

    const url = new URL(href ?? "", "https://example.invalid");
    state.path = url.pathname;
    const html = render(await Contact({ searchParams: Promise.resolve(Object.fromEntries(url.searchParams)) }));
    checkForm(html, intent);
    const message = html.match(/<textarea[^>]+id="message"[^>]*>([^<]*)<\/textarea>/)?.[1];
    expect(message).toContain(titles[locale] + "\nhttps://luck428.com" + prefix + "/bukken/" + slug + "\n");
    expect(message).toContain(questions[locale][intent]);
    expect(state.read.mock.calls).toEqual([[slug], [slug]]);
  });

  it("相続と物件の指定が混在する場合は物件を読まず選択画面に戻す", async () => {
    state.path = prefix + "/contact";
    const html = render(await Contact({ searchParams: Promise.resolve({ intent: "souzoku", listing: "test-sale" }) }));
    expect(html).not.toContain("<form");
    expect(html).toContain('href="' + prefix + '/contact?intent=souzoku"');
    expect(state.read).not.toHaveBeenCalled();
  });
});
