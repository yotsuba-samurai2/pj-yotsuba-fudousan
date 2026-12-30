import type { LangCode } from "@/config/languages";
export const INVESTOR_INTENTS: Record<string, Record<LangCode, string>> = {
  "off-market": { ja: "非公開物件について問い合わせます。", en: "I would like to ask about off-market properties.", "zh-tw": "我想洽詢非公開物件。", zh: "我想咨询非公开房源。" },
  "club-join": { ja: "四葉倶楽部への入会について問い合わせます。", en: "I would like to ask about joining Yotsuba Club.", "zh-tw": "我想洽詢加入四葉俱樂部。", zh: "我想咨询加入四叶俱乐部。" },
  "large-investment": { ja: "30億円以上の投資案件について相談します。", en: "I would like to consult about an investment of JPY 3 billion or more.", "zh-tw": "我想洽詢30億日圓以上的投資案件。", zh: "我想咨询30亿日元以上的投资项目。" },
};
