import Link from "next/link";
import type { LangCode } from "@/config/languages";
import { isLocaleAllowed } from "@/lib/column-shared";
import { addLocalePrefix } from "@/lib/locale";
import { prisma } from "@/lib/prisma";

const taiwan = "taiwan-kika-souzoku-koseki";
const domestic = "gyoseishoshi-fudosan-betsubetsu-tanomu-to";
const facebook = "https://www.facebook.com/uramatsujoji/posts/pfbid0AGKES9p73cyKLNET5P7W3VMBbffJj3gZjjHCWsoTu95LnpTkNw5KERr7LptvxPRil";
const note = "https://note.com/luck428/n/ne59efd6b5926";
const link = "inline-flex min-h-11 items-center py-2 text-sm font-semibold text-primary-dark underline underline-offset-4";

const copy = {
  ja: {
    title: "四葉の相続相談と支援事例",
    tw: "台湾と日本の戸籍をどうつなぐ？",
    record: "四葉行政書士事務所は、台湾の手書きの戸籍とご家族の書き起こしを照合し、日本語訳の案を作成しました。日本の戸籍と照らし合わせ、本人の確認、親族関係、記録が途切れる期間に分けて整理した実例です。",
    readTw: "戸籍の照合と書類整理の実例を読む（繁体字）",
    jp: "実家の査定と相続書類の準備は並行できる？",
    house: "複数の実例を再構成した例です。相続人全員が合意した内容に沿って四葉行政書士事務所が遺産分割協議書の文案を整える間に、四葉不動産株式会社は実家の現況を確認し、査定の準備を進めます。",
    readJp: "文京区の実家を例に、役割分担を読む",
    terms: "相続書類の作成と不動産仲介は別契約・別料金です。事業者間で紹介料の授受はありません。",
    ask: "四葉行政書士事務所に相続書類を相談する",
    home: "四葉不動産に相続した家の活用・売却を相談する",
    meeting: "浦松丈二の発信｜日台相続の初回打ち合わせ（Facebook）",
    office: "行政書士登録と相続業務の紹介（note）",
  },
  "zh-tw": {
    title: "四葉如何協助家屬辦理繼承？",
    tw: "台灣和日本的戶籍怎麼銜接？",
    record: "四葉行政書士事務所逐頁核對台灣手寫戶籍與家屬打出的文字，準備日文譯稿，再比對日本戶籍。這個實例說明如何分別整理身分、親屬關係及仍缺紀錄的期間。",
    readTw: "看實例：歸化前後的戶籍怎麼比對",
    jp: "準備繼承文件時，可以先估房價嗎？",
    house: "以下綜合多個實例。四葉行政書士事務所依全體繼承人的共識草擬遺產分割協議書時，四葉不動産株式会社同步確認老屋現況，準備估價。",
    readJp: "以文京區的老家為例看分工（日文）",
    terms: "文件製作與不動產仲介分別簽約、各自收費，雙方不收付介紹費。",
    ask: "用繁體中文向四葉行政書士事務所詢問繼承文件",
    home: "向四葉不動産詢問房屋的運用或出售",
    meeting: "浦松丈二談台日繼承初次會面（Facebook，日文）",
    office: "行政書士登錄與繼承業務介紹（note，日文）",
  },
  zh: {
    title: "四叶如何协助家属办理继承？",
    tw: "台湾与日本的户籍怎么衔接？",
    record: "四葉行政書士事務所逐页核对台湾手写户籍和家属录入的文字，准备日文译稿，再与日本户籍比对。本例介绍如何分别梳理身份、亲属关系和缺少记录的时间段。",
    readTw: "阅读户籍核对实例（繁体中文）",
    jp: "准备继承文件时，可以先评估房价吗？",
    house: "以下综合了多个实例。四葉行政書士事務所按照全体继承人的共识起草遗产分割协议书时，四葉不動産株式会社同步确认房屋现状，准备估价。",
    readJp: "以文京区的房屋为例了解分工（日文）",
    terms: "文件制作与房地产中介分别签约、各自收费，双方不收付介绍费。",
    ask: "向四葉行政書士事務所咨询继承文件",
    home: "向四葉不動産咨询房屋利用或出售",
    meeting: "浦松丈二谈日台继承首次会面（Facebook，日文）",
    office: "行政书士注册与继承业务介绍（note，日文）",
  },
  en: {
    title: "How Yotsuba helps with inheritance in Japan",
    tw: "How do Taiwanese and Japanese family registers fit together?",
    record: "Yotsuba (四葉行政書士事務所) checked a family’s transcription against handwritten Taiwanese records and drafted a Japanese translation. We compared the records with the Japanese register to separate evidence of identity and kinship from gaps in the timeline.",
    readTw: "Read the document review case (Traditional Chinese)",
    jp: "Can a home appraisal start while paperwork is underway?",
    house: "In this composite example, 四葉行政書士事務所 drafts an estate division agreement based on all heirs’ instructions. In parallel, Yotsuba Real Estate checks the home’s condition and prepares for an appraisal.",
    readJp: "See who does what for a home in Bunkyo (Japanese)",
    terms: "Document preparation and real estate brokerage have separate contracts and fees. No referral fees are exchanged.",
    ask: "Ask 四葉行政書士事務所 about inheritance documents",
    home: "Ask Yotsuba Real Estate about using or selling an inherited home",
    meeting: "Joji Uramatsu on a first Japan–Taiwan inheritance meeting (Facebook, Japanese)",
    office: "Professional registration and inheritance services (note, Japanese)",
  },
} as const;

