import type { LangCode } from "@/config/languages";

export const INHERITANCE_CONTACT = "/legal/contact?intent=souzoku-legal";
export const ESTIMATE_CONTACT = INHERITANCE_CONTACT + "&request=estimate#contact-form";
export const REQUESTS = ["", "steps", "estimate", "meeting"] as const;
export type InheritanceRequest = typeof REQUESTS[number];
export type EntryParams = Record<string, string | string[] | undefined>;

// A guide describes the referring page. Only an explicit intent selects this form.
export function inheritanceEntry({ intent, guide, via, request }: EntryParams) {
  if (Array.isArray(intent) && intent.includes("souzoku-legal")) return "conflict";
  if (intent !== "souzoku-legal") return "general";
  for (const value of [guide, via]) {
    if (Array.isArray(value) || (value && /^(legal|labor|realestate|profile)\.(opening|hiring|welfare)$/.test(value))) return "conflict";
  }
  return request === "estimate" ? "estimate" : "inquiry";
}

export const languageNames: Record<LangCode, string> = {
  ja: "日本語", "zh-tw": "繁體中文", en: "English", zh: "简体中文",
};

export const intake = {
  ja: {
    title: "相続・家族信託・遺言のご相談とお見積り", intro: "「海外に相続人がいる」「実家の管理を子に託したい」「遺言を準備したい」など、ご希望をお聞かせください。戸籍収集だけのご依頼も承ります。日本で準備できる書類と費用をご案内します。",
    caution: "初回は状況を一言で。口座番号、証明書の画像やご家族の個人情報は送らないでください。",
    jump: "フォームで相談する", line: "グループ共通のLINE", alternative: "メールでもご相談いただけます。", other: "ほかのご相談",
    conflict: "ご希望の相談先を選んでください", reply: "返信希望言語", request: "ご希望（任意）",
    choices: { "": "指定なし", steps: "進め方を知りたい", estimate: "見積りを相談したい", meeting: "面談を希望" },
    review: "入力内容を確認する", edit: "入力に戻る", submit: "相談内容を送信する", confirm: "送信内容の確認",
    complete: "ご相談を受け付けました", next: "内容を確認し、メールでご連絡します。まだ契約は成立していません。書類の送付が必要になった場合は、方法を別途ご案内します。",
    ignore: "このメールは受付の自動返信です。お心当たりがない場合は破棄してください。",
  },
  "zh-tw": {
    title: "繼承、家族信託與遺囑諮詢及報價", intro: "請簡述您的需求，例如辦理跨國繼承、將房子交給子女管理或準備遺囑。也可以只委託調閱日本戶籍謄本。我們會說明在日本能準備的文件與費用。",
    caution: "簡單說明情況即可。請先不要傳送銀行帳號、證件照片或家人的個人資料。",
    jump: "填寫諮詢表單", line: "集團共用 LINE", alternative: "也可以用電子郵件諮詢。", other: "其他諮詢",
    conflict: "請選擇您想諮詢的窗口", reply: "希望回覆的語言", request: "您的需求（選填）",
    choices: { "": "不指定", steps: "了解流程", estimate: "詢問費用", meeting: "預約面談" },
    review: "確認填寫內容", edit: "返回修改", submit: "送出諮詢", confirm: "確認諮詢內容",
    complete: "已收到您的諮詢", next: "我們會確認內容，並以電子郵件回覆。目前尚未簽約。如需提供文件，我們會另行說明寄送方式。",
    ignore: "這是系統自動寄出的確認信。如非您本人填寫，請忽略這封信。",
  },
  en: {
    title: "Inheritance, family trusts and wills — inquiries and fees", intro: "Tell us about an heir abroad, a home you want your children to manage or a will you want to prepare. You can also request just the Japanese family records. We’ll explain what we can prepare in Japan and what it costs.",
    caution: "A brief outline is enough. Please leave out account numbers, ID images and relatives’ personal details.",
    jump: "Use the inquiry form", line: "Group LINE account", alternative: "You can also email us.", other: "Other inquiries",
    conflict: "Choose the service you want to contact", reply: "Preferred reply language", request: "Your request (optional)",
    choices: { "": "No preference", steps: "Next steps", estimate: "Fee estimate", meeting: "Request a meeting" },
    review: "Review inquiry", edit: "Edit details", submit: "Send inquiry", confirm: "Review your inquiry",
    complete: "We’ve received your inquiry.", next: "We’ll review it and reply by email. This is not a contract. If we need documents, we’ll explain how to send them separately.",
    ignore: "This is an automatic receipt. If you didn’t make this inquiry, please disregard this email.",
  },
  zh: {
    title: "继承、家族信托与遗嘱咨询及报价", intro: "请简述您的需求，例如办理跨国继承、把房子交给子女管理或准备遗嘱。也可以只委托调取日本户籍材料。我们会说明在日本能准备的材料和费用。",
    caution: "简单介绍情况即可。请先不要发送银行账号、证件照片或家人的个人信息。",
    jump: "填写咨询表单", line: "集团共用 LINE", alternative: "也可以通过电子邮件咨询。", other: "其他咨询",
    conflict: "请选择您要咨询的窗口", reply: "希望回复的语言", request: "您的需求（选填）",
    choices: { "": "不指定", steps: "了解流程", estimate: "咨询费用", meeting: "预约面谈" },
    review: "确认填写内容", edit: "返回修改", submit: "提交咨询", confirm: "确认咨询内容",
    complete: "已收到您的咨询", next: "我们会核对内容并通过电子邮件回复。目前尚未签约。如需提供材料，我们会另行说明寄送方式。",
    ignore: "这是系统自动发送的确认邮件。如非您本人填写，请忽略这封邮件。",
  },
} as const;
