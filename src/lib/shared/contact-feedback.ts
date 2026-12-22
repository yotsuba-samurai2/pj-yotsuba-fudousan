import type { LangCode } from "@/config/languages";

// API validation, status codes and event names stay unchanged. Do not echo server strings.
const feedback = {
  name: ["お名前を入力してください", "Enter your name.", "請輸入姓名。", "请输入姓名。"],
  email: ["有効なメールアドレスを入力してください", "Enter a valid email address.", "請輸入有效的電子郵件地址。", "请输入有效的邮箱地址。"],
  either: ["メールアドレスまたは電話番号を入力してください", "Enter an email address or phone number.", "請填寫電子郵件地址或電話號碼。", "请填写邮箱地址或电话号码。"],
  phone: ["電話番号を入力してください", "Enter a phone number.", "請輸入電話號碼。", "请输入电话号码。"],
  category: ["ご相談内容を選択してください", "Choose an inquiry category.", "請選擇諮詢類別。", "请选择咨询类别。"],
  unavailable: ["この区分では受付できません。ほかの該当する区分または「その他」を選択してください。", "This category is unavailable. Select another relevant category or Other.", "此類別暫時無法受理。請選擇其他適用類別或「其他」。", "此类别暂时无法受理。请选择其他适用类别或“其他”。"],
  source: ["きっかけを確認してください", "Check how you heard about us.", "請確認您得知我們的管道。", "请确认您了解我们的渠道。"],
  message: ["お問い合わせ内容を入力してください", "Enter your message.", "請填寫諮詢詳情。", "请填写咨询详情。"],
  long: ["入力が長すぎます。短くしてください。", "Please shorten this entry.", "輸入內容過長，請縮短。", "输入内容过长，请缩短。"],
  retry: ["短い時間に送信が続いています。時間をおいて再度お試しください。", "Too many attempts. Please wait and try again.", "送出次數過多，請稍候再試。", "提交次数过多，请稍后重试。"],
  conflict: ["入力内容が変わりました。内容を確認してもう一度送信してください。", "Your entries changed. Review them and try again.", "內容已變更，請確認後再送出。", "内容已更改，请确认后重新提交。"],
  failed: ["受付を確認できませんでした。時間をおいて再度お試しください。", "We could not confirm receipt. Please try again later.", "無法確認是否已受理，請稍後再試。", "无法确认是否已受理，请稍后重试。"],
} as const;
const index: Record<LangCode, number> = { ja: 0, en: 1, "zh-tw": 2, zh: 3 };

export function ownerContactHint(locale: LangCode) {
  return feedback.either[index[locale]];
}

export function contactFailure(locale: LangCode, status?: number) {
  const key = status === 429 ? "retry" : status === 409 ? "conflict" : status === 413 ? "long" : "failed";
  return feedback[key][index[locale]];
}

export function contactErrors(locale: LangCode, fields: Record<string, unknown>, values: Record<string, string>) {
  const result: Record<string, string> = {};
  const limits = { name: 200, email: 320, phone: 80, category: 40, source: 40, message: 12000 };
  for (const key of Object.keys(limits) as (keyof typeof limits)[]) {
    if (!fields[key]) continue;
    const text = values[key]?.trim() ?? "";
    const either = key === "email" && !text && values.category === "gh-owner";
    const code = text.length > limits[key] ? "long" : either ? "either"
      : key === "category" && text ? "unavailable" : key;
    result[key] = feedback[code][index[locale]];
  }
  return result;
}
