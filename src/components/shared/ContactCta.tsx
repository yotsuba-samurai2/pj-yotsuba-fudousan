"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, Phone, FileText, Mail } from "lucide-react";
import { LocaleLink as Link } from "@/components/ui/LocaleLink";
import { useLanguage } from "@/contexts/LanguageContext";
import { gaEvent } from "@/lib/gtag";
import { OFFICE, type BusinessKey } from "@/lib/shared/office-public";
import { CONTACT_CTA_COPY } from "@/lib/shared/contact-cta-copy";
import {
  contactBasePath,
  contactCtaHrefs,
  contactEventName,
  contactEventParams,
  shouldShowContactCta,
  type ContactCtaAction,
  type ContactCtaPlacement,
} from "@/lib/shared/contact-cta";
import { RENTAL_CAMPAIGN_COPY, rentalLineHref, type RentalCampaignKind } from "@/lib/rental-campaign";
import { INHERITANCE_CONTACT, destinationCopy, inheritanceOfficeForPage, intake } from "@/lib/legal/inheritance-intake";
import { getMainlandInheritanceContact } from "@/lib/legal/mainland-inheritance-contact";
import NextLink from "next/link";
import { addLocalePrefix } from "@/lib/locale";
import { guideHref } from "@/lib/shared/consultation-guide";
import { consultationPath, ghPropertyHref } from "@/lib/shared/consultation-path";
import { EMAIL_COPY, EmailContact } from "./EmailContact";
import styles from "./ContactCta.module.css";

const taiwanDocumentPages = new Set([
  "/legal/column/taiwan-kika-souzoku-koseki",
  "/legal/column/taiwan-souzoku-sougi-shiharai",
  "/legal/column/taiwan-souzoku-akiya-shodo",
  "/legal/column/taiwan-souzoku-hiyo-mitsumori",
]);

const documentTopic = {
  ja: "相続書類のご相談",
  "zh-tw": "日本繼承文件諮詢",
  zh: "日本继承文件咨询",
  en: "Inheritance documents in Japan",
};

function useContactActions(businessKey: BusinessKey, placement: ContactCtaPlacement, propertyIsRental?: boolean) {
  const { locale } = useLanguage();
  const pathname = usePathname();
  const defaults = CONTACT_CTA_COPY[locale] ?? CONTACT_CTA_COPY.ja;
  const hrefs = contactCtaHrefs(businessKey);
  const base = contactBasePath(pathname) ?? "/";
  const route = consultationPath(base, locale);
  if (route) hrefs.contact = route.href;
  const documents = businessKey === "legal" && (
    base === "/legal/services/inheritance" ||
    (locale === "zh-tw" && taiwanDocumentPages.has(base)) ||
    (locale === "ja" && base === "/legal/column/gyoseishoshi-fudosan-betsubetsu-tanomu-to")
  );
  const copy = documents ? {
    ...defaults,
    topic: { ...defaults.topic, legal: documentTopic[locale] },
    inlineBody: { ...defaults.inlineBody, legal: documentTopic[locale] },
  } : defaults;
  const legalHome = businessKey === "legal" && base === "/legal";
  if (documents || legalHome) hrefs.contact = INHERITANCE_CONTACT;
  const mainlandContact = businessKey === "legal" ? getMainlandInheritanceContact(base, locale) : null;
  const rentalKind: RentalCampaignKind | null = businessKey !== "realestate" ? null : base.startsWith("/gakku") ? "gakku" : base.startsWith("/bukken") && propertyIsRental !== false ? "property" : null;
  if (rentalKind) hrefs.line = rentalLineHref({ sourcePage: base, kind: rentalKind, ...(base.startsWith("/bukken/") ? { propertyId: base.split("/")[2] } : {}), ...(base.startsWith("/gakku/") && !["rentals", "sales"].includes(base.split("/")[2]) ? { school: base.split("/")[2] } : {}) }, "ja");
  const track = (action: ContactCtaAction) => {
    // 1クリック1イベント。旧イベントを重ねて送信しない。
    if (action === "line" && rentalKind) { gaEvent(`click_line_${rentalKind}`, { source_page: base, location: placement }); return; }
    gaEvent(contactEventName(placement, action), contactEventParams(businessKey, locale, pathname, placement));
  };
  return { locale, copy: rentalKind ? { ...copy, line: RENTAL_CAMPAIGN_COPY[locale].consult } : copy, hrefs, track, pathname, mainlandContact, route, legalHome };
}

