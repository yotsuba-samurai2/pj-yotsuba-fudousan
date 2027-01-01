import { isValidElement, type ReactNode } from "react";
import { renderToStaticMarkup as render } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import type { LangCode } from "@/config/languages";
import { InheritanceLinks, type Publications } from "../InheritanceLinks";
import { CtaBand } from "@/components/shared/CtaBand";
import { InheritanceFeeExamples } from "@/app/[locale]/(legal)/legal/ryokin/InheritanceFees";
import { guide } from "@/app/[locale]/(legal)/legal/services/inheritance/guide";
import { addLocalePrefix, consultationLocaleSuffix } from "@/lib/locale";
import { HOUSE_CONTACT, INHERITANCE_CONTACT, intake } from "@/lib/legal/inheritance-intake";

const state = vi.hoisted(() => ({ locale: "zh-tw" as LangCode }));
vi.mock("@/contexts/LanguageContext", () => ({ useLanguage: () => ({ locale: state.locale }) }));
vi.mock("@/lib/getRequestLocale", () => ({ getRequestLocale: async () => state.locale }));
vi.mock("@/lib/prisma", () => ({ prisma: { column: { findMany: vi.fn().mockResolvedValue([]) } } }));
vi.mock("@/lib/columns", () => ({ getLegalColumnBySlug: async () => undefined, isLocaleAllowed: () => false }));

function findSection(node: ReactNode, id: string): ReactNode {
  if (Array.isArray(node)) return node.map(child => findSection(child, id)).find(Boolean);
  if (!isValidElement<{ id?: string; children?: ReactNode }>(node)) return null;
  return node.props.id === id ? node : findSection(node.props.children, id);
}

function findCtaBands(node: ReactNode): Parameters<typeof CtaBand>[0][] {
  if (Array.isArray(node)) return node.flatMap(findCtaBands);
  if (isValidElement<Parameters<typeof CtaBand>[0]>(node) && node.type === CtaBand) return [node.props];
  return isValidElement<{ children?: ReactNode }>(node) ? findCtaBands(node.props.children) : [];
}

