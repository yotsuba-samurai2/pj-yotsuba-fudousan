import Image from "next/image";
import type { LangCode } from "@/config/languages";

type Purpose = "seal" | "will" | "members" | "guide" | "memo";
type Destination = {
  href: string;
  logo: string;
  width: number;
  height: number;
  name: string;
  operator: string;
};
export type Publications = Partial<Record<Purpose, Partial<Record<LangCode, Destination>>>>;

// Only reviewed, live destinations belong here. Remove the entry if publication or approval stops.
// No automatic redirect to a site's home, a general search, or an inquiry form.
// Official artwork: samurai-app/public/svg/logo03_beige.svg (182 × 47 in the site header).
const samurai = {
  logo: "/yotsuba/samurai.svg", width: 182, height: 47,
  name: "士業.com", operator: "四葉不動産株式会社",
};
// These are the published consultation guide and memo tool, separate from
// the seal certificate article and the dedicated will form.
const guide = { height: 108, operator: "四葉行政書士事務所" };
const memo = { height: 108, operator: "浦松丈二" };
const live: Publications = {
  guide: {
    ja: { ...guide, href: "https://japaninheritance.com/", name: "国際相続ドットコム", logo: "/yotsuba/ji-ja.svg", width: 583 },
    "zh-tw": { ...guide, href: "https://japaninheritance.com/zh-tw/", name: "國際繼承指南", logo: "/yotsuba/ji-zh-tw.svg", width: 445 },
    zh: { ...guide, href: "https://japaninheritance.com/zh/", name: "国际继承指南", logo: "/yotsuba/ji-zh.svg", width: 445 },
    en: { ...guide, href: "https://japaninheritance.com/en/", name: "Japan Inheritance", logo: "/yotsuba/ji-en.svg", width: 529 },
  },
  memo: {
    ja: { ...memo, href: "https://japaninheritance.com/taiwan/ja/", name: "台湾日本相続センター", logo: "/yotsuba/tw-ja.svg", width: 616 },
    "zh-tw": { ...memo, href: "https://japaninheritance.com/taiwan/", name: "台日繼承諮詢", logo: "/yotsuba/tw-zh-tw.svg", width: 428 },
  },
  members: {
    ja: { ...samurai, href: "https://www.samurai.co.jp/samurai/specialty/souzoku-yuigon" },
    "zh-tw": { ...samurai, href: "https://www.samurai.co.jp/zh-tw" },
    zh: { ...samurai, href: "https://www.samurai.co.jp/zh" },
    en: { ...samurai, href: "https://www.samurai.co.jp/en" },
  },
};
const hrefLang = { ja: "ja", "zh-tw": "zh-TW", zh: "zh-CN", en: "en" };

const labels: Record<LangCode, { title: string; operator: string } & Partial<Record<Purpose, string>>> = {
  ja: {
    title: "目的別の関連情報", operator: "運営",
    guide: "海外から日本の相続を相談できる窓口を探す",
    memo: "日本語と台湾華語の相談メモを作る",
    seal: "印鑑証明を取り直す前に読む",
    will: "生前に遺言の準備事項を整理する",
    members: "相続に対応する専門家を探す",
  },
  "zh-tw": {
    title: "相關資訊", operator: "營運單位",
    guide: "查看日本遺產繼承諮詢窗口",
    memo: "製作日文和繁體中文的諮詢備忘錄",
    seal: "重新申請印鑑證明前的確認事項",
    will: "整理立遺囑前的準備事項",
    members: "查找提供繼承服務的專業人士",
  },
  zh: {
    title: "相关信息", operator: "运营单位",
    guide: "日本遗产继承咨询窗口",
    members: "查找提供继承服务的专业人士",
  },
  en: {
    title: "Related information", operator: "Operated by",
    guide: "Help with an inheritance in Japan",
    members: "Find an inheritance professional",
  },
};

export function InheritanceLinks({ locale, purposes, publications = live }: {
  locale: LangCode;
  purposes: readonly Purpose[];
  publications?: Publications;
}) {
  const copy = labels[locale];
  const links = [...new Set(purposes)].map(purpose => {
    const page = publications[purpose]?.[locale];
    const label = copy[purpose];
    if (!label || !page?.href.startsWith("https://") || !page.logo) return null;
    return (
      <a key={purpose} href={page.href} hrefLang={hrefLang[locale]} rel="noreferrer"
        className="flex min-w-0 flex-1 flex-col items-start gap-2 border-t border-border py-4 text-sm text-primary-dark hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2">
        <Image src={page.logo} alt="" width={page.width} height={page.height} unoptimized
          className="h-10 w-auto max-w-full object-contain object-left" />
        <span className="font-semibold underline underline-offset-4">{label}</span>
        <small className="text-xs text-text-muted">{page.name} · {copy.operator} {page.operator}</small>
      </a>
    );
  }).filter(Boolean).slice(0, 3);
  if (!links.length) return null;
  return (
    <nav aria-label={copy.title} className="mt-4 flex flex-col gap-x-5 md:flex-row">
      {links}
    </nav>
  );
}

export function ProfessionalInquiry({ locale }: { locale: LangCode }) {
  if (locale !== "ja" && locale !== "zh-tw") return null;
  const tw = locale === "zh-tw";
  return (
    <details className="mt-6 border-t border-border text-sm leading-7">
      <summary className="cursor-pointer py-3 font-semibold text-primary-dark">
        {tw ? "專業人士及事務所洽詢" : "専門家・事務所からのお問い合わせ"}
      </summary>
      <p>{tw
        ? "請填寫洽詢人的姓名及事務所的聯絡方式，無須提供委託人姓名。我們只回覆提出問題的專業人士或事務所。"
        : "照会される方のお名前と事務所の連絡先をご記入ください。依頼者名は不要です。照会元にのみ返信します。"}</p>
      <p className="mt-2">{tw
        ? "已回覆「連携ボート」的專業人士，或同意刊登連結的事務所，洽詢受理免費。若調查或製作文件需收費，會在開始前說明承辦人、工作範圍及費用。刊登連結或介紹案件均無報酬。"
        : "連携ボートにご返信いただいた方、またはリンク掲載を許可いただいた事務所からのお問い合わせは受付無料です。調査・書類作成などが有料の場合は、着手前に担当者・業務範囲・費用をご案内します。掲載や紹介への報酬はありません。"}</p>
    </details>
  );
}
