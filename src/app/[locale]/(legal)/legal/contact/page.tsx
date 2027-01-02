import { InheritanceBand } from "@/components/legal/InheritanceBand";
import { OFFICE_COPY } from "@/lib/legal/office-copy";
import { intake } from "@/lib/legal/inheritance-intake";
import { EXTRA_CATEGORY_LABELS } from "@/lib/shared/contact-intake";
import { inheritanceEntry, destinationCopy, type EntryParams } from "@/lib/legal/inheritance-intake";
import { usesSharedInheritanceInbox } from "@/lib/inquiries/contact";
import { InheritanceContact } from "@/components/shared/InheritanceContact";
import { InheritanceChoice } from "@/components/shared/InheritanceChoice";
import { Phone, Printer, MapPin } from "lucide-react";
import { EmailContact } from "@/components/shared/EmailContact";
import { TelLink } from "@/components/shared/TelLink";
import type { Metadata } from "next";
import { ContactForm } from "@/components/ui/ContactForm";
import { OFFICE } from "@/lib/shared/office-public";
import { buildPageMetadata } from "@/lib/seo";
import { getRequestLocale } from "@/lib/getRequestLocale";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { CONTACT_INTRO, CONTACT_LABELS, CONTACT_METADATA } from "@/lib/shared/contact-page-copy";

// Read the explicit intent on the server so the initial HTML and form always agree.
export const dynamic = "auto";
export const revalidate = 0;
export const fetchCache = "force-no-store";

type Props = { searchParams?: Promise<EntryParams> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const locale = await getRequestLocale();
  const entry = inheritanceEntry(await props?.searchParams ?? {});
  const c = destinationCopy(locale, "legal");
  return buildPageMetadata({
    businessKey: "legal",
    ...((entry === "inquiry" || entry === "estimate") ? { title: c.title, description: c.intro } : CONTACT_METADATA.legal[locale]),
    path: "/legal/contact",
    locale,
  });
}

export default async function LegalContactPage({ searchParams }: Props) {
  const locale = await getRequestLocale();
  const copy = CONTACT_LABELS[locale];
  const entry = inheritanceEntry(await searchParams ?? {});
  if (entry === "conflict") return <InheritanceChoice locale={locale} business="legal" />;
  if (entry !== "general") {
    return <>
      <Breadcrumb items={[
        { name: copy.home, href: "/legal" }, { name: copy.title },
      ]} />
      <InheritanceContact sharedInbox={usesSharedInheritanceInbox()} business="legal" key={locale + entry} locale={locale} estimate={entry === "estimate"} />
    </>;
  }
  const { intent } = (await searchParams) ?? {};
  const office = OFFICE_COPY[locale];
  const intro = CONTACT_INTRO.legal[locale];
  const category = intent === "visa"
    ? { ja: "在留資格・ビザ", en: "Residence status and visas", "zh-tw": "在留資格與簽證", zh: "在留资格与签证" }[locale]
    : intent === "kyoninka" || intent === "shogai-fukushi" ? EXTRA_CATEGORY_LABELS[intent][locale] : null;
  return (
    <div>
      <BreadcrumbJsonLd businessKey="legal" locale={locale} items={[
        { name: copy.home, href: "/legal" },
        { name: copy.title, href: "/legal/contact" },
      ]} />
      <section className="relative grid place-content-center overflow-hidden border-b border-border pt-24 pb-8 sm:pt-32 sm:pb-12">
        <div className="pointer-events-none absolute inset-0 bg-green-gradient" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <p className="cta-gradient-text text-sm font-medium tracking-[0.2em]">CONTACT</p>
            <h1 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">{category ?? copy.title}</h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-text-muted">
              {intent ? intro[0] : office.intro}
              <br />
              {intro[1]}
            </p>
        </div>
      </section>

      {!intent && (
        <div className="mx-auto max-w-3xl px-4">
          <InheritanceBand locale={locale} />
          <p className="text-sm leading-relaxed">{office.example}</p>
          <p className="mt-2 text-sm leading-relaxed">{intake[locale].caution}</p>
          <h2 className="mt-10 font-serif text-xl font-semibold">{office.other}</h2>
        </div>
      )}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 md:gap-12">
            {/* Contact info */}
            <div>
              <h2 className="text-xl font-bold">{copy.methods}</h2>
              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Phone size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{copy.phone}</p>
                    <TelLink
                      phone="03-6161-9428"
                      location="contact_page_legal"
                      className="mt-1 text-lg font-bold text-primary hover:text-primary-dark"
                    >
                      03-6161-9428
                    </TelLink>
                  </div>
                </div>

                <EmailContact locale={locale} location="contact_page" />

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Printer size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{copy.fax}</p>
                    <p className="mt-1 text-lg font-bold text-text">{OFFICE.fax}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <MapPin size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{copy.location}</p>
                    <p className="mt-1 text-sm text-text-muted">
                      〒112-0006<br />
                      {copy.address}<br />
                      {copy.building}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div id="contact-form" className="min-w-0 scroll-mt-24">
              <ContactForm sharedInbox={usesSharedInheritanceInbox()} thanksPath="/legal/thanks" business="legal" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
