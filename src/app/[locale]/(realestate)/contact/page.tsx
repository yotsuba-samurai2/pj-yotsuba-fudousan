import { usesSharedInheritanceInbox } from "@/lib/inquiries/contact";
import { InheritanceContact } from "@/components/shared/InheritanceContact";
import { InheritanceChoice } from "@/components/shared/InheritanceChoice";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { destinationCopy, inheritanceEntry } from "@/lib/legal/inheritance-intake";
import type { Metadata } from "next";
import { resolveListingInquiry } from "@/lib/listing-inquiry";
import { buildPageMetadata } from "@/lib/seo";
import { getRequestLocale } from "@/lib/getRequestLocale";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { ContactPageClient } from "./ContactPageClient";
import { CONTACT_LABELS, CONTACT_METADATA } from "@/lib/shared/contact-page-copy";

// Explicit auto clears the parent layout's static-only guard in next dev.
// Render per request and keep listing-specific data out of the cache.
export const dynamic = "auto";
export const revalidate = 0;
export const fetchCache = "force-no-store";

// パンくず（表示＋JSON-LD）のロケール別ラベル（翻訳チェック§H・2026-07-20）。
// お問い合わせ＝サイト内定訳（聯絡我們／联系我们）に統一。
export async function generateMetadata(props: ContactProps): Promise<Metadata> {
  const locale = await getRequestLocale();
  const entry = inheritanceEntry(await props?.searchParams ?? {}, "realestate");
  const c = destinationCopy(locale, "realestate");
  return buildPageMetadata({
    businessKey: "realestate",
    // B2：社名はレイアウトのtitleテンプレート（%s | 四葉不動産）が付与＝ここでは書かない（重複防止）
    ...(entry === "inquiry" ? { title: c.title, description: c.intro } : CONTACT_METADATA.realestate[locale]),
    path: "/contact",
    locale,
  });
}

type ContactProps = { searchParams?: Promise<Record<string, string | string[] | undefined>> };
export default async function ContactPage({ searchParams }: ContactProps) {
  const locale = await getRequestLocale();
  const bc = CONTACT_LABELS[locale];
  const query = await searchParams ?? {};
  const entry = inheritanceEntry(query, "realestate");
  if (entry === "conflict") return <InheritanceChoice locale={locale} business="realestate" />;
  if (entry === "inquiry") {
    return <>
      <Breadcrumb items={[{ name: bc.home, href: "/" }, { name: bc.title }]} />
      <InheritanceContact sharedInbox={usesSharedInheritanceInbox()} business="realestate" key={locale} locale={locale} estimate={false} />
    </>;
  }
  const inquiry = await resolveListingInquiry(query, locale, async slug => {
    const { getPublicPropertyBySlug } = await import("@/lib/properties");
    return getPublicPropertyBySlug(slug);
  });
  return (
    <div>
      <BreadcrumbJsonLd businessKey="realestate" locale={locale} items={[
        { name: bc.home, href: "/" },
        { name: bc.title, href: "/contact" },
      ]} />
      <ContactPageClient sharedInbox={usesSharedInheritanceInbox()} inquiry={inquiry} />
    </div>
  );
}
