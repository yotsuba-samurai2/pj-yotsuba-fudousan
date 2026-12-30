import "server-only";
import type { LangCode } from "@/config/languages";
import { addLocalePrefix } from "@/lib/locale";
import { getLocalizedProperty, getPublicPropertyNews } from "@/lib/properties";
import { formatPropertyPriceL, propertyUi } from "@/lib/property-i18n";
import type { NewsKind } from "@/lib/property-news";
export type PropertyNewsItem = { href: string; title: string; area: string; type: string; price: string; kind: NewsKind };
export async function propertyNewsItems(locale: LangCode): Promise<PropertyNewsItem[]> {
  const news = await getPublicPropertyNews(locale);
  return news.map(({ property, kind }) => {
    const p = getLocalizedProperty(property, locale);
    return { href: addLocalePrefix(`/bukken/${encodeURIComponent(p.slug)}`, locale), title: p.title, area: p.locationText, type: propertyUi(locale).dealType[p.dealType], price: formatPropertyPriceL(p, locale), kind };
  });
}
