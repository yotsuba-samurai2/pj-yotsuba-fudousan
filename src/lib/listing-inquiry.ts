import type { LangCode } from "@/config/languages";
import { rentalSearchNote } from "./rental-search-criteria";
import { findSchoolBySlug } from "./school-district";
import { getLocalizedProperty, isPubliclyVisible, type PublicProperty } from "./property-shared";
import { canonicalUrl } from "./seo";

export type ListingInquiry = {
  category: "rental" | "sale";
  message: string;
  propertyId?: string;
};

const ASK = {
  ja: { rental: "この物件の空き状況と初期費用の内訳、入居可能日を教えてください。", sale: "この物件の販売状況と購入時の諸費用を教えてください。", district: "この小学校の通学区域で物件を探しています。", rent: "賃貸希望", buy: "購入希望" },
  en: { rental: "Please check availability, move-in costs and the earliest move-in date.", sale: "Is this property still for sale? Please share the purchase costs.", district: "I am looking for a home in this school district.", rent: "To rent", buy: "To buy" },
  "zh-tw": { rental: "請協助確認此物件是否仍可承租、入住初期費用明細及可入住日期。", sale: "請協助確認此物件是否仍在出售，以及購屋相關費用。", district: "我想在這所小學的學區內找房。", rent: "租屋", buy: "購屋" },
  zh: { rental: "请帮我确认该房源能否租住、入住初期费用明细和可入住日期。", sale: "请帮我确认该房源是否仍在出售，以及购房相关费用。", district: "我想在这所小学的学区内找房。", rent: "租房", buy: "购房" },
};

// Never copy a URL parameter into the message. Only server-verified, localized
// listings or a known school can supply the editable draft.
export async function resolveListingInquiry(
  query: Record<string, string | string[] | undefined>,
  locale: LangCode,
  readPublic: (slug: string) => Promise<PublicProperty | undefined>,
): Promise<ListingInquiry | undefined> {
  const { intent, listing } = query;
  if (typeof intent !== "string") return;
  const copy = ASK[locale];
  const note = rentalSearchNote(query, locale);
  if (intent === "rental" && !listing && note) return {category:"rental", message: copy.rent + "\n" + note};
  const schoolIntent = /^gakku-([a-z]+)-(rental|sale)$/.exec(intent);
  if (schoolIntent && !listing) {
    const school = findSchoolBySlug(schoolIntent[1]);
    if (!school) return;
    const rental = schoolIntent[2] === "rental";
    return {
      category: rental ? "rental" : "sale",
      message: [school.formalName, rental ? copy.rent : copy.buy, copy.district, rental && note].filter(Boolean).join("\n"),
    };
  }
  if ((intent !== "rental" && intent !== "sale") || typeof listing !== "string" ||
      !/^[a-z0-9][a-z0-9-]{0,159}$/.test(listing)) return;
  const property = await readPublic(listing);
  if (!property || property.slug !== listing || !isPubliclyVisible(property, locale)) return;
  if ((property.dealType === "rental") !== (intent === "rental")) return;
  const p = getLocalizedProperty(property, locale);
  return {
    category: intent,
    propertyId: p.slug,
    message: [p.title, canonicalUrl("realestate", "/bukken/" + p.slug, locale), copy[intent]].join("\n"),
  };
}
