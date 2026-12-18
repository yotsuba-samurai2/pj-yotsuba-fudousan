import { GROUP_SITE_ORIGIN } from "@/config/group";
import type { LangCode } from "@/config/languages";
import { CONTACT_HREF, type BusinessKey } from "@/lib/shared/office-public";
import { addLocalePrefix, stripLocalePrefix } from "@/lib/locale";

// Only these fixed identifiers may travel between the guide, a form and analytics.
// The office names and engagement notices stay on the server.
const origins = ["realestate", "legal", "labor", "profile"] as const;
export type GuideOrigin = typeof origins[number];
export const guideRoutes = [
  { topic: "inheritance", business: "realestate", intent: "souzoku", service: "/souzoku" },
  { topic: "inheritance", business: "legal", intent: "souzoku-legal", service: "/legal/services/inheritance" },
  { topic: "opening", business: "realestate", intent: "bukken", service: "/toushi" },
  { topic: "opening", business: "legal", intent: "kyoninka", service: "/legal/services/company" },
  { topic: "opening", business: "labor", intent: "labor", service: "/labor/services/saiyo" },
  { topic: "welfare", business: "realestate", intent: "bukken-general", service: "/toushi/group-home" },
  { topic: "welfare", business: "legal", intent: "shogai-fukushi", service: "/legal/services/shogai-fukushi" },
  { topic: "welfare", business: "labor", intent: "labor", service: "/labor/services/jinin-kijun-roumu" },
  { topic: "hiring", business: "realestate", intent: "bukken-general", service: "/shataku" },
  { topic: "hiring", business: "legal", intent: "visa", service: "/legal/services/visa" },
  { topic: "hiring", business: "labor", intent: "labor", service: "/labor/services/gaikokujin-koyo" },
] as const satisfies readonly { topic: string; business: BusinessKey; intent: string; service: string }[];

export type GuideTopic = typeof guideRoutes[number]["topic"];
export type GuideAttribution = { guide_source: GuideOrigin; guide_topic: GuideTopic };

export function guideAttribution(params: URLSearchParams, business: string): GuideAttribution | null {
  if (params.getAll("guide").length !== 1 || params.getAll("intent").length !== 1) return null;
  const key = params.get("guide");
  for (const row of guideRoutes) {
    if (business !== row.business || params.get("intent") !== row.intent) continue;
    const source = origins.find(origin => key === origin + "." + row.topic);
    if (source) return { guide_source: source, guide_topic: row.topic };
  }
  return null;
}

// Production aliases can rewrite /contact to another office. Keep preview and local links local.
export function guideHref(localizedPath: string) {
  return (process.env.NEXT_PUBLIC_GUIDE_CANONICAL === "1" ? GROUP_SITE_ORIGIN : "") + localizedPath;
}

// Jump to the guide beside the representative on this office's own home page.
// Keep the originating office even when a visitor entered on a service or article.
export function guideMenuHref(business: string, locale: LangCode) {
  const home = business === "legal" ? "/legal" : business === "labor" ? "/labor" : "/";
  return guideHref(addLocalePrefix(home, locale) + "#consultation-guide");
}

export type GuideVisit = GuideAttribution & { guide_step: "direct" | "service" };

// The only saved data is a fixed route code and an expiry. No URL, form content
// or user identifiers. A different page breaks the chain, even within one office.
const trailKey = "luck428:guide-service";
const ttl = 15 * 60 * 1000;
// Record the visit on the destination origin. This also covers visitors arriving
// from an alias domain. A code is valid for exactly one service within its office.
export function enterGuidePage(pathname: string, business: BusinessKey, params: URLSearchParams) {
  const path = stripLocalePrefix(pathname);
  if (path === CONTACT_HREF[business]) return;
  clearGuideService();
  const row = guideRoutes.find(r => r.service === path && r.business === business);
  if (!row || params.getAll("via").length !== 1) return;
  const source = origins.find(s => params.get("via") === s + "." + row.topic);
  if (!source) return;
  try {
    const code = [source, row.topic, business].join(".");
    window.sessionStorage.setItem(trailKey, JSON.stringify({ code, expires: Date.now() + ttl }));
  } catch { /* Private mode must not prevent navigation. */ }
}

export function takeGuideService(pathname: string, business: string, params: URLSearchParams) {
  try {
    const raw = window.sessionStorage.getItem(trailKey);
    if (!raw) return null;
    window.sessionStorage.removeItem(trailKey); // One form per detail visit.
    const { code, expires } = JSON.parse(raw) ?? {};
    const path = stripLocalePrefix(pathname);
    const now = Date.now();
    if (typeof expires === "number" && expires > now && expires <= now + ttl) {
      for (const row of guideRoutes) {
        if (row.business !== business || path !== CONTACT_HREF[row.business]) continue;
        const source = origins.find(s => code === [s, row.topic, business].join("."));
        if (!source) continue;
        const intents = params.getAll("intent");
        if (intents.length > 1) break;
        let intent = intents[0] || row.intent;
        // The housing page uses the generic commercial CTA. Keep its form residential.
        if (row.service === "/shataku" && intent === "bukken") intent = row.intent;
        const groupHome = row.service === "/toushi/group-home" && intent === "bukken-gh";
        if (intent !== row.intent && !groupHome) break;
        const visit = { guide_source: source, guide_topic: row.topic, guide_step: "service" } as const;
        return { visit, intent };
      }
    }
  } catch { /* Ignore malformed or inaccessible storage. */ }
  return null;
}

export function clearGuideService() {
  try { window.sessionStorage.removeItem(trailKey); } catch { /* Optional analytics. */ }
}

export const GUIDE_LABEL: Record<LangCode, string> = {
  ja: "相談内容から窓口を選ぶ",
  "zh-tw": "依需求選擇諮詢窗口",
  zh: "按需求选择咨询窗口",
  en: "Find the right office",
};

export const GUIDE_TOPICS: Record<LangCode, Record<GuideTopic, string>> = {
  ja: {
    inheritance: "実家を相続した", opening: "会社を設立する・店を開く",
    welfare: "障害福祉の事業所を開く", hiring: "外国人を採用する・社宅を探す",
  },
  "zh-tw": {
    inheritance: "繼承了家中的房產", opening: "成立公司或開店",
    welfare: "開設身心障礙福利服務機構", hiring: "聘僱外籍員工或尋找員工宿舍",
  },
  zh: {
    inheritance: "继承了家里的房产", opening: "成立公司或开店",
    welfare: "开办残障人士福利服务机构", hiring: "聘用外籍员工或寻找员工宿舍",
  },
  en: {
    inheritance: "I inherited a family home", opening: "I’m starting a company or opening a shop",
    welfare: "I’m opening a disability support service", hiring: "I’m hiring from abroad or arranging staff housing",
  },
};
