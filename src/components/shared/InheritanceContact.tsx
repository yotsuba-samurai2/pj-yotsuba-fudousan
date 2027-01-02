"use client";

import styles from "./InheritanceContact.module.css";
import { useEffect, useState } from "react";
import type { LangCode } from "@/config/languages";
import { ContactForm } from "@/components/ui/ContactForm";
import { EmailContact } from "@/components/shared/EmailContact";
import { observeGuide } from "@/components/shared/GuideLink";
import { LINE_URL } from "@/lib/shared/office-public";
import { destinationCopy, type InheritanceOffice } from "@/lib/legal/inheritance-intake";
import { CONTACT_LABELS } from "@/lib/shared/contact-page-copy";

export function InheritanceContact({ locale, estimate, business, sharedInbox }: { sharedInbox: boolean; business: InheritanceOffice; locale: LangCode; estimate: boolean }) {
  const [active, setActive] = useState(true);
  const copy = destinationCopy(locale, business, sharedInbox);
  const emailFirst = business === "legal" && locale === "zh";
  const emailLink = <a href="#office-email" className="py-3 text-primary underline">{copy.alternative}（{copy.shared}）</a>;
  useEffect(() => {
    // The App Router can append the same fragment twice on a cached locale visit.
    // Keep the soft navigation so the draft never has to leave browser memory.
    if (window.location.hash === "#contact-form#contact-form") {
      window.history.replaceState(null, "", "#contact-form");
      document.getElementById("contact-form")?.scrollIntoView({ behavior: "instant" });
    }
  }, [locale]);
  return (
    <div data-inheritance-form="" ref={observeGuide} className={`${styles.contact} mx-auto max-w-3xl px-4 pt-4 pb-24 [overflow-wrap:anywhere] sm:px-8 sm:pt-8`}>
      <header className="border-l-4 border-[#2D6A4F] pl-4">
        <p lang="ja" className="text-sm font-semibold text-[#1B4332]">{copy.operator}</p>
        <h1 className="mt-2 font-serif text-2xl font-bold text-primary-dark sm:text-4xl">
          {active ? copy.title : CONTACT_LABELS[locale].title}
        </h1>
        {active && <p className="mt-3 leading-relaxed">{copy.intro}</p>}
      </header>
      <div className="my-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold">
        <a href="#contact-form" className="rounded-lg bg-primary-dark px-5 py-3 text-white">{copy.jump}</a>
        {emailFirst && emailLink}
        <a href={LINE_URL} rel="noreferrer" className="py-3 text-primary underline">{copy.line}</a>
        {!emailFirst && emailLink}
      </div>
      <div id="contact-form" className="scroll-mt-24 [overflow-wrap:anywhere] [&_form_:is(input,select,textarea,button)]:scroll-mb-32 [&_form_:focus-visible]:outline-2 [&_form_:focus-visible]:outline-offset-2 [&_form_:focus-visible]:outline-primary">
        <ContactForm sharedInbox={sharedInbox} business={business} thanksPath={business === "legal" ? "/legal/thanks" : "/thanks"} inheritance={{ estimate, onActiveChange: setActive }} />
      </div>
      <div className="mt-8 scroll-mt-28" id="office-email">
        <p className="mb-2 font-semibold">{copy.shared}</p>
        <EmailContact locale={locale} location="contact_page" />
        <p className="mt-3 text-sm"><a className="underline" href="tel:+81361619428">+81 3-6161-9428</a>　FAX +81 3-6161-2576</p>
        <p className="mt-1 text-sm text-text-muted">{CONTACT_LABELS[locale].address} {CONTACT_LABELS[locale].building}</p>
      </div>
    </div>
  );
}
