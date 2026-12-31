import type { LangCode } from "@/config/languages";

export const INHERITANCE_CONTACT = "/legal/contact?intent=souzoku-legal";
export const ESTIMATE_CONTACT = INHERITANCE_CONTACT + "&request=estimate#contact-form";
export const REQUESTS = ["", "steps", "estimate", "meeting"] as const;
export type InheritanceRequest = typeof REQUESTS[number];
export type EntryParams = Record<string, string | string[] | undefined>;

// A guide describes the referring page. Only an explicit intent selects this form.
export function inheritanceEntry(
  { intent, guide, via, request, listing }: EntryParams, office: InheritanceOffice = "legal",
) {
  if (Array.isArray(intent)) return intent.some(value => value.startsWith("souzoku")) ? "conflict" : "general";
  if (intent === undefined) return "general";
  if (intent !== inheritanceDestinations[office].category) {
    return intent.startsWith("souzoku") ? "conflict" : "general";
  }
  if (listing !== undefined || (request !== undefined && (office !== "legal" || request !== "estimate"))) {
    return "conflict";
  }
  for (const value of [guide, via]) {
    if (value !== undefined && (Array.isArray(value) || !/^(legal|labor|realestate|profile)\.inheritance$/.test(value))) return "conflict";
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
    complete: "ご相談を受け付けました", next: "内容を確認し、メールでご連絡します。書類の送付が必要になった場合は、方法を別途ご案内します。",
    ignore: "このメールは受付の自動返信です。お心当たりがない場合は破棄してください。",
  },
  "zh-tw": {
    title: "繼承、家族信託與遺囑諮詢及報價", intro: "請簡述您的需求，例如辦理跨國繼承、將房子交給子女管理或準備遺囑。也可以只委託調閱日本戶籍謄本。我們會說明在日本能準備的文件與費用。",
    caution: "簡單說明情況即可。請先不要傳送銀行帳號、證件照片或家人的個人資料。",
    jump: "填寫諮詢表單", line: "集團共用 LINE", alternative: "也可以用電子郵件諮詢。", other: "其他諮詢",
    conflict: "請選擇您想諮詢的窗口", reply: "希望回覆的語言", request: "您的需求（選填）",
    choices: { "": "不指定", steps: "了解流程", estimate: "詢問費用", meeting: "希望安排面談" },
    review: "確認填寫內容", edit: "返回修改", submit: "送出諮詢", confirm: "確認諮詢內容",
    complete: "已收到您的諮詢", next: "我們會確認內容，並以電子郵件回覆。如需提供文件，我們會另行說明寄送方式。",
    ignore: "這是系統自動寄出的確認信。如非您本人填寫，請忽略這封信。",
  },
  en: {
    title: "Inheritance, family trusts and wills — inquiries and fees", intro: "Tell us about an heir abroad, a home you want your children to manage or a will you want to prepare. You can also request just the Japanese family records. We’ll explain what we can prepare in Japan and what it costs.",
    caution: "A brief outline is enough. Please leave out account numbers, ID images and relatives’ personal details.",
    jump: "Use the inquiry form", line: "Group LINE account", alternative: "You can also email us.", other: "Other inquiries",
    conflict: "Choose the service you want to contact", reply: "Preferred reply language", request: "Your request (optional)",
    choices: { "": "No preference", steps: "Next steps", estimate: "Fee estimate", meeting: "Request a meeting" },
    review: "Review inquiry", edit: "Edit details", submit: "Send inquiry", confirm: "Review your inquiry",
    complete: "We’ve received your inquiry.", next: "We’ll review it and reply by email. If we need documents, we’ll explain how to send them separately.",
    ignore: "This is an automatic receipt. If you didn’t make this inquiry, please disregard this email.",
  },
  zh: {
    title: "继承、家族信托与遗嘱咨询及报价", intro: "请简述您的需求，例如办理跨国继承、把房子交给子女管理或准备遗嘱。也可以只委托调取日本户籍材料。我们会说明在日本能准备的材料和费用。",
    caution: "简单介绍情况即可。请先不要发送银行账号、证件照片或家人的个人信息。",
    jump: "填写咨询表单", line: "集团共用 LINE", alternative: "也可以通过电子邮件咨询。", other: "其他咨询",
    conflict: "请选择您要咨询的窗口", reply: "希望回复的语言", request: "您的需求（选填）",
    choices: { "": "不指定", steps: "了解流程", estimate: "咨询费用", meeting: "希望安排面谈" },
    review: "确认填写内容", edit: "返回修改", submit: "提交咨询", confirm: "确认咨询内容",
    complete: "已收到您的咨询", next: "我们会核对内容并通过电子邮件回复。如需提供材料，我们会另行说明寄送方式。",
    ignore: "这是系统自动发送的确认邮件。如非您本人填写，请忽略这封邮件。",
  },
} as const;

export const HOUSE_CONTACT = "/contact?intent=souzoku";
export type InheritanceOffice = "legal" | "realestate";

export const inheritanceDestinations = {
  legal: { operator: "四葉行政書士事務所", category: "souzoku-legal", href: INHERITANCE_CONTACT },
  realestate: { operator: "四葉不動産株式会社", category: "souzoku", href: HOUSE_CONTACT },
} as const;

