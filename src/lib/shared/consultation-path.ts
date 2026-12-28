import { RENT_REVIEW_SLUG } from "../owner-rent-review";
import type { LangCode } from "@/config/languages";
import { CONTACT_HREF, type BusinessKey } from "./office-public";

import { MAINLAND_INHERITANCE_COLUMN_PATH } from "../legal/mainland-inheritance-contact";

// Exact matches only. Use the existing form categories and analytics allowlist.
const paths = {
  ["/column/" + RENT_REVIEW_SLUG]: ["rentReview", "management"],
  [MAINLAND_INHERITANCE_COLUMN_PATH]: ["overseas", "souzoku-legal"],
  "/legal/column/taiwan-inkan-shomei-isan-bunkatsu": ["seal", "souzoku-legal"],
  "/legal/column/taiwan-koseki-jokoseki-shutoku": ["registry", "souzoku-legal"],
  "/legal/column/souzoku-kaigai-gaikokuseki": ["overseas", "souzoku-legal"],
  "/column/taiwan-jin-souzoku-tetsuzuki": ["estate", "souzoku"],
  "/column/taiwan-souzoku-japan-fudosan": ["estate", "souzoku"],
  "/column/kodate-akiya-group-home-ni-kasu": ["owner", "gh-owner"],
  "/legal/column/group-home-kinrin-setsumei": ["neighbors", "shogai-fukushi"],
  "/legal/column/group-home-bukken-sagashikata-youto-chiiki": ["operator", "shogai-fukushi"],
  "/legal/column/group-home-shitei-kijun-bukken-menseki": ["operator", "shogai-fukushi"],
  "/column/chugokugo-oya-kodomo-ryugaku-sumai-shutoku-meigi": ["buyer", "sale"],
  "/gakku": ["school", "gakku"],
} as const;
export type ConsultationTopic = (typeof paths)[keyof typeof paths][0];

const topics = {
  management: { ja: "家賃の見直しと売却", en: "Rent review and sale", "zh-tw": "調租與出售", zh: "调租与出售" },
  "souzoku-legal": { ja: "海外が関わる相続書類", en: "Cross-border inheritance documents", "zh-tw": "跨國繼承文件", zh: "跨境继承文件" },
  souzoku: { ja: "日本の相続不動産", en: "Inherited property in Japan", "zh-tw": "在日本繼承的不動產", zh: "在日本继承的房产" },
  "gh-owner": { ja: "グループホームに貸す", en: "Letting to a group home", "zh-tw": "出租給團體家屋", zh: "出租给团体家屋" },
  "shogai-fukushi": { ja: "グループホームの開設", en: "Opening a group home", "zh-tw": "開設團體家屋", zh: "开办团体家屋" },
  sale: { ja: "留学中の住まいの購入", en: "Buying a student home", "zh-tw": "在日本為留學子女購屋", zh: "在日本为留学子女购房" },
  gakku: { ja: "学区から住まいを探す", en: "Homes by school district", "zh-tw": "依學區找房", zh: "按学区找房" },
};

const operatorLabels = {
  ja: ["指定申請", "物件探し"], en: ["Provider approval", "Find a property"],
  "zh-tw": ["指定申請", "尋找物件"], zh: ["指定申请", "寻找房源"],
};
export const ghPropertyHref = "/contact?intent=bukken-gh#contact-form";

export function consultationPath(base: string, locale: LangCode) {
  // The other three editions have dedicated mainland wording and a form-only layout.
  if (base === MAINLAND_INHERITANCE_COLUMN_PATH && locale !== "zh-tw") return null;
  if (!Object.hasOwn(paths, base)) return null;
  const [topic, intent] = paths[base as keyof typeof paths];
  const business: BusinessKey = base.startsWith("/legal/") ? "legal" : "realestate";
  return { topic, business, intent, operator: topic === "operator" ? operatorLabels[locale] : undefined, title: topics[intent][locale], href: CONTACT_HREF[business] + "?intent=" + intent + "#contact-form" };
}