describe("Taiwan inheritance entries", () => {
  it("keeps property and document inquiries separate on legal aliases and in local previews", async () => {
    state.locale = "zh-tw";
    const service = await import("@/app/[locale]/(legal)/legal/services/inheritance/page");
    try {
      for (const [flag, origin] of [["1", "https://luck428.com"], ["0", ""]]) {
        vi.stubEnv("NEXT_PUBLIC_GUIDE_CANONICAL", flag);
        const { props } = await service.default();
        const html = render(findSection(props.children, "home"));
        expect(html).toContain('href="' + origin + '/zh-tw/contact?intent=souzoku"');
        expect(html).toContain('href="' + origin + '/zh-tw/souzoku"');
        expect(html).toContain('href="/zh-tw/legal/contact?intent=souzoku-legal"');
        expect(html).not.toContain('href="/zh-tw/contact"');
      }
    } finally {
      vi.unstubAllEnvs();
    }
  });


  it.each(["ja", "zh-tw"] as const)("presents two single-office routes with matching logos in %s", async locale => {
    state.locale = locale;
    const guidePage = await import("@/app/[locale]/(realestate)/souzoku/taiwan/page");
    const { props } = await guidePage.default();
    const html = render(props.lead);
    expect(html).toContain('id="inheritance-contacts"');
    const links = html.match(/<a [^>]*>.*?<\/a>/g)!;
    expect(links).toHaveLength(2);
    for (const [index, path, logo, operator] of [
      [0, INHERITANCE_CONTACT, "legal-horizontal.png", "四葉行政書士事務所"],
      [1, HOUSE_CONTACT, "realestate-horizontal.png", "四葉不動産株式会社"],
    ] as const) {
      expect(links[index]).toContain('href="' + addLocalePrefix(path, locale) + '"');
      expect(links[index]).toContain(logo);
      expect(links[index]).toContain(operator);
    }
    if (locale === "zh-tw") {
      expect(links[0]).toContain("詢問繼承文件｜四葉行政書士事務所");
      expect(links[1]).toContain("詢問房屋管理、出租或出售｜四葉不動産株式会社");
    }
    expect(render(props.footerContent)).toContain('href="#inheritance-contacts"');
    const metadata = await guidePage.generateMetadata();
    expect(metadata.alternates?.canonical).toBe(props.serviceExtra.url);
    expect(Object.keys(metadata.alternates?.languages ?? {})).toHaveLength(3);
  });

  it.each(["ja", "zh-tw", "en", "zh"] as const)("distinguishes shared LINE from the house form in %s", async locale => {
    state.locale = locale;
    const estatePage = await import("@/app/[locale]/(realestate)/souzoku/page");
    const page = await estatePage.default();
    const bands = findCtaBands(page);
    expect(bands).toHaveLength(1);
    expect(bands[0]).toMatchObject({ businessKey: "realestate", sharedLine: true });
    const html = render(await CtaBand(bands[0]));
    expect(html).toContain('href="' + addLocalePrefix(HOUSE_CONTACT, locale) + '"');
    expect(html).toContain("四葉不動産株式会社");
    expect(html).toContain('href="' + addLocalePrefix("/line", locale) + '"');
    expect(html).toContain(intake[locale].line);
    expect(html).not.toMatch(/直接連到|直接连到|つながります|directly to our representative/);
  });

  it.each(["ja", "zh-tw", "en", "zh"] as const)("keeps fee examples on the service page with detailed fees and document intake in %s", async locale => {
    state.locale = locale;
    const servicePage = await import("@/app/[locale]/(legal)/legal/services/inheritance/page");
    const { props } = await servicePage.default();
    const closing = render(props.footerContent);
    const lead = render(props.lead);
    for (const html of [lead, closing]) {
      expect(html).toContain('href="' + addLocalePrefix(INHERITANCE_CONTACT, locale) + '"');
      expect(html).toContain(guide[locale].ask);
      expect(html).toContain("LINE");
      expect(html).toContain('href="' + addLocalePrefix("/line", locale) + '"');
    }
    if (locale === "zh-tw") {
      expect(lead).toContain("用中文詢問日本繼承文件與費用");
      expect(closing).toContain("無須提供委託人姓名");
    }
    expect(lead).toContain('href="#fee-examples"');
    expect(consultationLocaleSuffix("/legal/services/inheritance", "", "#fee-examples")).toBe("#fee-examples");
    const fees = render(<InheritanceFeeExamples locale={locale} detailLabel={guide[locale].detail} />);
    expect(fees).toContain('id="fee-examples"');
    expect(fees).toContain('href="' + addLocalePrefix("/legal/ryokin#documents", locale) + '"');
    for (const fee of ["33,000", "11,000", "55,000"]) expect(fees).toContain(fee);
    const metadata = await servicePage.generateMetadata();
    expect(metadata.alternates?.canonical).toBe("https://luck428.com" + addLocalePrefix("/legal/services/inheritance", locale));
    expect(Object.keys(metadata.alternates?.languages ?? {})).toHaveLength(5);
  });
});

