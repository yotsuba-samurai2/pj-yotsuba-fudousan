import type { LangCode } from "@/config/languages";

export const sources = [
  "https://fdlaw.com.tw/blog/japan-inheritance-taiwan-heirs/",
  "https://fdlaw.com.tw/blog/cross-border-inheritance-overseas-assets/",
] as const;

export const profile = {
  ja: {
    booking: "浦松丈二の資格と経歴を見る",
    title: "浦松丈二｜国際相続の行政書士・宅建士、元毎日新聞中国総局長",
    heading: "中華圏と日本をつなぐ国際相続の行政書士",
    intro: "四葉行政書士事務所の浦松丈二です。台湾など海外に住むご家族から、日本の預貯金や不動産の相続について、日本語・中国語で直接ご相談をお受けします。英語の初回案内には翻訳を使います。",
    process: "記者として34年間、資料を突き合わせてきました。たとえば日本の戸籍と台湾の戸籍謄本で人名の漢字が違う場合。原文の表記を残し、続柄や日付を並べ、提出先に何を確かめるかを整理します。",
    limit: "相続人の間で合意した内容に沿った書類作成をお手伝いします。紛争は弁護士、相続登記は司法書士、税務は税理士、不動産仲介は四葉不動産株式会社との個別契約です。",
    office: "四葉行政書士事務所", subject: "国際相続の書類準備", service: "相続書類の相談と費用", qa: "国際相続のQ&A", tw: "台湾からの相談準備",
    credit: "台湾の富達法律事務所が、日本側で書類の準備に協力する浦松と事務所を紹介しています。掲載記事は繁体字です。",
    articles: ["台湾在住者が日本の遺産を相続するとき", "海外の遺産と国境を越える相続"],
    note: "浦松丈二のnote（日本語）", evidence: "台湾での掲載記事",
  },
  "zh-tw": {
    booking: "查看浦松丈二的專業資格與經歷",
    title: "浦松丈二｜日台跨境繼承、日本行政書士與宅地建物取引士",
    heading: "用中文準備日本的跨境繼承文件",
    intro: "我是四葉行政書士事務所的浦松丈二。如果家人住在台灣，卻需要處理日本的存款或不動產繼承，您可以直接用中文跟我討論要準備哪些文件。",
    process: "我曾任《每日新聞》中國總局長，從事新聞工作34年。核對台日戶籍資料時，如果姓名用字不同，我會保留兩邊的原文，對照親屬關係和日期，再列出要向收件單位確認的事項。",
    limit: "我依繼承人已達成的共識協助製作文件。爭議、繼承登記與稅務，請分別與律師、司法書士及稅理士簽約。不動產仲介另與四葉不動産株式会社簽約。",
    office: "四葉行政書士事務所", subject: "跨境繼承文件準備", service: "繼承文件諮詢與費用", qa: "跨境繼承問答", tw: "在台灣準備諮詢",
    credit: "台灣富達法律事務所的兩篇文章，介紹浦松丈二與四葉行政書士事務所在日本協助準備文件的工作。",
    articles: ["台灣人繼承日本遺產怎麼辦？", "海外遺產如何繼承？"],
    note: "浦松丈二的 note（日文）", evidence: "台灣法律事務所的相關文章",
  },
  zh: {
    booking: "查看浦松丈二的专业资格与经历",
    title: "浦松丈二｜日本跨境继承文件、行政书士与宅地建物取引士",
    heading: "用中文梳理日本跨境继承所需的材料",
    intro: "我是四葉行政書士事務所的浦松丈二。家人居住在日本境外，需要办理日本存款或房产的继承手续时，可以直接用中文与我沟通。",
    process: "我曾任《每日新闻》中国总局长，有34年记者经历。比如，不同地区的户籍资料中姓名用字不一致时，我会先保留原文，核对亲属关系和日期，再列出需要向接收材料的机构确认的问题。",
    limit: "我根据继承人已经达成的共识协助起草文件。争议、继承登记、税务分别委托律师、司法书士和税理士。房产中介业务由四葉不動産株式会社另行签约。",
    office: "四葉行政書士事務所", subject: "跨境继承材料准备", service: "文件咨询与费用", qa: "跨境继承问答", tw: "涉及台湾的继承问答",
    credit: "台湾富达法律事务所的以下文章介绍了浦松丈二及事务所在日本协助准备文件的工作。原文为繁体中文。",
    articles: ["台湾居民继承日本遗产", "海外遗产与跨境继承"],
    note: "浦松丈二的 note（日文）", evidence: "台湾法律事务所的相关文章",
  },
  en: {
    booking: "View Joji Uramatsu’s qualifications and experience",
    title: "Joji Uramatsu | Cross-border inheritance documents in Japan",
    heading: "Inheritance paperwork in Japan for Chinese-speaking families",
    intro: "I’m Joji Uramatsu, a gyoseishoshi at Yotsuba Gyoseishoshi Office. If your family lives abroad and needs to deal with a bank account or property in Japan, you can speak with me directly in Chinese or Japanese. Initial guidance in English is available with translation support.",
    process: "I spent 34 years in journalism, including a posting as China bureau chief for the Mainichi Shimbun. When names differ between Japanese and Taiwanese family records, I keep both spellings, compare dates and relationships, and list questions for the institution receiving the documents.",
    limit: "I prepare documents reflecting agreements the heirs have already reached. Clients engage a lawyer for disputes, a judicial scrivener for registration and a tax accountant for tax matters separately. Property brokerage requires a separate contract with Yotsuba Real Estate.",
    office: "Yotsuba Gyoseishoshi Office", subject: "Cross-border inheritance documentation", service: "Document support and fees", qa: "Inheritance questions", tw: "Questions about Taiwan",
    credit: "The Taiwanese law firm FDLAW describes the support Joji Uramatsu and his office provide in preparing documents in Japan. Both articles are in Traditional Chinese.",
    articles: ["Inheriting assets in Japan from Taiwan", "Inheritance across borders"],
    note: "Joji’s articles on note (Japanese)", evidence: "Coverage by a Taiwanese law firm",
  },
} satisfies Record<LangCode, Record<string, string | string[]>>;

export function profilePaths(locale: LangCode) {
  const prefix = locale === "ja" ? "" : "/" + locale;
  return {
    samurai: "https://www.samurai.co.jp" + prefix + "/samurai/reserve/uramatsu-joji",
    qa: "https://japaninheritance.com/qa/" + locale + "/",
    tw: "https://japaninheritance.com/taiwan/" +
      (locale === "ja" ? "ja/" : locale === "zh-tw" ? "" : "qa/" + locale + "/"),
  };
}
