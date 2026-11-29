export const investorLocales = ["ja", "en", "zh", "zh-tw"] as const;
export type InvestorLocale = typeof investorLocales[number];
export function investorLocale(value: unknown): InvestorLocale {
  return investorLocales.find(locale => locale === value) ?? "ja";
}
export const investorLanguage = { ja:"ja", en:"en", zh:"zh-Hans", "zh-tw":"zh-Hant" } as const;
export const languageName = { ja:"日本語", en:"English", zh:"简体中文", "zh-tw":"繁體中文" } as const;
export const investorHome = { ja:"/", en:"/en", zh:"/zh", "zh-tw":"/zh-tw" } as const;
export const investorContact = { ja:"/contact", en:"/en/contact", zh:"/zh/contact", "zh-tw":"/zh-tw/contact" } as const;

export const investorEmail = "uramatsujoji@luck428.com";

export const investorAbout: Record<InvestorLocale,string> = {
  ja:"https://luck428.com/about", en:"https://luck428.com/en/about",
  zh:"https://luck428.com/zh/about", "zh-tw":"https://luck428.com/zh-tw/about",
};
