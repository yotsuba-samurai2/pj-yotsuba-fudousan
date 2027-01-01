import "server-only";
import { qaOrigin } from "@/lib/shared/qa-origin";
import { possibleOffer } from "./offer";
import { z } from "zod";
import { NOTIFY_TO } from "@/lib/contact-mail";
import { OFFICE } from "@/lib/shared/office-public";
import type { LangCode } from "@/config/languages";
import type { MailInquiry } from "./mail";
import { destinationCopy, intake, languageNames } from "@/lib/legal/inheritance-intake";
import type { InquiryCategoryDef } from "./categories";
import { businessLabels, categoryLabels, inheritanceOffice, savedContactSchema, sourceLabels, type ContactFields } from "./contact-schema";

export function contactCategory(business: ContactFields["business"]): InquiryCategoryDef {
  return {
    business,
    businessLabel: businessLabels[business],
    label: `${businessLabels[business]}へのお問い合わせ`,
    schema: savedContactSchema.refine(f => f.business === business),
    rows: f => {
      const fields = f as ContactFields;
      const entry = fields.inheritance && qaOrigin(fields.qaOrigin, business);
      return [
        ...(possibleOffer(fields.message) ? [{ label: "受付の目印", value: "営業・提携の可能性あり（自動判定・要確認）" }] : []),
        ...(entry ? [{ label: "経由したQ&A", value: entry.label }] : []),
        { label: "ご相談内容", value: categoryLabels[fields.category] },
        ...(fields.inheritance ? [
          { label: "返信希望言語", value: languageNames[fields.inheritance.replyLocale] },
          ...(business === "legal" ? [{ label: "ご希望", value: intake.ja.choices[fields.inheritance.request] }] : []),
          ...(fields.inheritance.consent ? [{ label: "送信同意", value: "選択した事業者による今回の相談対応" }] : []),
        ] : []),
        { label: "きっかけ", value: fields.source ? sourceLabels[fields.source] : "未回答" },
        { label: "お問い合わせ内容", value: fields.message },
      ];
    },
    consentShare: () => "none",
  };
}

/** 未登録と明示的な空文字を区別する。クライアントに渡すのは受付方法だけ。 */
export function usesSharedInheritanceInbox() {
  return process.env.INHERITANCE_LEGAL_NOTIFY_TO === undefined
    && process.env.INHERITANCE_REALESTATE_NOTIFY_TO === undefined;
}

function inheritanceRoute(business: "legal" | "realestate") {
  if (!process.env.RESEND_API_KEY?.trim()) return null;
  const email = z.email();
  if (usesSharedInheritanceInbox()) {
    // 共通通知先と公開している受付メールが食い違った場合は転送しない。
    if (NOTIFY_TO !== OFFICE.email || !email.safeParse(NOTIFY_TO).success) return null;
    return { recipient: NOTIFY_TO, sharedInbox: true };
  }

  // 個別設定は2件で一組。部分設定・同一宛先・共有先との混在には代替先を使わない。
  const legal = process.env.INHERITANCE_LEGAL_NOTIFY_TO?.trim();
  const realestate = process.env.INHERITANCE_REALESTATE_NOTIFY_TO?.trim();
  if (!legal || !realestate || !email.safeParse(legal).success || !email.safeParse(realestate).success
    || new Set([legal, realestate, NOTIFY_TO].map(address => address.toLowerCase())).size !== 3) return null;
  return { recipient: business === "legal" ? legal : realestate, sharedInbox: false };
}

/** 新規保存前と管理者再送時に同じ判定を行う。一般問い合わせは相続用の設定に依存しない。 */
export function contactNotification(fields: ContactFields, locale: LangCode):
  Pick<MailInquiry, "businessLabel" | "categoryLabel" | "rows" | "inheritance"> | null {
  const def = contactCategory(fields.business);
  const rows = def.rows(fields);
  const business = inheritanceOffice(fields.category);
  if (!business) return { businessLabel: def.businessLabel, categoryLabel: def.label, rows };

  const route = inheritanceRoute(business);
  if (!route || business !== fields.business) return null;
  const copy = destinationCopy(locale, business);
  rows.unshift(
    { label: "受付方法", value: route.sharedInbox ? "共有メール" : "事業者別メール" },
    { label: "表示言語", value: languageNames[locale] },
    { label: "画面の相談種別", value: copy.title },
  );
  return {
    businessLabel: copy.operator, categoryLabel: destinationCopy("ja", business).title,
    rows, inheritance: { business, locale, ...route },
  };
}
