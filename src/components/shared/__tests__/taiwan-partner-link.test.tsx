import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { languages } from "@/config/languages";
import { TaiwanPartnerLink } from "../TaiwanPartnerLink";

it.each(languages)("keeps the agency link separate from personal enquiries ($code)", ({ code }) => {
  const html = renderToStaticMarkup(<TaiwanPartnerLink locale={code} />);
  expect(html).toContain('<aside');
  expect(html.match(/href="https:\/\/taiwan\.luck428\.com\/#jp-partners"/g)).toHaveLength(1);
  expect(html).toContain(({ ja: "不動産会社", "zh-tw": "房仲業者", zh: "中介公司", en: "real estate agencies" })[code]);
});

it.each(["kaigai-owner", "souzoku"])("adds one entry to the end of %s", (name) => {
  const page = readFileSync("src/app/[locale]/(realestate)/" + name + "/page.tsx", "utf8");
  expect(page.match(/<TaiwanPartnerLink /g)).toHaveLength(1);
  const lastBlock = page.indexOf(name === "souzoku" ? "<CtaBand " : "<CannotHandle ");
  expect(lastBlock).toBeGreaterThan(0);
  expect(page.indexOf("<TaiwanPartnerLink ")).toBeGreaterThan(lastBlock);
});