export async function InheritanceExamples({ locale, documentActions }: { locale: LangCode; documentActions?: React.ReactNode }) {
  const c = copy[locale];
  // Only load publication metadata. Suppress an example if its source is unavailable.
  const rows = await prisma.column.findMany({
    where: { business: "legal", status: "published", slug: { in: [taiwan, domestic] } },
    select: { slug: true, locales: true },
  }).catch(() => []);
  const visible = (slug: string, lang: LangCode) => rows.some((row) =>
    row.slug === slug && isLocaleAllowed({ locales: row.locales as LangCode[] }, lang));
  const examples = [
    { slug: taiwan, lang: "zh-tw", title: c.tw, text: c.record, label: c.readTw },
    { slug: domestic, lang: "ja", title: c.jp, text: c.house, label: c.readJp },
  ] as const;
  return (
    <section id="inheritance-examples" aria-labelledby="inheritance-examples-title" className="mt-8 scroll-mt-28 rounded-2xl border border-primary/20 bg-surface p-5 sm:p-7">
      <h2 id="inheritance-examples-title" className="font-serif text-2xl font-bold">{c.title}</h2>
      {examples.map(({ slug, lang, title, text, label }) => visible(slug, lang) && (
        <div key={slug} className="mt-5 border-t border-border pt-4">
          <h3 className="font-bold">{title}</h3>
          <p className="mt-2 text-sm leading-7">{text}</p>
          <Link className={link} href={addLocalePrefix("/legal/column/" + slug, lang)} hrefLang={lang} prefetch={false}>{label} →</Link>
          {slug === taiwan && documentActions}
        </div>
      ))}
      <p className="mt-3 text-sm leading-6 text-text-muted">{c.terms}</p>
      {documentActions && !visible(taiwan, "zh-tw") && documentActions}
      {!documentActions && <div className="mt-2 flex flex-col items-start">
        <Link className={link} href={addLocalePrefix("/legal/contact?intent=souzoku-legal", locale)}>{c.ask} →</Link>
        <Link className={link} href={addLocalePrefix("/contact?intent=souzoku", locale)}>{c.home} →</Link>
      </div>}
      <div className="mt-3 flex flex-wrap gap-x-5 border-t border-border pt-2">
        <a className={link} href={facebook} hrefLang="ja" rel="noreferrer">{c.meeting} ↗</a>
        <a className={link} href={note} hrefLang="ja" rel="noreferrer">{c.office} ↗</a>
      </div>
    </section>
  );
}
