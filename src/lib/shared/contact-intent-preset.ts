import type { LangCode } from "@/config/languages";
import { findSchoolBySlug } from "@/lib/school-district";
import { CATEGORY_ORDER_BY_BUSINESS, CATEGORY_ORDER_DEFAULT } from "./contact-intake";
import { COMPANY_CONTACT_INTENT, COMPANY_TEMPLATE } from "./company-intake";
import { PROPERTY_TEMPLATE, PROPERTY_TEMPLATE_GENERAL, PROPERTY_TEMPLATE_GH_JA } from "./property-intake";

const AKIYA_EXAMPLE: Record<LangCode, string> = {
  ja: "例：文京区小石川。家具や荷物が残っています。",
  en: "Example: Koishikawa, Bunkyo. Furniture and belongings are still in the house.",
  "zh-tw": "例如：文京區小石川，屋內還留有家具或物品。",
  zh: "例如：文京区小石川，房屋内仍有家具或物品。",
};

const SCHOOL_INQUIRY_LABELS = {
  ja: { school: "希望学区", rental: "賃貸", sale: "購入", preference: "賃貸・購入のご希望（未定でも可）", budget: "ご予算（月額または購入総額）", rentalBudget: "月額予算（管理費込み）", saleBudget: "購入予算", timing: "入居希望時期", conditions: "間取り・その他の条件" },
  en: { school: "Preferred Japanese school district", rental: "Renting", sale: "Buying", preference: "Looking to rent or buy (undecided is fine)", budget: "Budget (monthly rent or total purchase price)", rentalBudget: "Monthly budget (including management fees)", saleBudget: "Purchase budget", timing: "Preferred move-in date", conditions: "Layout and other requirements" },
  "zh-tw": { school: "希望的學區", rental: "租屋", sale: "購屋", preference: "想租屋或購屋（尚未決定也可以）", budget: "預算（每月租金或購屋總價）", rentalBudget: "每月預算（含管理費）", saleBudget: "購屋預算", timing: "希望入住時間", conditions: "格局及其他條件" },
  zh: { school: "希望的学区", rental: "租房", sale: "购房", preference: "希望租房还是购房（尚未决定也可以）", budget: "预算（每月租金或购房总价）", rentalBudget: "每月预算（含管理费）", saleBudget: "购房预算", timing: "希望入住时间", conditions: "户型及其他条件" },
} satisfies Record<LangCode, Record<"school" | "rental" | "sale" | "preference" | "budget" | "rentalBudget" | "saleBudget" | "timing" | "conditions", string>>;

function schoolInquiryPreset(intent: string, locale: LangCode) {
  const match = /^gakku-([a-z]+)(?:-(rental|sale))?$/.exec(intent);
  if (!match || match[0] !== intent) return null;
  const school = findSchoolBySlug(match[1]);
  if (!school) return null;
  const c = SCHOOL_INQUIRY_LABELS[locale];
  if (!match[2]) {
    return {
      category: "bukken",
      message: [
        `${c.school}: ${school.formalName}`,
        `${c.preference}: `,
        `${c.budget}: `,
        `${c.timing}: `,
        `${c.conditions}: `,
      ].join("\n"),
      placeholder: undefined,
    };
  }
  const category = match[2] === "rental" ? "rental" : "sale";
  return {
    category,
    message: [
      `${c.school}: ${school.formalName} (${c[category]})`,
      `${category === "rental" ? c.rentalBudget : c.saleBudget}: `,
      `${c.timing}: `,
      `${c.conditions}: `,
    ].join("\n"),
    placeholder: undefined,
  };
}

/** Resolve only categories shown by the destination form; preserve each property's template. */
export function contactIntentPreset(intent: string, business: string, locale: LangCode) {
  const keys = CATEGORY_ORDER_BY_BUSINESS[business] ?? CATEGORY_ORDER_DEFAULT;
  if (business === "realestate") {
    const school = schoolInquiryPreset(intent, locale);
    if (school && keys.includes(school.category)) return school;
  }
  const propertyIntent = ["bukken", "bukken-general", "bukken-gh"].includes(intent);
  const category = propertyIntent ? "bukken" : intent;
  if (!keys.includes(category)) return null;
  let message = "";
  if (propertyIntent) {
    message = intent === "bukken-gh"
      ? PROPERTY_TEMPLATE_GH_JA
      : intent === "bukken-general" ? PROPERTY_TEMPLATE_GENERAL[locale] : PROPERTY_TEMPLATE[locale];
  } else if (business === "legal" && intent === COMPANY_CONTACT_INTENT) {
    message = COMPANY_TEMPLATE[locale];
  }
  return business === "realestate" && category === "akiya"
    ? { category, message, placeholder: AKIYA_EXAMPLE[locale] }
    : { category, message, placeholder: undefined };
}
