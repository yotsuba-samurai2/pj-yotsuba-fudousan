import { investorEmail, type InvestorLocale } from "@/lib/investor-locales";
import s from "./property-search-request.module.css";

const copy = {
  ja: {
    label: "物件リクエスト", title: "どんな物件をお探しですか？",
    intro: "ご希望のエリア・予算・物件の種類をお聞かせください。",
    plan: "このサイトは非常に限られた四葉のお客様のためのものです。ご希望を伺い、1週間程度を目安に物件を探します。候補は四葉倶楽部に追加し、メールでご案内します。",
    action: "希望条件をメールで伝える", fallback: "メールアプリが開かない方", preview: "リクエストメールの見本を見る",
    to: "宛先", subjectLabel: "件名", bodyLabel: "本文",
    subject: "四葉倶楽部：希望条件での物件探し",
    body: ["四葉不動産　浦松様", "", "以下の条件で物件を探しています。", "", "物件の種類：", "予算：", "希望エリア：", "希望時期：", "譲れない条件："],
  },
  en: {
    label: "Property search request", title: "What kind of property are you looking for?",
    intro: "Tell us your preferred area, budget and property type.",
    plan: "This site is reserved for a small group of Yotsuba clients. Tell us what you are looking for and we’ll aim to find suitable properties in about a week. We’ll add suitable listings to Yotsuba Club and let you know by email.",
    action: "Email my search criteria", fallback: "Email app not opening?", preview: "Preview the request email",
    to: "To", subjectLabel: "Subject", bodyLabel: "Message",
    subject: "Yotsuba Club: property search request",
    body: ["Dear Mr. Uramatsu,", "", "I’m looking for a property with the following criteria:", "", "Property type:", "Budget:", "Preferred area:", "Time frame:", "Must-haves:"],
  },
  zh: {
    label: "找房需求", title: "您想找什么样的房源？",
    intro: "请告诉我们您希望在哪个区域找房、预算多少，以及想找哪类房产。",
    plan: "本网站仅面向少数受邀的四叶客户。我们了解您的需求后，将以一周左右为目标寻找适合的房源，并把候选房源添加到四叶俱乐部，再通过电子邮件通知您。",
    action: "通过邮件告知找房需求", fallback: "无法打开邮件应用？", preview: "查看找房需求邮件示例",
    to: "收件人", subjectLabel: "主题", bodyLabel: "正文",
    subject: "四叶俱乐部：找房需求",
    body: ["浦松先生，您好！", "", "我想按以下条件寻找房源：", "", "房产类型：", "预算：", "意向区域：", "期望时间：", "必备条件："],
  },
  "zh-tw": {
    label: "委託找房", title: "您想找什麼樣的物件？",
    intro: "請告訴我們您偏好的區域、預算與物件類型。",
    plan: "本網站僅供少數受邀的四葉客戶使用。了解您的需求後，我們將以一週左右為目標尋找合適的物件，把候選物件加入四葉俱樂部，再以電子郵件通知您。",
    action: "以電子郵件告知找房需求", fallback: "無法開啟郵件程式？", preview: "查看找房需求郵件範例",
    to: "收件者", subjectLabel: "主旨", bodyLabel: "內文",
    subject: "四葉俱樂部：找房需求",
    body: ["浦松先生您好：", "", "我想依下列條件尋找物件：", "", "物件類型：", "預算：", "希望區域：", "希望時程：", "必要條件："],
  },
} as const satisfies Record<InvestorLocale, {
  label: string; title: string; intro: string; plan: string; action: string; fallback: string; preview: string;
  to: string; subjectLabel: string; bodyLabel: string; subject: string; body: readonly string[];
}>;

// Only fixed, localized text goes into the draft. Never pass listing, invitation or member data here.
export default function PropertySearchRequest({ locale }: { locale: InvestorLocale }) {
  const t = copy[locale];
  const subject = t.subject + " [YOTSUBA-REQUEST]";
  const body = t.body.join("\r\n");
  const mailHref = "mailto:" + investorEmail + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  const demo = process.env.NODE_ENV === "development" && process.env.INVESTOR_LOCAL_DEMO === "1";
  return <section aria-labelledby="property-search-title" className={s.band}>
    <div className={s.layout}>
      <div className={s.copy}>
        <p className={s.label}>{t.label}</p>
        <h2 id="property-search-title">{t.title}</h2>
        <p>{t.plan}</p>
        <p>{t.intro}</p>
      </div>
      <div className={s.actions}>
        {!demo && <a className={s.button} href={mailHref}>
          <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
            <rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3.5 6 8.5 6.5L20.5 6"/>
          </svg>
          {t.action}
        </a>}
        <details className={s.manual}>
          <summary className={demo ? s.button : undefined}>{demo ? t.preview : t.fallback}</summary>
          <dl>
            <dt>{t.to}</dt><dd dir="ltr">{investorEmail}</dd>
            <dt>{t.subjectLabel}</dt><dd>{subject}</dd>
            <dt>{t.bodyLabel}</dt><dd>{body}</dd>
          </dl>
        </details>
      </div>
    </div>
  </section>;
}