/** TenantLayoutShellの既存マウントを再利用し、3事業×4言語を共通実装。 */
export function StickyContactCta({ businessKey, propertyIsRental }: { businessKey: BusinessKey; propertyIsRental?: boolean }) {
  const { locale, copy, hrefs, track, pathname, mainlandContact, route, legalHome } = useContactActions(businessKey, "sticky", propertyIsRental);
  const visible = shouldShowContactCta(pathname, businessKey);
  const base = contactBasePath(pathname);
  const office = inheritanceOfficeForPage(base ?? "");
  const scoped = office && destinationCopy(locale, office);
  const sharedLine = legalHome || base === "/legal/ryokin";
  const emailDialog = useRef<HTMLDialogElement>(null);
  const email = EMAIL_COPY[locale];
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = navRef.current;
    if (!element || !visible) return;
    const root = document.documentElement;
    const previous = root.style.getPropertyValue("--yotsuba-contact-height");
    const measure = () => {
      const height = element.getBoundingClientRect().height;
      // 一時非表示（入力/ダイアログ/LINKA）の間も余白を保持してレイアウトを動かさない。
      if (height > 0) root.style.setProperty("--yotsuba-contact-height", `${height}px`);
    };
    measure();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(element);
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
      if (previous) root.style.setProperty("--yotsuba-contact-height", previous);
      else root.style.removeProperty("--yotsuba-contact-height");
    };
  }, [visible, pathname]);

  if (!visible) return null;

  return (
    <>
      <div className={styles.spacer} aria-hidden="true" />
      <div ref={navRef} role="navigation" aria-label={copy.nav} className={styles.sticky} data-inheritance={office ?? undefined} data-topic={route?.topic} data-property-cta={propertyIsRental !== undefined ? "" : undefined} data-legal-home={legalHome ? "" : undefined} data-contact-cta="sticky" data-nosnippet="">
        {scoped ? (
          <>
            <p className={styles.topic}>{scoped.operator}</p>
            {office === "legal" && locale === "ja" && (
              <Link href={hrefs.line} onClick={() => track("line")} className={styles.primary}>{scoped.line}</Link>
            )}
            <Link href={scoped.href} onClick={() => track("contact")} className={office === "legal" && locale === "ja" ? styles.secondary : styles.primary}
              aria-label={scoped.title + "｜" + scoped.operator}>
              {office === "legal" ? scoped.documentButton : scoped.houseButton}
            </Link>
            {!(office === "legal" && locale === "ja") && (
              <Link href={hrefs.line} onClick={() => track("line")} className={styles.secondary}>{scoped.line}</Link>
            )}
            <a href={OFFICE.telHref} onClick={() => track("phone")} className={styles.secondary}>{copy.phone}</a>
          </>
        ) : legalHome ? (
          <>
            {locale !== "zh" && <Link href={hrefs.line} onClick={() => track("line")} className={styles.primary}>{intake[locale].line}</Link>}
            <Link href={hrefs.contact} onClick={() => track("contact")} className={locale === "zh" ? styles.primary : styles.secondary}>
              {intake[locale].jump}
            </Link>
            <button type="button" className={styles.secondary} aria-haspopup="dialog" onClick={() => emailDialog.current?.showModal()}>
              {email.label}
            </button>
            {locale === "zh" && <Link href={hrefs.line} onClick={() => track("line")} className={styles.secondary}>{intake[locale].line}</Link>}
          </>
        ) : mainlandContact ? (
          <>
            <p className={styles.topic}>{mainlandContact.heading}</p>
            <Link href={mainlandContact.href} onClick={() => track("contact")} className={styles.primary}>
              <FileText size={20} aria-hidden="true" />
              <span>{mainlandContact.label}</span>
            </Link>
          </>
        ) : (
          <>
            <p className={styles.topic}>{route?.title ?? copy.topic[businessKey]}</p>
            {route && (
              <Link href={hrefs.contact} onClick={() => track("contact")} className={styles.primary}>
                <FileText size={18} aria-hidden="true" />
                <span>{route.operator?.[0] ?? copy.contact}</span>
              </Link>
            )}
            {route?.operator && (
              <NextLink href={guideHref(addLocalePrefix(ghPropertyHref, locale))} onClick={() => track("contact")} className={styles.secondary}>
                {route.operator[1]}
              </NextLink>
            )}
            <Link href={hrefs.line} onClick={() => track("line")} className={route ? styles.secondary : styles.primary}>
              <MessageCircle size={20} aria-hidden="true" />
              <span>{sharedLine ? intake[locale].line : copy.line}</span>
            </Link>
            <button
              type="button"
              className={styles.secondary}
              aria-haspopup="dialog"
              onClick={() => emailDialog.current?.showModal()}
            >
              <Mail size={18} aria-hidden="true" />
              <span>{email.label}</span>
            </button>
            <a href={OFFICE.telHref} onClick={() => track("phone")} className={`${styles.secondary} ${styles.phone}`}>
              <Phone size={18} aria-hidden="true" />
              <span>{copy.phone}</span>
            </a>
            {!route && (
              <Link href={hrefs.contact} onClick={() => track("contact")} className={`${styles.secondary} ${styles.desktopContact}`}>
                <FileText size={18} aria-hidden="true" />
                <span>{copy.contact}</span>
              </Link>
            )}
          </>
        )}
      </div>
      {!scoped && !mainlandContact && (
        <dialog
          ref={emailDialog}
          aria-label={email.label}
          className="fixed inset-0 m-auto w-[min(92vw,24rem)] rounded-2xl bg-surface p-5 text-center text-text shadow-xl backdrop:bg-black/40"
          onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        >
          <h2 className="text-lg font-bold">{email.label}</h2>
          <EmailContact locale={locale} location="sticky" />
          <button
            type="button"
            className="mt-5 min-h-11 cursor-pointer rounded-lg border border-border px-6 text-sm font-semibold hover:border-primary"
            onClick={() => emailDialog.current?.close()}
          >
            {email.close}
          </button>
        </dialog>
      )}
    </>
  );
}