describe("only verified contextual links", () => {
  const purposes = ["seal", "will", "members"] as const;
  const example = { name: "Test", operator: "Test office", width: 445, height: 108 };
  const fixtures: Publications = {
    seal: { "zh-tw": { ...example, href: "https://example.invalid/seal", logo: "/ji-zh-tw.svg" } },
    will: { "zh-tw": { ...example, href: "https://example.invalid/will", logo: "/tw-zh-tw.svg", width: 428 } },
    members: {
      ja: { ...example, href: "https://example.invalid/members-ja", logo: "/samurai.svg" },
      "zh-tw": { ...example, href: "https://example.invalid/members-tw", logo: "/samurai.svg" },
    },
  };

  it.each([
    ["ja", "/samurai/specialty/souzoku-yuigon", "ja", "相続に対応する専門家を探す"],
    ["zh-tw", "/zh-tw", "zh-TW", "查找提供繼承服務的專業人士"],
    ["zh", "/zh", "zh-CN", "查找提供继承服务的专业人士"],
    ["en", "/en", "en", "Find an inheritance professional"],
  ] as const)("opens the same-language inheritance directory for %s", (locale, path, lang, label) => {
    const html = render(<InheritanceLinks locale={locale} purposes={purposes} />);
    expect(html.match(/<a /g)).toHaveLength(1);
    expect(html).toContain('href="https://www.samurai.co.jp' + path + '"');
    expect(html.toLowerCase()).toContain('hreflang="' + lang.toLowerCase() + '"');
    expect(html).toContain(label);
    expect(html).not.toContain("（日文）");
    expect(html).toContain("四葉不動産株式会社");
    expect(html).toContain('/yotsuba/samurai.svg');
    expect(render(<InheritanceLinks locale={locale} purposes={["seal", "will"]} />)).toBe("");
  });

  it.each([
    ["ja", "/", "/taiwan/ja/"],
    ["zh-tw", "/zh-tw/", "/taiwan/"],
    ["zh", "/zh/", null],
    ["en", "/en/", null],
  ] as const)("links to the published guide and only an available memo in %s", (locale, guide, memo) => {
    const html = render(<InheritanceLinks locale={locale} purposes={["members", "guide", "memo", "guide"]} />);
    expect(html.match(/<a /g)).toHaveLength(memo ? 3 : 2);
    expect(html).toContain('href="https://japaninheritance.com' + guide + '"');
    expect(html).toContain('/yotsuba/ji-' + locale + '.svg');
    expect(html).toContain('四葉行政書士事務所');
    if (memo) {
      expect(html).toContain('href="https://japaninheritance.com' + memo + '"');
      expect(html).toContain('/yotsuba/tw-' + locale + '.svg');
      expect(html).toContain('浦松丈二');
    } else {
      expect(html).not.toContain('/taiwan/');
    }
    expect(render(<InheritanceLinks locale={locale} purposes={["guide", "memo"]} publications={{}} />)).toBe("");
  });

  it("does not substitute Japanese when the requested directory is withdrawn", () => {
    const publications = { members: { ja: fixtures.members!.ja } };
    expect(render(<InheritanceLinks locale="zh-tw" purposes={purposes} publications={publications} />)).toBe("");
  });

  it("matches language and purpose, and displays the logo and the action in one link", () => {
    const html = render(<InheritanceLinks locale="zh-tw" purposes={purposes} publications={fixtures} />);
    const links = html.match(/<a [^>]*>.*?<\/a>/g)!;
    expect(links).toHaveLength(3);
    for (const [i, path, logo, text] of [
      [0, "seal", "ji-zh-tw.svg", "重新申請印鑑證明前的確認事項"],
      [1, "will", "tw-zh-tw.svg", "整理立遺囑前的準備事項"],
      [2, "members-tw", "samurai.svg", "查找提供繼承服務的專業人士"],
    ] as const) {
      expect(links[i]).toContain("https://example.invalid/" + path);
      expect(links[i]).toContain(logo);
      expect(links[i]).toContain(text);
    }
    expect(html).not.toContain("（日文）");
    expect(render(<InheritanceLinks locale="zh-tw" purposes={["seal"]} publications={fixtures} />)).not.toContain("/will");
  });

  it("removes an inactive link, an empty block or an unapproved translation", () => {
    for (const locale of ["en", "zh"] as const) {
      expect(render(<InheritanceLinks locale={locale} purposes={purposes} publications={fixtures} />)).toBe("");
    }
    for (const disabled of purposes) {
      const publications = { ...fixtures, [disabled]: undefined };
      expect(render(<InheritanceLinks locale="zh-tw" purposes={[disabled]} publications={publications} />)).toBe("");
      expect(render(<InheritanceLinks locale="zh-tw" purposes={purposes} publications={publications} />).match(/<a /g)).toHaveLength(2);
    }
    expect(render(<InheritanceLinks locale="zh-tw" purposes={purposes} publications={{}} />)).toBe("");
  });
});
