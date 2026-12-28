"use client";

import { FormSalesNotice } from "@/components/shared/FormSalesNotice";
import { clearGuideService, guideAttribution, GUIDE_TOPICS, takeGuideService, type GuideVisit } from "@/lib/shared/consultation-guide";
import type { ListingInquiry } from "@/lib/listing-inquiry";
import { useEffect, useRef, useState } from "react";
import { createContactSubmission, isContactReceipt, rememberContactReceipt, CONTACT_RECEIPT_COPY } from "@/lib/shared/contact-submission";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { addLocalePrefix } from "@/lib/locale";
import { BUKKEN_CATEGORY_LABEL, PROPERTY_TEMPLATE_GENERAL } from "@/lib/shared/property-intake";
import { contactErrors, contactFailure, ownerContactHint } from "@/lib/shared/contact-feedback";
import { contactIntentPreset } from "@/lib/shared/contact-intent-preset";
import {
  CATEGORY_ORDER_BY_BUSINESS,
  CATEGORY_ORDER_DEFAULT,
  EXTRA_CATEGORY_LABELS,
  SOURCE_FIELD_LABEL,
  SOURCE_OPTIONS,
  SOURCE_PLACEHOLDER,
} from "@/lib/shared/contact-intake";
import type { LangCode } from "@/config/languages";
import { contactIntentParam, gaEvent } from "@/lib/gtag";
import { takeContactPrefill } from "@/lib/shared/contact-prefill";
import { MINPAKU_PURCHASE_INTENT, MINPAKU_REGIONS, MINPAKU_BUDGETS, MINPAKU_PURPOSES, minpakuPurchaseMessage } from "@/lib/shared/minpaku-purchase";

const inputClass =
  "scroll-mt-24 mt-1 w-full rounded-lg bg-surface px-4 py-3 text-sm outline-none transition-all duration-300 gradient-border-input";
const errorClass = "mt-1 text-xs text-red-500";

type Props = {
  inquiry?: ListingInquiry;
  thanksPath?: string;
  business?: string;
};

