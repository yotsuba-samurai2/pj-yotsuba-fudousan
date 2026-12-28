"use client";

import { Mail } from "lucide-react";
import type { LangCode } from "@/config/languages";
import { gaEvent } from "@/lib/gtag";
import { OFFICE } from "@/lib/shared/office-public";

export const EMAIL_COPY = {
  ja: {
    label: "メール", close: "閉じる",
    notice: "お客様からの大切なご連絡が埋もれないよう、営業・勧誘目的のメールはお断りしております。",
  },
  en: {
    label: "Email", close: "Close",
    notice: "To help us respond to client enquiries, please do not send sales or promotional emails.",
  },
  "zh-tw": {
    label: "電子郵件", close: "關閉",
    notice: "為避免漏看客戶的重要來信，請勿寄送推銷或廣告郵件。",
  },
  zh: {
    label: "电子邮件", close: "关闭",
    notice: "为避免遗漏客户的重要来信，请勿发送推销或广告邮件。",
  },
} satisfies Record<LangCode, { label: string; close: string; notice: string }>;

type Props = {
  locale: LangCode;
  location: "contact_page" | "footer" | "cta_band" | "mid_article" | "sticky";
};

export function EmailContact({ locale, location }: Props) {
  const { label, notice } = EMAIL_COPY[locale];
  const contactPage = location === "contact_page";
  const footer = location === "footer";
  return (
    <div data-email-contact={location} data-nosnippet="" className={
      contactPage ? "flex items-start gap-4" : footer ? "mt-2 max-w-64" : "mt-3"
    }>
      {contactPage && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
          <Mail size={20} className="text-primary" aria-hidden="true" />
        </div>
      )}
      <div className="min-w-0">
        {contactPage && <p className="text-sm font-bold">{label}</p>}
        <a
          href={`mailto:${OFFICE.email}`}
          onClick={() => gaEvent("cta_email_click", { location })}
          className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-sm text-sm font-semibold text-primary-dark underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          {!contactPage && <Mail size={17} className="shrink-0" aria-hidden="true" />}
          <span className="select-text [overflow-wrap:anywhere]">{OFFICE.email}</span>
        </a>
        <p className={`text-balance leading-relaxed text-text-muted ${footer ? "text-xs" : "text-[13px]"}`}>{notice}</p>
      </div>
    </div>
  );
}
