import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { TaiwanInheritanceQuestions } from "@/components/column/TaiwanInheritanceQuestions";

for (const locale of ["ja", "zh-tw", "zh", "en"] as const) {
  it.each([
    ["taiwan-inkan-shomei-isan-bunkatsu", "seal-or-certificate", "bank-form-or-agreement"],
    ["taiwan-koseki-jokoseki-shutoku", "name-character-check", "certified-heir-list"],
  ])("links %s in " + locale, (slug, tw, bank) => {
    const html = renderToStaticMarkup(<TaiwanInheritanceQuestions {...{ slug, locale }} />);
    expect(html.match(/href=/g)).toHaveLength(2);
    expect(html).toContain(`https://japaninheritance.com/taiwan/qa/${locale}/${tw}/`);
    expect(html).toContain(`https://japaninheritance.com/qa/${locale}/${bank}/`);
  });
}
it.each(["unrelated", "toString"])("ignores %s", slug => {
  expect(renderToStaticMarkup(<TaiwanInheritanceQuestions slug={slug} locale="ja" />)).toBe("");
});