const destinationText = {
  "zh-tw": {
    legal: "日本繼承文件與費用", realestate: "繼承房屋的管理、出租或出售",
    houseIntro: "只想請人管理房屋，也可以在這裡詢問。不必先決定是否出租或出售。",
    recipient: "負責單位", sharedReception: "繼承文件與房屋諮詢由同一個共用信箱收件。",
    directReception: "諮詢將寄到所選單位的信箱。", separate: "兩項服務的負責單位不同。如需兩項服務，請分別提出諮詢。",
    sharedConsent: "我同意透過共用信箱提交資料，僅供上述單位處理本次諮詢。",
    directConsent: "我同意上述單位僅為處理本次諮詢使用我填寫的資料。",
    required: "請確認收件方式與負責單位，並勾選同意。", pending: "收到諮詢不代表已預約面談或成立委託關係。",
    houseNext: "四葉不動産株式会社會確認您的房屋需求，並以電子郵件回覆。",
    profile: "查看浦松丈二的專業資格與經歷（日文）", shared: "共用聯絡窗口",
    documentButton: "繼承文件", houseButton: "房屋諮詢",
  },
  ja: {
    legal: "日本の相続書類と費用", realestate: "相続した家の管理・賃貸・売却",
    houseIntro: "ご自宅の管理だけでもご相談いただけます。貸すか売るかは未定で構いません。",
    recipient: "担当事業者", sharedReception: "書類と物件のご相談は、同じ共有メールで受け付けます。",
    directReception: "選択した事業者のメールで受け付けます。", separate: "相談内容ごとに担当事業者が異なります。両方をご希望の場合は、別々にお申し込みください。",
    sharedConsent: "共有メールでの受付と、上記の事業者が今回の相談への対応に限り入力情報を使うことに同意します。",
    directConsent: "上記の事業者が今回の相談への対応に限り入力情報を使うことに同意します。",
    required: "受付方法と担当事業者を確認し、同意にチェックしてください。", pending: "面談予約や業務の受任はまだ確定していません。",
    houseNext: "四葉不動産株式会社がご希望を確認し、メールでご連絡します。",
    profile: "浦松丈二の資格と経歴を見る", shared: "グループ共通窓口",
    documentButton: "相続書類", houseButton: "物件相談",
  },
  en: {
    legal: "Inheritance documents and fees in Japan", realestate: "Managing, renting out or selling an inherited home",
    houseIntro: "You can ask about management alone. You do not have to decide whether to rent out or sell the home.",
    recipient: "Office handling your inquiry", sharedReception: "We use a shared inbox for document and property inquiries.",
    directReception: "Your inquiry goes to the selected office’s inbox.", separate: "Different offices handle these services. To request both, submit a separate inquiry for each.",
    sharedConsent: "I agree to submit my details through the shared inbox and to have the office named above use them only to respond to this inquiry.",
    directConsent: "I agree that the office named above may use my details only to respond to this inquiry.",
    required: "Check how your inquiry will be received and which office will handle it, then tick the consent box.", pending: "No appointment has been booked or engagement agreed.",
    houseNext: "四葉不動産株式会社 will review your request and reply by email.",
    profile: "View Joji Uramatsu’s qualifications and experience (Japanese)", shared: "Shared contact",
    documentButton: "Documents", houseButton: "Property",
  },
  zh: {
    legal: "日本继承文件与费用", realestate: "继承房屋的管理、出租或出售",
    houseIntro: "也可以只咨询房屋管理。您无需事先决定是否出租或出售。",
    recipient: "负责单位", sharedReception: "继承文件和房屋咨询由同一个共用邮箱接收。",
    directReception: "咨询将发送到所选单位的邮箱。", separate: "两项服务的负责单位不同。如需两项服务，请分别提交咨询。",
    sharedConsent: "我同意通过共用邮箱提交资料，仅供上述单位处理本次咨询。",
    directConsent: "我同意上述单位仅为处理本次咨询使用我填写的资料。",
    required: "请确认接收方式和负责单位，并勾选同意。", pending: "收到咨询并不表示已预约面谈或接受委托。",
    houseNext: "四葉不動産株式会社将确认您的房屋管理等需求，并通过电子邮件回复。",
    profile: "查看浦松丈二的专业资格与经历（日语）", shared: "共用联系方式",
    documentButton: "继承文件", houseButton: "房屋咨询",
  },
} as const;

export function destinationCopy(locale: LangCode, business: InheritanceOffice, sharedInbox = true) {
  const c = destinationText[locale];
  const general = intake[locale];
  return {
    ...general, ...c, ...inheritanceDestinations[business],
    reception: sharedInbox ? c.sharedReception : c.directReception,
    consent: sharedInbox ? c.sharedConsent : c.directConsent,
    title: c[business],
    intro: business === "legal" ? general.intro : c.houseIntro,
    next: (business === "legal" ? general.next : c.houseNext) + " " + c.pending,
  };
}

export function inheritanceOfficeForPage(path: string) {
  if (path === "/legal/services/inheritance") return "legal";
  if (path === "/souzoku/taiwan" || path === "/souzoku") return "realestate";
  return null;
}
