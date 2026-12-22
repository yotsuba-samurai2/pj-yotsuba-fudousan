import type { LangCode } from "@/config/languages";

export const MAINLAND_INHERITANCE_COLUMN_PATH =
  "/legal/column/chugoku-tairiku-souzokunin-shinzoku-koshosho-ryoji-ninsho";
const CONTACT_PATH = "/legal/contact?intent=souzoku-legal#contact-form";

const COPY = {
  ja: {
    heading: "日本側の相続書類についてのご相談",
    details: "中国本土で準備する書類の名称と、日本での提出先を分かる範囲でお知らせください。証明書の写しや番号は不要です。",
    label: "相続書類の問い合わせ",
  },
  en: {
    heading: "Inheritance documents from mainland China for use in Japan",
    details: "Tell us which document you need from mainland China and who will receive it in Japan. Please omit ID numbers and copies.",
    label: "Ask about inheritance documents",
  },
  zh: {
    heading: "咨询日本端的继承文件准备",
    details: "请说明需要在中国大陆准备的文件名称及日本的接收机构。请勿发送证件号码或文件副本。",
    label: "咨询继承文件",
  },
} as const;

/** Exact public article only. The Taiwan reader's edition keeps the normal contact options. */
export function getMainlandInheritanceContact(basePath: string, locale: LangCode) {
  if (basePath !== MAINLAND_INHERITANCE_COLUMN_PATH || locale === "zh-tw") return null;
  return { ...COPY[locale], href: CONTACT_PATH };
}
