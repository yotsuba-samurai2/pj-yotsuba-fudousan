import type { LangCode } from "@/config/languages";

const prompt: Record<LangCode, string> = {
  ja: "日本の物件を台湾の取引先に紹介したい不動産会社の方へ",
  "zh-tw": "想向台灣合作夥伴介紹日本物件的房仲業者，請參閱台日合作窗口（日文）",
  zh: "希望向台湾合作伙伴介绍日本房产的中介公司，请查看日台合作窗口（日文）",
  en: "For real estate agencies introducing Japanese properties to partners in Taiwan (in Japanese)",
};

export function TaiwanPartnerLink({ locale }: { locale: LangCode }) {
  return (
    <aside className="my-8 border-t border-border pt-5 text-sm leading-7">
      <a className="font-medium text-primary-dark underline underline-offset-4"
        href="https://taiwan.luck428.com/#jp-partners" hrefLang="ja">
        {prompt[locale]}
      </a>
    </aside>
  );
}
