import { inheritanceEntry } from "@/lib/legal/inheritance-intake";
import { qaEntry } from "@/lib/shared/qa-origin";
import type { LangCode } from "@/config/languages";

export const DEFAULT_LOCALE: LangCode = "ja";
export const SUPPORTED_LOCALES: LangCode[] = ["ja", "en", "zh-tw", "zh"];
export const NON_DEFAULT_LOCALES: LangCode[] = ["en", "zh-tw", "zh"];

/** Cookie名 */
export const LOCALE_COOKIE = "yotsuba-locale";

/**
 * パスの先頭からロケールプレフィックスを検出。
 * 【2026-09-02修正】PR#297のロケールURLセグメント化以降、サーバ描画時の usePathname は
 * ja でも内部セグメント込みの「/ja/...」を返す。ja を剥がさないと
 * addLocalePrefix との合成で「/en/ja/...」という二重ロケールURL（404）を生む
 * （言語スイッチャーが全ページで404リンクを出力していた本番実測 2026-09-02）。
 * そのため既定ロケール ja もここで剥がす。公開URLに「/ja」は存在しない（存在時は301）ため副作用はない。
 */
export function detectLocaleFromPath(pathname: string): { locale: LangCode; strippedPath: string } {
  for (const loc of SUPPORTED_LOCALES) {
    if (pathname === `/${loc}` || pathname.startsWith(`/${loc}/`)) {
      const stripped = pathname.slice(loc.length + 1) || "/";
      return { locale: loc, strippedPath: stripped };
    }
  }
  return { locale: DEFAULT_LOCALE, strippedPath: pathname };
}

/** パスにロケールプレフィックスを付与（ja はプレフィックスなし） */
export function addLocalePrefix(path: string, locale: LangCode): string {
  if (locale === DEFAULT_LOCALE) return path;
  return `/${locale}${path === "/" ? "" : path}`;
}

/** パスからロケールプレフィックスを除去 */
export function stripLocalePrefix(pathname: string): string {
  return detectLocaleFromPath(pathname).strippedPath;
}

/** 文字列が有効なロケールコードかチェック */
export function isValidLocale(code: string): code is LangCode {
  return (SUPPORTED_LOCALES as string[]).includes(code);
}

/** コラムの総ページ数は言語ごとに異なるため、言語切替時は一覧先頭へ戻す。 */
export function localeSwitchBasePath(pathname: string): string {
  return stripLocalePrefix(pathname).replace(/^(\/(?:legal\/|labor\/)?column)\/page\/[1-9]\d*$/, "$1");
}

/** Carry only known article form choices, never user-entered parameters or arbitrary fragments. */
export function consultationLocaleSuffix(base: string, search: string, hash: string): string {
  if (base === "/legal" && ["#services", "#international", "#family-trust", "#will"].includes(hash)) return hash;
  if (base === "/legal/ryokin" && /^#fee-group-[0-6]$/.test(hash)) return hash;
  if (base === "/legal/ryokin" && ["#documents", "#bank", "#international", "#planning", "#family-trust"].includes(hash)) return hash;
  if (base === "/legal/services" && hash === "#other-services") return hash;
  if (base === "/legal/about" && hash === "#roles") return hash;
  if (base === "/legal/services/inheritance" && [
    "#home", "#fee-examples", "#planning", "#inheritance-examples", "#taiwan-heirs", "#taiwan-accounts", "#us-heirs",
    "#us-accounts", "#tax-administrator", "#scope", "#overseas", "#faq", "#remittance",
  ].includes(hash)) return hash;
  const query = new URLSearchParams(search);
  if (base === "/contact" || base === "/legal/contact") {
    const fields = Object.fromEntries(["intent", "guide", "via", "request", "listing"].map(key => {
      const values = query.getAll(key);
      return [key, values.length > 1 ? values : values[0]];
    }));
    const office = base === "/contact" ? "realestate" : "legal";
    const entry = inheritanceEntry(fields, office);
    if (entry === "conflict") return "";
    if (office === "legal" && typeof fields.intent === "string" &&
        ["visa", "kyoninka", "shogai-fukushi"].includes(fields.intent)) {
      return "?intent=" + fields.intent + (hash === "#contact-form" ? hash : "");
    }
    if (entry !== "general") {
      const origin = qaEntry(query, office);
      return (office === "realestate" ? "?intent=souzoku" : "?intent=souzoku-legal")
        + (origin ? "&qa=" + origin.code : "")
        + (entry === "estimate" ? "&request=estimate" : "") + (hash === "#contact-form" ? hash : "");
    }
  }
  if (hash !== "#contact-form") return "";
  const allowed = base === "/legal/contact" ? ["shogai-fukushi"]
    : base === "/contact" ? ["gh-owner", "bukken-gh", "gakku", "sale", "management"] : [];
  const intents = query.getAll("intent");
  return intents.length === 1 && allowed.includes(intents[0]) ? "?intent=" + intents[0] + hash : "";
}
