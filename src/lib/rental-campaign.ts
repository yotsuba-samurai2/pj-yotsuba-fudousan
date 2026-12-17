import type { LangCode } from "@/config/languages";
import { addLocalePrefix } from "./locale";
export type RentalCampaignKind = "gakku" | "property" | "external";
export type RentalCampaignContext = { sourcePage: string; kind?: RentalCampaignKind; propertyId?: string; propertyName?: string; school?: string; rent?: number; feeType?: string };
export const RENTAL_CAMPAIGN_COPY = {
  ja: { title: "気になる物件はLINEでご相談ください", body: "物件のURLやご希望の学区・賃料・広さをお送りください。募集状況や初期費用を確認してご案内します。", line: "LINEで相談する", school: "学区から探す", fee: "賃貸の仲介手数料", homeTitle: "文京区の賃貸を、学区から探す。", lead: "小学校ごとに、通学区域と現在の募集物件を確認できます。", copy: "相談内容をコピー", copied: "コピーしました", copyNote: "下の内容をコピーしてLINEに貼り付け、気になる物件やご希望を追記してください。", failed: "コピーできない場合は下の文章を選択してコピーしてください。", consult: "LINEで物件を相談", definition: "ご希望の物件名と号室をお知らせください。仲介手数料を含む初期費用の内訳をご案内します。" },
  en: { title: "Ask us about a property via LINE", body: "Send the listing URL or your preferred school district, rent and size. We will check availability and move-in costs.", line: "Ask via LINE", school: "Search by school district", fee: "Rental brokerage fees", homeTitle: "Find a Bunkyo rental by school district.", lead: "Explore school zones and available rentals by elementary school.", copy: "Copy inquiry", copied: "Copied", copyNote: "Copy this inquiry into LINE and add the property URL or your wishes.", failed: "If copying fails, select and copy the text below.", consult: "Ask about rentals via LINE", definition: "Send us the building name and unit number for an itemized estimate of move-in costs, including brokerage fees." },
  "zh-tw": { title: "感興趣的物件歡迎用LINE諮詢", body: "請提供物件連結或希望的學區、租金與面積。我們會確認招租狀況與入住費用。", line: "用LINE諮詢", school: "依學區找房", fee: "租屋仲介費", homeTitle: "依學區尋找文京區租屋。", lead: "可依小學查看學區及招租中的物件。", copy: "複製諮詢內容", copied: "已複製", copyNote: "請將下方內容複製到LINE，並加上感興趣的物件或您的條件。", failed: "無法複製時，請選取下方文字並複製。", consult: "用LINE諮詢租屋", definition: "請提供物件名稱與房號，我們將說明包含仲介費的入住費用明細。" },
  zh: { title: "感兴趣的房源欢迎用LINE咨询", body: "请提供房源链接或期望的学区、租金和面积。我们会确认招租情况和入住费用。", line: "用LINE咨询", school: "按学区找房", fee: "租房中介费", homeTitle: "按学区查找文京区租房。", lead: "按小学查看学区和在租房源。", copy: "复制咨询内容", copied: "已复制", copyNote: "请将下方内容复制到LINE，并加上感兴趣的房源或您的条件。", failed: "无法复制时，请选取下方文字并复制。", consult: "用LINE咨询租房", definition: "请提供房源名称和房号，我们会说明包含中介费的入住费用明细。" },
} satisfies Record<LangCode, Record<string, string>>;

export function rentalLineHref(c: RentalCampaignContext, locale: LangCode) {
  const q = new URLSearchParams({ campaign: c.kind ?? "external", from: c.sourcePage.split(/[?#]/)[0] });
  if (c.propertyId) q.set("property", c.propertyId);
  if (c.school) q.set("school", c.school);
  return `${addLocalePrefix("/line", locale)}?${q}`;
}
/** Metadata from our published routes only. Never send query strings or user input to GA. */
export function rentalEventParams(c: RentalCampaignContext) {
  return { source_page: c.sourcePage.split(/[?#]/)[0], campaign_source: c.kind ?? "external", ...(c.propertyId ? { property_id: c.propertyId } : {}), ...(c.school ? { school: c.school } : {}), ...(c.rent ? { rent: c.rent } : {}), ...(c.feeType ? { fee_type: c.feeType } : {}) };
}
