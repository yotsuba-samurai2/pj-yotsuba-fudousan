"use client";

import { useRef, useState } from "react";
import { investorEmail, type InvestorLocale } from "@/lib/investor-locales";
import { investorCopy } from "./copy";
import s from "./portal.module.css";

export default function CopyEmail({ locale }: { locale: InvestorLocale }) {
  const text = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<"idle"|"copied"|"manual">("idle");
  const t = (key: Parameters<typeof investorCopy>[1]) => investorCopy(locale,key);
  async function copy() {
    try {
      await navigator.clipboard.writeText(investorEmail);
      setStatus("copied");
    } catch {
      const selection = window.getSelection();
      if (text.current && selection) {
        const range = document.createRange();
        range.selectNodeContents(text.current);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      setStatus("manual");
    }
  }
  return <div className={s.emailCopyWrap}>
    <button type="button" className={s.emailCopy} onClick={copy} aria-label={t("copyEmail") + ": " + investorEmail}>
      <bdi dir="ltr" ref={text}>{investorEmail}</bdi>
      <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><rect x="6.5" y="6.5" width="10" height="10" rx="1.5" fill="none" stroke="currentColor"/><path d="M13 4H5a1 1 0 0 0-1 1v8" stroke="currentColor" fill="none"/></svg>
    </button>
    <span className={s.copyStatus} role="status">{status === "copied" ? t("emailCopied") : status === "manual" ? t("emailCopyFailed") : ""}</span>
  </div>;
}
