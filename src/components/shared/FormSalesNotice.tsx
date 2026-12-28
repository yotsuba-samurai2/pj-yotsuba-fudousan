import type { LangCode } from "@/config/languages";

const notices: Record<LangCode, string> = {
  ja: "お客様からの大切なご相談が埋もれないよう、営業・勧誘目的での送信はお断りしております。",
  en: "To help us respond to client enquiries, please do not use this form for sales pitches or promotions.",
  "zh-tw": "為避免漏看客戶的重要詢問，請勿使用此表單推銷商品或服務。",
  zh: "为避免遗漏客户的重要咨询，请勿使用此表单推销商品或服务。",
};

export function FormSalesNotice({ locale }: { locale: LangCode }) {
  return (
    <p data-nosnippet="" className="col-span-full border-l-2 border-primary pl-3 text-sm text-balance leading-relaxed text-text">
      {notices[locale]}
    </p>
  );
}
