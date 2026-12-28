import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ShieldCheck } from "lucide-react";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { Faq } from "@/components/shared/Faq";
import { JsonLd } from "@/components/seo/JsonLd";
import { getColumnLanguageIndex } from "@/lib/column-language-index";
import { isLocaleAllowed } from "@/lib/column-shared";
import { getRequestLocale } from "@/lib/getRequestLocale";
import { addLocalePrefix } from "@/lib/locale";
import { OWNER_COMPARISON_PATH, RENT_REVIEW_SLUG, ownerSituations } from "@/lib/owner-rent-review";
import { buildPageMetadata, canonicalUrl, SITE_URL } from "@/lib/seo";
import { copy } from "./copy";
import { OwnerActions } from "./OwnerActions";

const image = "/hero/realestate-owner-change-16x9.webp";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const c = copy[locale];
  return buildPageMetadata({
    businessKey: "realestate", path: OWNER_COMPARISON_PATH, locale,
    title: c.title, description: c.summary, image,
  });
}

export default async function OwnerComparison() {
  const locale = await getRequestLocale();
  const c = copy[locale];
  const locales = (await getColumnLanguageIndex("realestate"))[RENT_REVIEW_SLUG];
  const showArticle = locales && isLocaleAllowed({ locales }, locale);

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: c.title,
        description: c.summary,
        provider: { "@id": SITE_URL + "/#organization" },
        url: canonicalUrl("realestate", OWNER_COMPARISON_PATH, locale),
      }} />
      <Breadcrumb items={[{ name: c.home, href: "/" }, { name: c.title }]} />
      {/* モバイルは既存の案内用固定バーにまとめ、PCは右側の相談窓口の幅を空ける。 */}
      <article data-guide-in-view="" className="pb-16 text-ink">
        <header className="bg-surface-dim">
          <div className="mx-auto grid max-w-6xl items-center px-5 py-6 md:grid-cols-2 md:gap-x-5 md:gap-y-9 md:py-10 lg:py-14">
            <div>
              <h1 className="text-balance font-serif text-[clamp(1.25rem,6.5vw,2rem)] font-semibold leading-[1.45] md:text-[clamp(1.5rem,3.2vw,2.5rem)]">
                {locale === "ja" ? c.title.split(/(?<=、|見直して)/).map(part => (
                  <span key={part} className="inline-block">{part}</span>
                )) : c.title}
              </h1>
              <p className="mt-3 max-w-xl text-pretty text-[0.95rem] leading-7 md:text-base md:leading-8">{c.summary}</p>
            </div>
            <Image src={image} alt={c.imageAlt} width={1600} height={900} preload
              sizes="(min-width: 1152px) 546px, (min-width: 768px) 48vw, 95vw"
              className="order-last mx-auto mt-4 max-h-52 w-full object-contain [mask-image:radial-gradient(ellipse,black_52%,transparent_78%)] md:order-none md:mt-0 md:max-h-none" />
            <nav aria-label={c.status} className="mt-5 md:col-span-2 md:mt-0 lg:mr-[max(0px,53rem_-_50vw)]">
              <p className="mb-3 font-semibold">{c.status}</p>
              <div className="grid gap-px overflow-hidden rounded-xl border border-primary-dark/20 bg-border sm:grid-cols-[1fr_1fr_1.6fr]">
                {ownerSituations.map(({ id }) => (
                  <a key={id} href={`#${id}`} className="flex min-h-12 items-center gap-3 bg-white px-4 py-3 text-sm font-semibold text-primary-dark hover:bg-primary-tint focus-visible:outline-offset-[-3px] sm:min-h-16 sm:text-base">
                    <ArrowDown size={18} aria-hidden className="shrink-0" />
                    {c.situations[id].label}
                  </a>
                ))}
              </div>
            </nav>
          </div>
        </header>

        <div className="mx-auto max-w-5xl px-5 lg:mr-[max(17rem,50%_-_32rem)]">
          <aside id="first-contact" className="my-7 flex items-start gap-3 text-sm leading-7 sm:my-9">
            <ShieldCheck aria-hidden className="mt-1 shrink-0 text-primary-dark" />
            <div>
              <p className="font-medium">{c.firstContact}</p>
              <p className="text-text-muted">{c.privacy}</p>
            </div>
          </aside>
          {ownerSituations.map(({ id, intent }) => {
            const s = c.situations[id];
            return (
              <section key={id} id={id} aria-labelledby={id + "-heading"}
                className="grid scroll-mt-24 gap-3 border-t border-border py-8 target:border-primary-dark sm:grid-cols-[1fr_3fr] sm:gap-10 sm:py-11">
                <h2 id={id + "-heading"} className="text-pretty text-lg font-semibold text-primary-dark">{s.label}</h2>
                <div>
                  <h3 className="text-pretty font-serif text-xl font-semibold leading-relaxed sm:text-2xl">{s.question}</h3>
                  <p className="mt-3 leading-8 text-text-muted">{s.compare}</p>
                  <OwnerActions intent={intent} contact={s.contact} line={s.line} />
                </div>
              </section>
            );
          })}
        </div>

        <div className="mx-auto max-w-3xl space-y-12 px-5 lg:mr-[max(17rem,50%_-_24rem)]">
          <section className="rounded-xl bg-primary-tint p-5 sm:p-8">
            <h2 className="text-pretty font-serif text-xl font-semibold leading-relaxed sm:text-2xl">{c.fees}</h2>
            <p className="mt-4 leading-8 tabular-nums">{c.example}</p>
            <p className="mt-3 text-sm leading-7 text-text-muted">{c.assumptions}</p>
            {showArticle && (
              <Link href={addLocalePrefix("/column/" + RENT_REVIEW_SLUG, locale)}
                className="mt-5 inline-flex items-center gap-2 font-semibold text-primary-dark underline underline-offset-4">
                {c.article}<ArrowRight aria-hidden size={18} className="shrink-0" />
              </Link>
            )}
          </section>
          <Faq bare items={c.faq} heading={c.faqHeading} ariaLabel={c.faqHeading} />
          <section className="space-y-3 border-t border-border pt-8 text-sm leading-7 text-text-muted">
            <h2 className="font-serif text-xl font-semibold text-ink">{c.rolesHeading}</h2>
            <p>{c.roles}</p>
            <p>{c.scope}</p>
            <p className="font-medium text-ink">{c.disclaimer}</p>
          </section>
        </div>
      </article>
    </>
  );
}