export type InlineContact = {
  heading: string; details: string; label: string; href: string;
  showLine?: boolean;
  alternative?: { label: string; href: string };
};

/** 記事中の1か所に置く補助導線。料金・無料・即時返信は約束しない。 */
export function InlineContactCta({ businessKey, articleContact }: { businessKey: BusinessKey; articleContact?: InlineContact }) {
  const { locale, copy, hrefs, track, mainlandContact } = useContactActions(businessKey, "mid_article");
  const contact: InlineContact | null = articleContact ?? mainlandContact;
  if (contact) {
    return (
      <section className={"not-prose " + styles.inline} aria-label={contact.heading} data-contextual="" data-contact-cta="mid_article" data-nosnippet="">
        <p className={styles.inlineHeading}>{contact.heading}</p>
        <p className={styles.inlineBody}>{contact.details}</p>
        <div className={styles.inlineActions}>
          <Link href={contact.href} onClick={() => track("contact")} className={styles.primary}>
            <FileText size={20} aria-hidden="true" />
            <span>{contact.label}</span>
          </Link>
          {contact.alternative && (
            <NextLink href={guideHref(addLocalePrefix(contact.alternative.href, locale))} onClick={() => track("contact")} className={styles.secondary}>
              {contact.alternative.label}
            </NextLink>
          )}
          {contact.showLine && (
            <Link href={hrefs.line} onClick={() => track("line")} className={styles.secondary}>
              <MessageCircle size={18} aria-hidden="true" />
              <span>{copy.line}</span>
            </Link>
          )}
        </div>
        {contact.showLine && <EmailContact locale={locale} location="mid_article" />}
      </section>
    );
  }
  return (
    <section className={`not-prose ${styles.inline}`} aria-label={copy.nav} data-contact-cta="mid_article" data-nosnippet="">
      <p className={styles.inlineHeading}>{copy.inlineHeading}</p>
      <p className={styles.inlineBody}>{copy.inlineBody[businessKey]}</p>
      <div className={styles.inlineActions}>
        <Link href={hrefs.line} onClick={() => track("line")} className={styles.primary}>
          <MessageCircle size={20} aria-hidden="true" />
          <span>{copy.line}</span>
        </Link>
        <Link href={hrefs.contact} onClick={() => track("contact")} className={styles.secondary}>
          <span>{copy.contact}</span>
        </Link>
      </div>
      <EmailContact locale={locale} location="mid_article" />
    </section>
  );
}
