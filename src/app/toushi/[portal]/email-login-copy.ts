import type { InvestorLocale } from "@/lib/investor-locales";

const localized = {
  ja: { instruction: "四葉不動産にご登録いただいたメールアドレスを入力してください。確認コードをお送りします。", send:"確認コードを送る", sent:"登録済みのアドレスには確認コードが届きます。メールに記載された8桁の数字をご入力ください。", code:"確認コード（8桁）", failed:"コードを確認できませんでした。再入力するか、コードを取り直してください。", restart:"メールアドレスを入力し直す", subject:"四葉倶楽部 ログイン確認コード", mail:"四葉倶楽部の確認コードです。有効期限は10分です。心当たりがなければ破棄してください。" },
  en: { instruction:"Enter the email address you registered with Yotsuba Real Estate. We’ll send you a verification code.", send:"Send verification code", sent:"If your email is registered, you will receive an eight-digit verification code.", code:"Verification code (8 digits)", failed:"The code could not be verified. Try again or request a new one.", restart:"Enter email again", subject:"Yotsuba Club verification code", mail:"Your Yotsuba Club code is valid for 10 minutes. If you did not request it, ignore this email." },
  zh: { instruction:"请输入您在四叶不动产登记的电子邮箱。我们将发送验证码。", send:"发送验证码", sent:"如您的邮箱已登记，请输入邮件中的8位验证码。", code:"验证码（8位）", failed:"无法验证此验证码。请重新输入或重新获取验证码。", restart:"重新输入邮箱", subject:"四叶俱乐部登录验证码", mail:"这是四叶俱乐部的登录验证码，10分钟内有效。如非本人操作，请忽略此邮件。" },
  "zh-tw": { instruction:"請輸入您在四葉不動產登記的電子郵件地址，我們會寄送驗證碼。", send:"寄送驗證碼", sent:"若您的信箱已登記，請輸入信件中的8位數驗證碼。", code:"驗證碼（8位數）", failed:"無法驗證此驗證碼，請重新輸入或重新索取。", restart:"重新輸入電子郵件地址", subject:"四葉俱樂部登入驗證碼", mail:"這是四葉俱樂部的登入驗證碼，10分鐘內有效。若非您本人操作，請忽略此信。" },
};
export const emailLoginCopy = (locale:InvestorLocale) => localized[locale] ?? localized.ja;
