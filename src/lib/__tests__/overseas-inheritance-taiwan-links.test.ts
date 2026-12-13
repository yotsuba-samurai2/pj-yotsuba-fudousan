import { describe, expect, it } from "vitest";
import { fixOverseasInheritanceTaiwanLinks as fix } from "@/lib/legal/overseas-inheritance-taiwan-links";

const slug = "souzoku-kaigai-gaikokuseki";
const household = "/legal/column/taiwan-koseki-jokoseki-shutoku";
const seal = "/legal/column/taiwan-inkan-shomei-isan-bunkatsu";

describe("overseas inheritance guide's Taiwan document links", () => {
  it.each([
    ["zh", "台湾除户誊本哪里取？", "有台湾居住继承人的遗产分割协议书"],
    ["zh-tw", "台灣除戶謄本哪裡取？", "有台灣居住繼承人的遺產分割協議書"],
    ["en", "Where to obtain a Taiwanese removed family register", "An estate division agreement when an heir lives in Taiwan"],
  ] as const)("replaces only the known repetitions in %s", (locale, h, s) => {
    const link = (label: string, url: string) => `[${label}](${url})`;
    const past = [link(h,"https://luck428.com"+household), link(s,"https://luck428.com"+seal)];
    const future = [link(h,"/"+locale+household), link(s,"/"+locale+seal)];
    const unaffected = link("日本語", "https://luck428.com"+household);
    const body = [...past, unaffected, ...past].join("\n");
    const column = {slug, translations: {[locale]: {content: body, title:"title", excerpt:"excerpt"}}};
    expect(fix(column, locale, body)).toBe([...future,unaffected,...future].join("\n"));
    expect(fix({...column, slug:"unrelated"}, locale, body)).toBe(body);
    expect(fix(column, "ja", body)).toBe(body);
    expect(fix(column, locale, "fallback "+body)).toBe("fallback "+body);
    expect(fix({slug, translations:{}}, locale, body)).toBe(body);
  });
});