export function ContactForm({ inquiry, thanksPath = "/thanks", business = "realestate" }: Props) {
  const router = useRouter();
  const [submitContact] = useState(createContactSubmission);
  const { t, locale } = useTranslation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState<string>(inquiry?.category ?? "");
  // 2026-07-27：流入元（任意）。AI検索→受任の接続を測る唯一の結果指標。
  const [source, setSource] = useState("");
  const [message, setMessage] = useState(inquiry?.message ?? "");

  const lang = locale as LangCode;
  const [minpakuActive, setMinpakuActive] = useState(false);
  const [regions, setRegions] = useState<string[]>(["未定"]);
  const [budget, setBudget] = useState<string>("未定");
  const [purpose, setPurpose] = useState<string>("まだ検討中");
  const formStarted = useRef(false);

  // 2026-07-27：相談カテゴリを事業別に出し分ける。
  // 定義が無い事業は CATEGORY_ORDER_DEFAULT ＝従来の並びで挙動を変えない。
  const categoryKeys = CATEGORY_ORDER_BY_BUSINESS[business] ?? CATEGORY_ORDER_DEFAULT;

  // ラベルの解決順：bukken（property-intake）→ 新カテゴリ（contact-intake）→ Firestore辞書。
  // Firestore辞書に新キーは増やさない（B1教訓）。
  const categoryLabelOf = (key: string): string => {
    if (key === "bukken") {
      return BUKKEN_CATEGORY_LABEL[lang] ?? BUKKEN_CATEGORY_LABEL.ja;
    }
    const extra = EXTRA_CATEGORY_LABELS[key];
    if (extra) return extra[lang] ?? extra.ja;
    return t(`contact.form.categoryOptions.${key}`);
  };

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  // 来訪元（?intent=）。送信完了イベントに付け、どのページから来た相談かを GA4 で数える（2026-09-23）
  const [guide, setGuide] = useState<GuideVisit | null>(null);
  // Cache only on this mounted form, including React's development effect replay.
  const serviceVisit = useRef<ReturnType<typeof takeGuideService> | undefined>(undefined);
  const [intentParam, setIntentParam] = useState("none");
  const [messagePlaceholder, setMessagePlaceholder] = useState<string>();

  // CTA intent selects a displayed category and its matching localized template.
  // Use window inside the effect to keep static rendering; preserve already-entered values.
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const guideEntry = inquiry ? null : guideAttribution(sp, business);
    if (sp.has("guide") || inquiry) {
      clearGuideService();
      serviceVisit.current = null;
    } else if (serviceVisit.current === undefined) {
      serviceVisit.current = takeGuideService(window.location.pathname, business, sp);
    }
    const service = serviceVisit.current;
    const intent = service?.intent ?? sp.get("intent") ?? "";
    setIntentParam(contactIntentParam(intent));
    setGuide(guideEntry ? { ...guideEntry, guide_step: "direct" } : service?.visit ?? null);
    const purchase = business === "realestate" && lang === "ja" && intent === MINPAKU_PURCHASE_INTENT;
    setMinpakuActive(purchase);
    if (purchase) {
      setCategory((c) => c || "sale");
      setMessage((m) => m || "民泊対応マンションの購入について相談したいです。");
      return;
    }
    setMessagePlaceholder(undefined);
    if (!intent || inquiry) return;
    const preset = contactIntentPreset(intent, business, lang);
    if (!preset) return;
    setCategory((c) => c || preset.category);
    setMessagePlaceholder(preset.placeholder);
    // A guide link carries only a topic. Do not import an earlier form's stored text.
    if (sp.has("guide") || service) {
      if (preset.message) setMessage((m) => m || preset.message);
      return;
    }
    // A sender's saved draft takes precedence over a blank template. Never overwrite user input.
    const prefill = takeContactPrefill(intent);
    if (prefill) setMessage((m) => m || prefill);
    else if (preset.message) setMessage((m) => m || preset.message);
  }, [lang, business, inquiry]);

  const focusError = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!focusError.current || (!serverError && !Object.keys(errors).length)) return;
    focusError.current = false;
    if (serverError) statusRef.current?.focus();
    else if (Object.keys(errors).length) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [errors, serverError]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    focusError.current = true;
    setErrors({});
    setServerError("");
    setSubmitting(true);

    try {
      const submittedMessage = minpakuActive && message.trim() ? minpakuPurchaseMessage({ regions, budget, purpose }, message) : message;
      const res = await submitContact({ name, email, phone, category, source, message: submittedMessage, business, locale, sourcePath: window.location.pathname });

      const data = await res.json();

      if (!res.ok) {
        if (data.errors) {
          const fields = contactErrors(lang, data.errors, { name, email, phone, category, source, message: submittedMessage });
          if (Object.keys(fields).length) setErrors(fields);
          else setServerError(contactFailure(lang));
          // 入力エラーで止まった回数。どの項目で詰まるかは送らない（自由記述を出さないため）。
          // GA4のform_startが1ユーザー9.1回（2026-08-13時点の28日実測）と異常に多く、
          // 記入途中の離脱が疑われるため、その切り分け用に残す。
          gaEvent("contact_submit_error", { business, kind: "validation" });
        } else {
          setServerError(contactFailure(lang, res.status));
          gaEvent("contact_submit_error", { business, kind: "server" });
        }
        return;
      }

      if (!isContactReceipt(data)) throw new Error("receipt unconfirmed");
      rememberContactReceipt(data.receiptNo, business);
      clearGuideService();

      // 保存した受付番号を確認してから成功を計測する。
      // 本フォームは React の状態から fetch で送るため、GA4 の自動計測（form_submit）が
      // 発火せず、成果が1件も記録されていなかった。ここが唯一の成功地点なので必ず通す。
      // パラメータは閉じた選択肢のみ。氏名・メール・電話・本文は送らない（gtag.ts の規約）。
      // source＝「どちらで四葉グループをお知りになりましたか」の任意選択。未回答は空文字になる。
      gaEvent("contact_submit", {
        business,
        category: category || "unset",
        source: source || "unanswered",
        intent: intentParam,
        ...guide,
        ...(inquiry?.propertyId && category === inquiry.category ? { property_id: inquiry.propertyId } : {}),
      });

      // 2026-09-22：ロケール接頭辞を付ける。これが無いと /en/・/zh-tw/・/zh/ から送信した人も
      // 一律で日本語版の完了画面（/labor/thanks 等）に落ち、言語が最後の1画面で切り替わっていた。
      router.push(addLocalePrefix(thanksPath, locale));
    } catch {
      setServerError(contactFailure(lang));
      gaEvent("contact_submit_error", { business, kind: "network" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="gradient-border overflow-hidden rounded-2xl bg-surface p-5 sm:p-8">
      <h2 className="text-xl font-bold">{t("contact.form.title")}</h2>
      <p className="mt-2 text-sm text-text-muted">
        {t("contact.form.description")}
      </p>

      {guide && (
        <p className="mt-3 rounded-lg bg-primary-tint px-4 py-3 text-sm font-medium text-ink">
          {t(business + ".name")}　／　{GUIDE_TOPICS[lang][guide.guide_topic]}
        </p>
      )}

      {serverError && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="mt-4 scroll-mt-24 rounded-lg border border-border bg-bg p-3 text-sm text-ink">
          {serverError}
        </div>
      )}

      {minpakuActive && <p className="mt-4 rounded-lg bg-primary-tint p-4 text-sm leading-relaxed">民泊対応マンションの購入相談です。売買仲介の相談は行政書士業務の委任ではありません。お問い合わせ内容には、ご質問やご希望を追記いただけます。</p>}
      <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-6 space-y-5" onChangeCapture={(event) => {
        const control = event.target;
        if (!(control instanceof HTMLElement) || !control.id || !Object.keys(errors).length) return;
        const next = { ...errors };
        delete next[control.id];
        if (control.id === "category") {
          if (!phone.trim()) delete next.phone;
          if (!email.trim()) delete next.email;
        }
        if (control.id === "phone" && category === "gh-owner" && !email.trim()) delete next.email;
        setErrors(next);
      }} onFocusCapture={() => {
        if (guide && !formStarted.current) {
          formStarted.current = true;
          gaEvent("contact_form_start", { business, intent: intentParam, ...guide });
        } else if (minpakuActive && !formStarted.current) {
          formStarted.current = true;
          gaEvent("contact_form_start", { business, intent: MINPAKU_PURCHASE_INTENT });
        }
      }}>
        {minpakuActive && <>
          <fieldset className="space-y-3"><legend className="text-sm font-medium">希望地域（複数可）</legend>
            <div className="flex flex-wrap gap-3">{MINPAKU_REGIONS.map((region) => <label key={region} className="flex min-h-11 items-center gap-2 rounded-md border border-border px-3 text-sm">
              <input type="checkbox" value={region} checked={regions.includes(region)} onChange={(e) => setRegions((current) => {
                if (region === "未定") return e.target.checked ? ["未定"] : [];
                return e.target.checked ? [...current.filter((v) => v !== "未定"), region] : current.filter((v) => v !== region);
              })} />{region}</label>)}</div>
          </fieldset>
          <div><label htmlFor="minpaku-budget" className="block text-sm font-medium">予算</label>
            <select id="minpaku-budget" value={budget} onChange={(e) => setBudget(e.target.value)} className={inputClass}>{MINPAKU_BUDGETS.map((v) => <option key={v}>{v}</option>)}</select>
          </div>
          <div><label htmlFor="minpaku-purpose" className="block text-sm font-medium">利用目的</label>
            <select id="minpaku-purpose" value={purpose} onChange={(e) => setPurpose(e.target.value)} className={inputClass}>{MINPAKU_PURPOSES.map((v) => <option key={v}>{v}</option>)}</select>
          </div>
        </>}
        <div>
          <label htmlFor="name" className="block text-sm font-medium">
            {t("contact.form.fields.name")} <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "name-error" : undefined}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
          {errors.name && <p id="name-error" className={errorClass}>{errors.name}</p>}
        </div>

        <div>
          {category === "gh-owner" && (
            <p id="owner-contact-hint" className="mb-2 text-sm text-text-muted">{ownerContactHint(lang)}</p>
          )}
          <label htmlFor="email" className="block text-sm font-medium">
            {t("contact.form.fields.email")} {category !== "gh-owner" && <span className="text-red-500">*</span>}
          </label>
          <input
            id="email"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={[category === "gh-owner" && "owner-contact-hint", errors.email && "email-error"].filter(Boolean).join(" ") || undefined}
            type="email"
            required={category !== "gh-owner"}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
          {errors.email && <p id="email-error" className={errorClass}>{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium">
            {t("contact.form.fields.phone")} {category === "rental" && <span className="text-red-500">*</span>}
          </label>
          <input
            id="phone"
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={[category === "gh-owner" && "owner-contact-hint", errors.phone && "phone-error"].filter(Boolean).join(" ") || undefined}
            type="tel"
            required={category === "rental"}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputClass}
          />
          {errors.phone && <p id="phone-error" className={errorClass}>{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium">
            {t("contact.form.fields.category")} <span className="text-red-500">*</span>
          </label>
          <select
            id="category"
            aria-invalid={errors.category ? true : undefined}
            aria-describedby={errors.category ? "category-error" : undefined}
            required
            value={category}
            onChange={(e) => {
              const v = e.target.value;
              setCategory(v);
              setMessagePlaceholder(undefined);
              // v2.2：手動で「物件を探してほしい」を選んだ場合も、本文が空ならテンプレを挿入
              // （ページ文脈がないため最も広い一般テンプレ＝住まい／店舗／事務所を用途欄で受け分け）
              if (v === "bukken") {
                setMessage(
                  (m) => m || (PROPERTY_TEMPLATE_GENERAL[locale as LangCode] ?? PROPERTY_TEMPLATE_GENERAL.ja),
                );
              }
            }}
            className={inputClass}
          >
            <option value="">{t("contact.form.categoryOptions.placeholder")}</option>
            {/* 2026-07-24 CTA刷新v2／2026-07-27 事業別の出し分け。
                Firestore辞書に新キーは増やさない（B1教訓）＝新カテゴリのラベルは
                contact-intake.ts、bukken は property-intake.ts の4ロケール直書きを参照 */}
            {categoryKeys.map((key) => (
              <option key={key} value={key}>
                {categoryLabelOf(key)}
              </option>
            ))}
          </select>
          {errors.category && <p id="category-error" className={errorClass}>{errors.category}</p>}
        </div>

        {/* 2026-07-27：流入元（任意）。AI検索の効果を測るため「AIに聞いて」と
            「検索結果」を分けている。必須にしない＝問い合わせの摩擦を増やさない */}
        <div>
          <label htmlFor="source" className="block text-sm font-medium">
            {SOURCE_FIELD_LABEL[lang] ?? SOURCE_FIELD_LABEL.ja}
          </label>
          <select
            id="source"
            aria-invalid={errors.source ? true : undefined}
            aria-describedby={errors.source ? "source-error" : undefined}
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className={inputClass}
          >
            <option value="">{SOURCE_PLACEHOLDER[lang] ?? SOURCE_PLACEHOLDER.ja}</option>
            {SOURCE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label[lang] ?? o.label.ja}
              </option>
            ))}
          </select>
          {errors.source && <p id="source-error" className={errorClass}>{errors.source}</p>}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium">
            {t("contact.form.fields.message")} <span className="text-red-500">*</span>
          </label>
          <textarea
            id="message"
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "message-error" : undefined}
            rows={5}
            required
            value={message}
            placeholder={category === "akiya" || category === "bukken" ? messagePlaceholder : undefined}
            onChange={(e) => setMessage(e.target.value)}
            className={inputClass}
          />
          {errors.message && <p id="message-error" className={errorClass}>{errors.message}</p>}
        </div>

        <FormSalesNotice locale={lang} />
        <button
          type="submit"
          disabled={submitting}
          className="gradient-line w-full rounded-lg px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-xl hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitting ? t("contact.form.submitting") : t("common.submit")}
        </button>
        <p className="text-xs text-text-muted">{CONTACT_RECEIPT_COPY[lang].notice}</p>
      </form>
    </div>
  );
}
