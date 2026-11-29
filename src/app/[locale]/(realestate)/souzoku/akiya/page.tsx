// 空き家所有者の賃貸・売却・管理の相談窓口。URLと4ロケールを維持。
import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { LangCode } from "@/config/languages";
import Link from "next/link";
import Image from "next/image";
import { AkiyaOwnerContact } from "@/components/shared/AkiyaOwnerContact";
import { TelLink } from "@/components/shared/TelLink";
import { LineLink } from "@/components/shared/LineLink";
import { OFFICE } from "@/lib/shared/office-public";
import { AKIYA_RENTAL, AKIYA_MLIT_SOURCE, AKIYA_TAX_SOURCE } from "@/lib/shared/akiya-rental-copy";
import { buildPageMetadata, BCP47_BY_LOCALE } from "@/lib/seo";
import { getRequestLocale } from "@/lib/getRequestLocale";
import { addLocalePrefix } from "@/lib/locale";
import { RealestateServicePage, ReH2 } from "@/components/shared/RealestateServicePage";
import { CannotHandle } from "@/components/shared/CannotHandle";
import { Faq, type FaqItem } from "@/components/shared/Faq";
import { pickFaqJa } from "@/data/faqJa";


/** 本ページを公開するロケール（hreflang・sitemap と一致させる） */
const PAGE_LOCALES: LangCode[] = ["ja", "en", "zh-tw", "zh"];
const BUNKYO_AKIYA_SOURCE = "https://www.city.bunkyo.lg.jp/b032/p007802.html";

// FAQPage（ja）＝faqJa（B-3の空き家分野5問）を参照
const JA_FAQ_QUESTIONS = [
  ...AKIYA_RENTAL.ja.faq.map((item) => item.q),
  "空き家を放置するとどうなりますか？",
  "相続した空き家の売却で「3,000万円特別控除」は使えますか？",
  "遠方に住んでいても空き家を売却できますか？",
  "再建築不可の物件でも売れますか？",
  "相続した空き家をグループホームに使えますか？",
];

type TitleBody = { title: string; body: string };

type Copy = {
  crumbs: { home: string; souzoku: string; current: string };
  serviceName: string;
  heroAlt: string;
  internalLinks: { href: string; label: string; noLocalePrefix?: boolean }[];
  relatedAria: string;
  relatedHeading: string;
  authorAlt: string;
  authorLabel: string;
  /** §1 放置のリスク。note＝専門家・自治体への誘導（全ロケール必須） */
  s1: { h2: string; p2: string; note: string };
  /** §2 片付け前に使う賃貸・売却比較。管理は保留時の選択肢として残す。 */
  s2: {
    h2: string;
    p: string;
    caption: string;
    item: string;
    columns: [rent: string, sale: string];
    rows: [topic: string, rent: string, sale: string][];
    manage: TitleBody;
    note: string;
    municipal: string;
  };
  s3: { h2: string; p1: string; p2: string };
  s4: { h2: string; p1: string; p2: string };
  s6: {
    h2: string;
    p: string;
    steps: TitleBody[];
    closingLink: string;
    closingPost: string;
  };
  faqHeading: string;
  faqAria: string;
  /** ja は pickFaqJa、他言語は当ページの翻訳を利用する。 */
  faq?: FaqItem[];
};

const COPY: Record<LangCode, Copy> = {
  ja: {
    crumbs: { home: "ホーム", souzoku: "相続不動産", current: "空き家" },
    serviceName: "文京区の空き家の賃貸・売却・管理の相談",
    heroAlt: "文京区の住宅街の一戸建て（空き家のイメージ）",
    internalLinks: [
      // 2026-07-27：エリア別ページ（レーンB）。ja本文のみ＝町名ページはja先行公開のため他ロケールは対象外。
      // 2本目以降が出たら「エリア別のご相談」の独立ブロックへ切り出す（仕様書§3-3）。
      { href: "/souzoku/akiya/koishikawa", label: "小石川の空き家" },
      { href: "/souzoku", label: "文京区で不動産を相続したら｜完全ガイド" },
      { href: "/souzoku/nagare", label: "売却までの流れ" },
      // 2026-09-05 月次点検（NEW-SALE-1）：契約後の手続・書類・費用の時期は /nagare（ja先行・上の /souzoku/nagare とは役割が別）。
      { href: "/nagare", label: "ご依頼から引渡しまでの流れ（書類・費用の時期）" },
      { href: "/toushi/group-home", label: "グループホームに使える物件探し" },
      // 2026-09-23：売りにくい土地・建物の出口相談（/wakeari 配下・ja先行公開）。ja本文のみ追加（指示書 v2.0 7-1）。
      { href: "/wakeari/saikenchiku-fuka", label: "再建築不可の空き家の出口" },
      { href: "/wakeari/kyosho", label: "狭小地・旗竿地の出口" },
      { href: "/global/chinese", label: "華人・中国語圏のお客様へ" },
      { href: "/ryokin", label: "料金のご案内" },
      { href: "/contact", label: "お問い合わせ" },
    ],
    relatedAria: "関連リンク",
    relatedHeading: "このページの関連リンク",
    authorAlt: "四葉不動産株式会社 代表取締役 浦松丈二",
    authorLabel: "この記事の著者",
    s1: {
      h2: "空き家を放置した場合の制度上のリスク",
      p2: "これは罰則ではなく、住宅が建つ土地への軽減措置が適用されなくなるという税制上の仕組みです。建物の老朽化や近隣への影響が進む前に、管理・活用・売却のいずれかへ動き始めることが、負担を抑える現実的な備えになります。",
      note: "※指定・課税の詳細は文京区および税理士にご確認ください。",
    },
    s2: {
      h2: "片付ける前に、貸す場合と売る場合を比較",
      p: "家財が残っていてもご相談いただけます。ただし、相談できることと、荷物を残したまま引き渡せることは別です。建物・設備の状態を見たうえで、残す物と引き渡しの条件を借主または買主と確認します。",
      caption: "ご家族で使える賃貸・売却の比較シート",
      item: "比べる項目",
      columns: ["貸す場合", "売る場合"],
      rows: [
        ["家財と引き渡し", "借主が使う設備と、貸主が搬出・保管する物を分ける。", "買主が引き受ける物と売主が搬出する物を分け、担当と期限を決める。"],
        ["先にかかる費用", "安全に使うための点検・修繕や、募集準備にかかる費用。", "片付け・測量・建物調査などの要否。行う場合の費用と負担する人。"],
        ["手元に残る金額", "想定家賃に空室期間を織り込み、管理費や維持費などを引いた収支。", "売却代金から仲介手数料や合意した作業費などを引いた受取額の目安。"],
        ["時期と家族の予定", "募集・引き渡しの時期。家族が戻る可能性を踏まえた契約期間。", "売り出し・決済・引き渡しの時期。家族が家財を引き取る期限。"],
      ],
      manage: {
        title: "すぐに決めない場合",
        body: "当面は管理を続けることも選べます。鍵を持つ人、見回る人、次に家族で話す時期だけ先に決めておきます。",
      },
      note: "金額は税引前の目安です。賃貸・売却の成立や価格、日程をお約束するものではありません。個別の税務は税理士にご確認ください。",
      municipal: "文京区の空き家相談窓口（区公式）",
    },
    s3: {
      h2: "相続空き家の「3,000万円特別控除」という制度",
      p1: "相続した空き家を売却したとき、譲渡所得から最大3,000万円を控除できる特例（被相続人の居住用財産（空き家）に係る譲渡所得の特別控除）が設けられています。相続空き家の売却を検討する際に、知っておきたい制度の一つです。",
      p2: "ただし、適用には建物・期間・売却条件などの要件があり、使えるかどうかの判断は税務の専門領域です。適用要件の判断は税理士にご確認ください。当社は税理士のご紹介と、売却そのもののサポートを承ります。",
    },
    s4: {
      h2: "条件の難しい空き家もご相談ください",
      p1: "「再建築不可と言われた」「借地権付きで売れるか分からない」「共有名義で話が進まない」——条件の難しい空き家も、あきらめる前にご相談ください。",
      p2: "再建築の可否や活用の選択肢は、接道の状況や隣地との関係など個別の事情により異なるため、まず現状の確認から始めます。借地権付きの物件は地主の方との関係整理が、共有名義の物件は共有者間の合意形成が、それぞれ進め方の鍵になります。売却の可否や条件をお約束するものではありませんが、条件が難しい物件こそ、進め方のご提案が価値を持ちます。",
    },
    s6: {
      h2: "遠方にお住まいでも——オンラインと郵送で進める売却",
      p: "相続した空き家が文京区にあり、ご自身は遠方や海外にお住まい——そうしたケースでも、売却は進められます。おおまかな流れは次のとおりです。",
      steps: [
        {
          title: "オンライン相談",
          body: "ご相談はオンラインや電話・LINEで進められます。現地の確認は当社が対応します。",
        },
        {
          title: "郵送での書類手続き",
          body: "契約や手続きに必要な書類は郵送でやり取りできます。必要書類やお立ち会いの要否は個別の事情により異なりますので、状況を伺ったうえでご案内します。",
        },
        {
          title: "売却",
          body: "査定から引き渡しまで、文京区の地元会社として伴走します。",
        },
      ],
      closingLink: "華人・中国語圏のお客様向けのご案内",
      closingPost: "もご覧ください。",
    },
    faqHeading: "よくある質問",
    faqAria: "よくあるご質問",
  },

  en: {
    crumbs: { home: "Home", souzoku: "Inherited Real Estate", current: "Vacant Houses" },
    serviceName: "Vacant home rental, sale and management enquiries in Bunkyo",
    heroAlt: "A detached house in a residential neighborhood of Bunkyo (image of a vacant house)",
    internalLinks: [
      { href: "/souzoku", label: "Inheriting Real Estate in Bunkyo | Complete Guide" },
      { href: "/souzoku/nagare", label: "The Process Up to Sale" },
      { href: "/toushi/group-home", label: "Finding a Property Usable for a Group Home" },
      { href: "/global/chinese", label: "For Chinese-Speaking Customers" },
      { href: "/ryokin", label: "Fee Information" },
      { href: "/contact", label: "Contact Us" },
    ],
    relatedAria: "Related links",
    relatedHeading: "Related links on this page",
    authorAlt: "Joji Uramatsu, Representative Director of Yotsuba Real Estate Co., Ltd.",
    authorLabel: "About the author",
    s1: {
      h2: "Risks Under the System When a Vacant House Is Left Unattended",
      p2: "This is not a penalty; it is a tax mechanism whereby the reduction measure applied to land on which a home stands ceases to apply. Beginning to move toward one of management, use, or sale—before the building deteriorates or the impact on the neighborhood grows—is a realistic preparation for keeping the burden down.",
      note: "*Please confirm the details of designation and taxation with Bunkyo City and a Tax Accountant (税理士).",
    },
    s2: {
      h2: "Compare renting and selling before clearing out the home",
      p: "You can start the conversation while belongings are still there. That does not automatically mean items can stay at handover. Once the building and fixtures have been checked, agree on what stays and on the terms of handover with the tenant or buyer.",
      caption: "Rent-or-sell comparison sheet for your family",
      item: "What to compare",
      columns: ["Renting", "Selling"],
      rows: [
        ["Belongings and handover", "List fixtures the tenant can use and items the owner will remove or store.", "List items the buyer accepts and those the seller will remove. Agree on who does what and by when."],
        ["Upfront costs", "Checks and repairs for safe use, plus the cost of preparing to list the home.", "Whether clearance, a land survey or a building inspection is needed, what each would cost and who would pay."],
        ["What you receive", "Estimated rent after allowing for vacancies, management fees and upkeep.", "Estimated sale proceeds after brokerage fees and agreed costs."],
        ["Timing and family plans", "When to list and hand over. Consider how long to rent it out if the family may need it back.", "When to list, close and hand over. Set a deadline for the family to collect any belongings."],
      ],
      manage: {
        title: "If you are not ready to decide",
        body: "You can keep managing the home for now. Agree who holds the keys, who checks the property, and when the family will next review the options.",
      },
      note: "Amounts are estimates before tax. We do not guarantee a rental or sale, the price or the timing. Ask a tax accountant about your circumstances.",
      municipal: "Bunkyo City’s vacant-home advice service (Japanese)",
    },
    s3: {
      h2: "The 'Special Deduction of Up to 30 Million Yen' for Inherited Vacant Houses",
      p1: "When you sell an inherited vacant house, there is a special provision (the special deduction for capital gains on a residence (vacant house) of the decedent, 被相続人の居住用財産（空き家）に係る譲渡所得の特別控除) that allows up to 30 million yen to be deducted from the capital gains. It is one of the systems worth knowing about when considering the sale of an inherited vacant house.",
      p2: "However, its application is subject to requirements concerning the building, the time period, the conditions of sale, and so on, and judging whether it can be used is the specialized domain of tax matters. For a judgment on the eligibility requirements, please consult a Tax Accountant (税理士). We provide referrals to partner Tax Accountants and support for the sale itself.",
    },
    s4: {
      h2: "Please Also Consult Us About Vacant Houses with Difficult Conditions",
      p1: "'I was told it cannot be rebuilt,' 'It comes with leasehold rights, and I'm not sure whether it can be sold,' 'It's under joint ownership, and things aren't moving forward'—even for a vacant house with difficult conditions, please consult us before giving up.",
      p2: "Whether rebuilding is possible and what options exist for use differ according to individual circumstances, such as the road-frontage situation and the relationship with adjacent land, so we begin by checking the current state. For a property with leasehold rights, sorting out the relationship with the landowner is key to how to proceed; for a jointly owned property, reaching agreement among the co-owners is. While we do not promise whether a sale is possible or on what terms, it is precisely for properties with difficult conditions that a proposal on how to proceed holds value.",
    },
    s6: {
      h2: "Even If You Live Far Away—A Sale Conducted Online and by Mail",
      p: "The inherited vacant house is in Bunkyo, while you live far away or overseas—even in such cases, the sale can proceed. The general flow is as follows.",
      steps: [
        {
          title: "Online consultation",
          body: "Consultations can proceed online or by phone or LINE. We handle the on-site checks.",
        },
        {
          title: "Document procedures by mail",
          body: "The documents needed for the contract and procedures can be exchanged by mail. Because the required documents and whether your attendance is needed differ according to individual circumstances, we will explain after hearing about your situation.",
        },
        {
          title: "Sale",
          body: "From appraisal to handover, we accompany you as a local company in Bunkyo.",
        },
      ],
      closingLink: "the information for Chinese-speaking customers",
      closingPost: ".",
    },
    faqHeading: "Frequently Asked Questions",
    faqAria: "Frequently asked questions",
    faq: [
      {
        q: "What happens if a vacant house is left unattended?",
        a: AKIYA_RENTAL.en.tax,
        links: [{ href: "/en/souzoku", label: "Consulting about inherited real estate, including vacant houses" }],
      },
      {
        q: "Can the 'Special Deduction of Up to 30 Million Yen' be used when selling an inherited vacant house?",
        a: "There is a system providing a special deduction of up to 30 million yen for the capital gains on an inherited vacant house. However, its application is subject to requirements, and judging whether it can be used is the specialized domain of tax matters, so please consult a Tax Accountant (税理士). We provide referrals to partner Tax Accountants and support for the sale itself.",
        links: [{ href: "/en/souzoku", label: "Consulting about the sale of inherited real estate" }],
      },
      {
        q: "Can I sell a vacant house even if I live far away?",
        a: "Yes. Consultations can proceed online or by phone or LINE, and we handle the on-site checks. The documents needed for the procedures and whether your attendance is required differ according to individual circumstances, so we will explain after hearing about your situation. We also handle consultations from those living overseas.",
        links: [{ href: "/en/souzoku/nagare", label: "The process up to sale" }],
      },
      {
        q: "Can a property that cannot be rebuilt still be sold?",
        a: "It may be possible to sell it. Whether rebuilding is possible and what options exist for use differ according to individual circumstances, such as the road-frontage situation and the relationship with adjacent land, so we begin by checking the current state. It is precisely for properties with difficult conditions that a proposal on how to proceed holds value, so please consult us before giving up.",
        links: [{ href: "/en/souzoku", label: "Consulting about inherited real estate" }],
      },
      {
        q: "Can an inherited vacant house be used for a group home?",
        a: "It may be one of the options for use. However, checks related to the designation standards for disability-welfare services are required—such as the zoning district, the floor area of the rooms, and fire-safety equipment—and the standards differ by municipality and type of business. We take on consultations about using a property on the premise of confirming the standards.",
        links: [{ href: "/en/toushi/group-home", label: "Finding a property usable for a group home" }],
      },
    ],
  },

  "zh-tw": {
    crumbs: { home: "首頁", souzoku: "繼承不動產", current: "空屋" },
    serviceName: "文京區空屋的出租、出售與管理諮詢",
    heroAlt: "文京區住宅區的獨棟住宅（空屋的示意圖）",
    internalLinks: [
      { href: "/souzoku", label: "在文京區繼承不動產｜完整指南" },
      { href: "/souzoku/nagare", label: "到出售為止的流程" },
      { href: "/toushi/group-home", label: "尋找可作為團體家屋使用的物件" },
      { href: "/global/chinese", label: "給華人・中文圈客戶的說明" },
      // C-6-3 で /zh-tw/ryokin を公開＝繁体字版へリンクする（日本語版固定と「（日文）」注記を解除）。
      { href: "/ryokin", label: "費用說明" },
      { href: "/contact", label: "聯絡我們" },
    ],
    relatedAria: "相關連結",
    relatedHeading: "本頁的相關連結",
    authorAlt: "四葉不動産株式会社 代表取締役 浦松丈二",
    authorLabel: "本文作者",
    s1: {
      h2: "空屋放置不管時，制度上的風險",
      p2: "這並非罰則，而是「建有住宅的土地」所適用的減輕措施不再適用，屬於稅制上的機制。在建物老朽化或對鄰近的影響擴大之前，往管理・活用・出售其中一個方向開始行動，是抑制負擔的現實準備。",
      note: "※指定與課稅的詳細內容，請向文京區公所及稅理士（日本的稅務專業資格）確認。",
    },
    s2: {
      h2: "清理前先比較出租與出售",
      p: "屋內還有物品，也可先諮詢。但可以諮詢，不代表交屋時一定能把物品留下。確認房屋和設備的狀況後，再與承租人或買方確認哪些物品可保留，以及交屋條件。",
      caption: "供家人討論的出租與出售比較表",
      item: "比較項目",
      columns: ["出租", "出售"],
      rows: [
        ["屋內物品與交屋", "列出供承租人使用的設備，以及由屋主搬走或另外保管的物品。", "列出買方願意接收與賣方須搬走的物品，確認負責人及期限。"],
        ["前期費用", "為了安全使用所需的檢查、修繕，以及招租準備的費用。", "是否需要清運、土地測量或建物檢查。若需辦理，確認費用及由誰負擔。"],
        ["實際可收到多少", "將空置期納入考量，從預估租金扣除管理費及維護費等支出。", "從預估售價扣除仲介費及雙方約定的作業費，作為實收金額的參考。"],
        ["時程與家人的計畫", "何時招租、何時交屋。若家人日後可能搬回來，一併考量租期。", "何時刊登、結清款項及交屋，以及家人領回物品的期限。"],
      ],
      manage: {
        title: "還沒決定時",
        body: "可以先繼續管理房屋。確認誰保管鑰匙、誰定期查看，以及家人何時再討論。",
      },
      note: "金額為稅前估算，不保證成交、價格或日期。個別稅務問題請向日本的稅理士確認。",
      municipal: "文京區公所的空屋諮詢窗口（日文）",
    },
    s3: {
      h2: "繼承空屋的「3,000萬日圓特別扣除」這項制度",
      p1: "出售繼承而來的空屋時，設有可從讓渡所得中最多扣除3,000萬日圓的特例（日本語：被相続人の居住用財産（空き家）に係る譲渡所得の特別控除）。這是在考慮出售繼承空屋時，值得先了解的日本制度之一。",
      p2: "不過，適用上有建物、期間、出售條件等要件，能否使用的判斷屬於稅務的專門領域。適用要件的判斷請向稅理士（日本的稅務專業資格）確認。本公司承接稅理士的介紹，以及出售本身的支援。",
    },
    s4: {
      h2: "條件困難的空屋也歡迎諮詢",
      p1: "「被告知再建築不可」「附有借地權，不知道能不能賣」「因為是共有名義，事情談不下去」——條件困難的空屋，在放棄之前請先諮詢。",
      p2: "能否再建築以及活用的選項，會因面臨道路的狀況、與鄰地的關係等個別情事而有所不同，因此先從確認現狀開始。附借地權的物件，與地主之間關係的整理是關鍵；共有名義的物件，則是共有人之間的合意形成是進行的關鍵。雖然本公司無法保證出售的可否或條件，但正因為是條件困難的物件，關於進行方式的提案才更有價值。",
    },
    s6: {
      h2: "即使住在遠方——透過線上與郵寄進行的出售",
      p: "繼承的空屋位於文京區，而自己住在遠方或海外——這樣的情況也能推進出售。大致的流程如下。",
      steps: [
        {
          title: "線上諮詢",
          body: "諮詢可透過線上或電話・LINE進行。當地的確認由本公司對應。",
        },
        {
          title: "以郵寄進行的文件手續",
          body: "契約與手續所需的文件可透過郵寄往來。所需文件以及是否需要親自到場，會因個別情事而有所不同，我們會在了解您的狀況後再為您說明。",
        },
        {
          title: "出售",
          body: "從估價到交屋，作為文京區的在地公司全程陪伴。",
        },
      ],
      closingLink: "給華人・中文圈客戶的說明",
      closingPost: "。",
    },
    faqHeading: "常見問題",
    faqAria: "常見問題",
    faq: [
      {
        q: "空屋放置不管會發生什麼事？",
        a: AKIYA_RENTAL["zh-tw"].tax,
        links: [{ href: "/zh-tw/souzoku", label: "包含空屋在內的繼承不動產諮詢" }],
      },
      {
        q: "繼承的空屋出售時，可以使用「3,000萬日圓特別扣除」嗎？",
        a: "針對繼承空屋的讓渡所得，設有3,000萬日圓特別扣除的制度。不過適用上有要件，能否使用的判斷屬於稅務的專門領域，請向稅理士（日本的稅務專業資格）確認。本公司承接稅理士的介紹，以及出售本身的支援。",
        links: [{ href: "/zh-tw/souzoku", label: "繼承不動產的出售諮詢" }],
      },
      {
        q: "住在遠方也能出售空屋嗎？",
        a: "可以。諮詢可透過線上或電話・LINE進行，當地的確認由本公司對應。手續所需的文件以及是否需要親自到場，會因個別情事而有所不同，我們會在了解您的狀況後再為您說明。也接受居住海外者的諮詢。",
        links: [{ href: "/zh-tw/souzoku/nagare", label: "到出售為止的流程" }],
      },
      {
        q: "再建築不可的物件也賣得掉嗎？",
        a: "有可能出售。能否再建築以及活用的選項，會因面臨道路的狀況、與鄰地的關係等個別情事而有所不同，因此先從確認現狀開始。正因為是條件困難的物件，關於進行方式的提案才更有價值，請在放棄之前先諮詢。",
        links: [{ href: "/zh-tw/souzoku", label: "繼承不動產的諮詢" }],
      },
      {
        q: "繼承的空屋可以作為團體家屋使用嗎？",
        a: "有可能成為活用的選項之一。不過，需要確認用途地域、居室面積、消防設備等與身心障礙福祉服務指定基準相關的事項，且基準會因自治體與事業類型而有所不同。本公司承接以基準確認為前提的物件活用諮詢。",
        links: [{ href: "/zh-tw/toushi/group-home", label: "尋找可作為團體家屋使用的物件" }],
      },
    ],
  },

  zh: {
    crumbs: { home: "首页", souzoku: "继承不动产", current: "空屋" },
    serviceName: "文京区空置房的出租、出售和管理咨询",
    heroAlt: "文京区住宅区的独栋住宅（空屋的示意图）",
    internalLinks: [
      { href: "/souzoku", label: "在文京区继承不动产｜完整指南" },
      { href: "/souzoku/nagare", label: "到出售为止的流程" },
      { href: "/toushi/group-home", label: "寻找可作为团体家屋使用的房屋" },
      { href: "/global/chinese", label: "给华人・中文圈客户的说明" },
      // C-6-3 で /zh/ryokin を公開＝簡体字版へリンクする（日本語版固定と「（日文）」注記を解除）。
      { href: "/ryokin", label: "费用说明" },
      { href: "/contact", label: "联系我们" },
    ],
    relatedAria: "相关链接",
    relatedHeading: "本页的相关链接",
    authorAlt: "四葉不動産株式会社 代表取締役 浦松丈二",
    authorLabel: "本文作者",
    s1: {
      h2: "空屋放置不管时，制度上的风险",
      p2: "这并非罚则，而是“建有住宅的土地”所适用的减轻措施不再适用，属于税制上的机制。在建筑物老朽化或对邻近的影响扩大之前，往管理・活用・出售其中一个方向开始行动，是抑制负担的现实准备。",
      note: "※指定与课税的详细内容，请向文京区政府及税理士（日本的税务专业资格）确认。",
    },
    s2: {
      h2: "清理前先比较出租和出售",
      p: "屋内还有物品，可以先咨询。但能咨询并不意味着交房时一定能留下物品。查看房屋和设备状况后，再和承租人或买方确认可以保留哪些物品，以及交房条件。",
      caption: "供家人讨论的出租与出售对照表",
      item: "比较项目",
      columns: ["出租", "出售"],
      rows: [
        ["屋内物品与交房", "列出供租客使用的设备，以及由业主搬走或另行保管的物品。", "列出买方接收的物品和卖方搬走的物品，明确负责人和期限。"],
        ["前期费用", "安全使用所需的检查、维修，以及招租准备的费用。", "是否需要清运、土地测量或房屋检查。如需办理，明确费用及承担方。"],
        ["预计到手金额", "考虑空置期，从预计租金中扣除管理费和维护费等开支。", "从预计售价中扣除中介费和约定的作业费等，作为到手金额的参考。"],
        ["时间和家庭安排", "何时招租、交房。如果家人以后可能搬回来，也要考虑租期。", "何时挂牌、结算和交房，以及家人取走物品的期限。"],
      ],
      manage: {
        title: "暂时不决定时",
        body: "可以先继续管理房屋。确定谁保管钥匙、谁查看房屋，以及家人何时再讨论。",
      },
      note: "金额是税前估算，不保证租售成交、价格或时间。具体税务请向日本的税理士确认。",
      municipal: "文京区政府的空置房咨询窗口（日语）",
    },
    s3: {
      h2: "继承空屋的“3,000万日元特别扣除”这项制度",
      p1: "出售继承而来的空屋时，设有可从转让所得中最多扣除3,000万日元的特例（日本語：被相続人の居住用財産（空き家）に係る譲渡所得の特別控除）。这是在考虑出售继承空屋时，值得先了解的日本制度之一。",
      p2: "不过，适用上有建筑物、期间、出售条件等要件，能否使用的判断属于税务的专门领域。适用要件的判断请向税理士（日本的税务专业资格）确认。本公司承接税理士的介绍，以及出售本身的支援。",
    },
    s4: {
      h2: "条件困难的空屋也欢迎咨询",
      p1: "“被告知再建筑不可”“附有借地权，不知道能不能卖”“因为是共有名义，事情谈不下去”——条件困难的空屋，在放弃之前请先咨询。",
      p2: "能否再建筑以及活用的选项，会因面临道路的状况、与邻地的关系等个别情事而有所不同，因此先从确认现状开始。附借地权的房屋，与地主之间关系的整理是关键；共有名义的房屋，则是共有人之间的合意形成是推进的关键。虽然本公司无法保证出售的可否或条件，但正因为是条件困难的房屋，关于推进方式的提案才更有价值。",
    },
    s6: {
      h2: "即使住在远方——通过线上与邮寄进行的出售",
      p: "继承的空屋位于文京区，而自己住在远方或海外——这样的情况也能推进出售。大致的流程如下。",
      steps: [
        {
          title: "线上咨询",
          body: "咨询可通过线上或电话・LINE进行。当地的确认由本公司对应。",
        },
        {
          title: "以邮寄进行的文件手续",
          body: "合同与手续所需的文件可通过邮寄往来。所需文件以及是否需要亲自到场，会因个别情事而有所不同，我们会在了解您的状况后再为您说明。",
        },
        {
          title: "出售",
          body: "从估价到交房，作为文京区的本地公司全程陪伴。",
        },
      ],
      closingLink: "给华人・中文圈客户的说明",
      closingPost: "。",
    },
    faqHeading: "常见问题",
    faqAria: "常见问题",
    faq: [
      {
        q: "空屋放置不管会发生什么事？",
        a: AKIYA_RENTAL.zh.tax,
        links: [{ href: "/zh/souzoku", label: "包含空屋在内的继承不动产咨询" }],
      },
      {
        q: "继承的空屋出售时，可以使用“3,000万日元特别扣除”吗？",
        a: "针对继承空屋的转让所得，设有3,000万日元特别扣除的制度。不过适用上有要件，能否使用的判断属于税务的专门领域，请向税理士（日本的税务专业资格）确认。本公司承接税理士的介绍，以及出售本身的支援。",
        links: [{ href: "/zh/souzoku", label: "继承不动产的出售咨询" }],
      },
      {
        q: "住在远方也能出售空屋吗？",
        a: "可以。咨询可通过线上或电话・LINE进行，当地的确认由本公司对应。手续所需的文件以及是否需要亲自到场，会因个别情事而有所不同，我们会在了解您的状况后再为您说明。也接受居住海外者的咨询。",
        links: [{ href: "/zh/souzoku/nagare", label: "到出售为止的流程" }],
      },
      {
        q: "再建筑不可的房屋也卖得掉吗？",
        a: "有可能出售。能否再建筑以及活用的选项，会因面临道路的状况、与邻地的关系等个别情事而有所不同，因此先从确认现状开始。正因为是条件困难的房屋，关于推进方式的提案才更有价值，请在放弃之前先咨询。",
        links: [{ href: "/zh/souzoku", label: "继承不动产的咨询" }],
      },
      {
        q: "继承的空屋可以作为团体家屋使用吗？",
        a: "有可能成为活用的选项之一。不过，需要确认用途地域、居室面积、消防设备等与残障福祉服务指定标准相关的事项，且标准会因自治体与事业类型而有所不同。本公司承接以标准确认为前提的房屋活用咨询。",
        links: [{ href: "/zh/toushi/group-home", label: "寻找可作为团体家屋使用的房屋" }],
      },
    ],
  },
};

/** COPY 未定義ロケール（en）は ja にフォールバックする */
function pickCopy(locale: LangCode): Copy {
  return COPY[locale];
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const rental = AKIYA_RENTAL[locale];
  return buildPageMetadata({
    businessKey: "realestate",
    title: rental.title,
    description: rental.description,
    path: "/souzoku/akiya",
    locale,
    absoluteTitle: true,
    availableLocales: PAGE_LOCALES,
  });
}

export default async function Page() {
  const locale = await getRequestLocale();
  const c = pickCopy(locale);
  const rental = AKIYA_RENTAL[locale];
  const contactHref = addLocalePrefix("/contact", locale) + "?intent=akiya";
  // ja は faqJa 参照（文字列コピー禁止＝表記ゆれ防止）。zh-tw/zh は COPY 側（faqJa の対象外）。
  // 2026-07-21：faqJa 側のakiya設問リンクは本ページ（/souzoku/akiya）を指すよう更新済み（/faq からの内部リンク強化のため）。
  // 本ページ自身がその設問を表示する際は自己参照リンクになるため、当ページ分のみ除外する（q/aの文言・JSON-LDには影響しない＝linksは表示のみ）。
  const rawFaqItems: FaqItem[] = c.faq ? [...rental.faq, ...c.faq] : pickFaqJa(JA_FAQ_QUESTIONS);
  const faqItems: FaqItem[] = rawFaqItems.map((item) => ({
    ...item,
    links: item.links?.filter((l) => l.href !== "/souzoku/akiya"),
  }));

  return (
    <RealestateServicePage
      path="/souzoku/akiya"
      answerBlock={rental.lead}
      crumbs={[
        { name: c.crumbs.home, href: "/" },
        { name: c.crumbs.souzoku, href: "/souzoku" },
        { name: c.crumbs.current },
      ]}
      serviceName={c.serviceName}
      serviceDescription={rental.lead}
      heroSrc="/hero/realestate-akiya-16x9.webp"
      heroAlt={c.heroAlt}
      h1={rental.h1}
      lead={<p>{rental.lead}</p>}
      heroContent={
        <>
          <header className="pt-4">
            <h1 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">{rental.h1}</h1>
            <p className="mt-3 leading-relaxed text-text">{rental.lead}</p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <AkiyaOwnerContact href={contactHref} placement="hero">{rental.contact}</AkiyaOwnerContact>
              <Link href="#akiya-options" className="text-sm font-medium text-primary underline">{rental.compare}</Link>
            </div>
          </header>
          <Image src="/hero/realestate-akiya-16x9.webp" alt={c.heroAlt} width={1600} height={900}
            sizes="(min-width: 768px) 736px, calc(100vw - 32px)" quality={60}
            className="mt-5 aspect-[16/9] w-full rounded-2xl object-cover sm:aspect-[3/1]" />
        </>
      }
      footerContent={
        <section className="my-8 rounded-xl border border-border bg-surface p-5 sm:p-8">
          <ReH2>{rental.finalTitle}</ReH2>
          <p className="mb-4 mt-3 text-text">{rental.finalText}</p>
          <div className="flex flex-wrap items-center gap-4">
            <AkiyaOwnerContact href={contactHref} placement="footer">{rental.contact}</AkiyaOwnerContact>
            {locale !== "zh" && <LineLink location="akiya_footer" page="akiya" className="text-sm text-primary underline">
              {{ ja: "LINEで相談", en: "Ask via LINE", "zh-tw": "透過LINE諮詢" }[locale]}
            </LineLink>}
            <TelLink phone={OFFICE.tel} location="akiya_footer" className="text-sm text-primary underline">{OFFICE.tel}</TelLink>
          </div>
        </section>
      }
      internalLinks={c.internalLinks}
      crossLinkLead={rental.division}
      relatedAria={c.relatedAria}
      relatedHeading={c.relatedHeading}
      authorAlt={c.authorAlt}
      authorLabel={c.authorLabel}
      authorBio={{
        ja: "浦松 丈二｜四葉不動産株式会社 代表取締役・専任宅地建物取引士",
        en: "Joji Uramatsu | Representative Director of Yotsuba Real Estate Co., Ltd. and full-time Licensed Real Estate Transaction Specialist",
        "zh-tw": "浦松丈二｜四葉不動産株式会社 代表董事・專任宅地建物交易士",
        zh: "浦松丈二｜四葉不動産株式会社 代表董事・专任宅地建物交易士",
      }[locale]}
    >
      <Section id="akiya-options" h2={c.s2.h2}>
        <P>{c.s2.p}</P>
        <div className="mt-4 overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-left text-sm leading-relaxed text-text">
            <caption className="bg-surface p-3 text-left font-semibold text-ink">{c.s2.caption}</caption>
            <thead className="bg-surface text-ink">
              <tr>
                <th scope="col" className="p-3">{c.s2.item}</th>
                {c.s2.columns.map((heading) => <th key={heading} scope="col" className="p-3">{heading}</th>)}
              </tr>
            </thead>
            <tbody>
              {c.s2.rows.map(([topic, rent, sale]) => (
                <tr key={topic} className="border-t border-border align-top">
                  <th scope="row" className="p-3">{topic}</th>
                  <td className="p-3">{rent}</td>
                  <td className="p-3">{sale}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 rounded-lg border border-border bg-surface p-4">
          <h3 className="font-semibold text-ink">{c.s2.manage.title}</h3>
          <P>{c.s2.manage.body}</P>
          <Link href={BUNKYO_AKIYA_SOURCE} className="mt-2 inline-block text-sm text-primary underline">
            {c.s2.municipal}
          </Link>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-text-muted">{c.s2.note}</p>
      </Section>

      <aside className="rounded-xl border border-border bg-surface p-4 leading-relaxed text-text">
        <p>{rental.saleCaution}</p>
        <Link href={AKIYA_TAX_SOURCE} className="mt-2 inline-block text-sm text-primary underline">{{ ja: "国税庁 No.3306", en: "National Tax Agency No. 3306 (Japanese)", "zh-tw": "日本國稅廳 No.3306（日文）", zh: "日本国税厅 No.3306（日语）" }[locale]}</Link>
      </aside>
      <Section h2={rental.ways}>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface p-4">
            <h3 className="font-semibold text-ink">{rental.home}</h3>
            <P>{rental.homeText}</P>
          </div>
          <div className="rounded-xl border border-border bg-surface p-4">
            <h3 className="font-semibold text-ink">{rental.group}</h3>
            <P>{rental.groupText}</P>
            <Link href="/group-home/ooya" className="mt-3 inline-block text-sm text-primary underline">{rental.groupLink}</Link>
          </div>
        </div>
      </Section>
      <Section h2={rental.flow}>
        <ol className="mt-3 list-decimal space-y-2 pl-6 leading-relaxed text-text">
          {rental.steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
        <div className="mt-4 overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-left text-sm text-text">
            <caption className="bg-surface p-3 text-left font-semibold text-ink">{rental.table}</caption>
            <thead className="bg-surface text-ink"><tr>
              <th scope="col" className="p-3">{rental.item}</th>
              {rental.columns.map((heading) => <th key={heading} scope="col" className="p-3">{heading}</th>)}
            </tr></thead>
            <tbody>{rental.rows.map(([label, first, second]) => (
              <tr key={label} className="border-t border-border align-top">
                <th scope="row" className="p-3">{label}</th><td className="p-3">{first}</td><td className="p-3">{second}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <P>{rental.note}</P>
      </Section>

      <Section h2={c.s1.h2}>
        <P>{rental.tax}</P>
        <P>{c.s1.p2}</P>
        <Link href={AKIYA_MLIT_SOURCE} className="mt-2 inline-block text-sm text-primary underline">{{ ja: "国土交通省", en: "Ministry of Land, Infrastructure, Transport and Tourism (Japanese)", "zh-tw": "日本國土交通省（日文）", zh: "日本国土交通省（日语）" }[locale]}</Link>
        <p className="mt-3 text-xs text-text-muted">{c.s1.note}</p>
      </Section>

      {/* §3 3,000万円特別控除。根拠＝租税特別措置法35条3項（国税庁タックスアンサーNo.3306）。
          存在の紹介のみ＝要件の詳細（耐震・建築年・譲渡対価・適用期限等）は列挙しない（タスク指定）。
          留保水準＝faqJa「相続した空き家の売却で『3,000万円特別控除』は使えますか？」と同一。
          中国語版は日本の制度であることを明示（「日本制度之一」）＝中台の類似制度と混同されないため */}
      <Section h2={c.s3.h2}>
        <P>{c.s3.p1}</P>
        <P>{c.s3.p2}</P>
        <Link href={AKIYA_TAX_SOURCE} className="mt-2 inline-block text-sm text-primary underline">{{ ja: "国税庁 No.3306", en: "National Tax Agency No. 3306 (Japanese)", "zh-tw": "日本國稅廳 No.3306（日文）", zh: "日本国税厅 No.3306（日语）" }[locale]}</Link>
      </Section>

      {/* §4 条件の難しい物件。結果保証なし＝「売却の可否や条件をお約束するものではありませんが」を明示
          （中国語版も「無法保證出售的可否或條件」を維持） */}
      <Section h2={c.s4.h2}>
        <P>{c.s4.p1}</P>
        <P>{c.s4.p2}</P>
      </Section>

      {/* §6 遠隔売却の流れ。分離受任の明示＝行政書士（別契約受任）・司法書士（提携紹介）。
          文言＝faqJa「遠方に住んでいても空き家を売却できますか？」と整合。
          リンク先 /global/chinese は C-6-1 で zh-tw/zh 版を公開＝ロケール接頭辞つきでリンクする。
          ※本ページの中国語版は C-6-1 とセット（またはその後）でのみ公開すること＝先行マージ禁止 */}
      <Section h2={c.s6.h2}>
        <P>{c.s6.p}</P>
        <ol className="mt-4 space-y-3">
          {c.s6.steps.map((step, i) => (
            <li
              key={step.title}
              className="flex gap-3 rounded-lg border border-border bg-surface p-4 text-sm leading-relaxed text-text"
            >
              <span
                aria-hidden
                className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary-tint font-medium text-primary"
              >
                {i + 1}
              </span>
              <span>
                <strong className="text-ink">{step.title}</strong>
                <span className="mt-1 block">{step.body}</span>
              </span>
            </li>
          ))}
        </ol>
        <P>
          {rental.division}{" "}
          <Link href={addLocalePrefix("/global/chinese", locale)} className="text-primary underline">
            {c.s6.closingLink}
          </Link>
          {c.s6.closingPost}
        </P>
      </Section>

      {/* 対応できないこと＝B-4共通コンポーネント（浦松確定文言・一字一句変更なし）。
          2026-07-19 C-6-2（浦松指示）：中国語版でも本表示を出す＝業際・分離受任・紹介料授受なし・
          社労士2026年9月開業予定の注記は中国語圏読者にこそ必要なコンプライアンス表示
          （CannotHandle.tsx 冒頭の方針と一致）。訳は同ファイルの確定訳をそのまま使う。 */}
      <CannotHandle bare locale={locale} />

      {/* FAQPage JSON-LD。ja の設問は faqJa 参照＝サイト内で文言一致。
          inLanguage は hreflang と同一マッピング（BCP47_BY_LOCALE） */}
      <Faq
        items={faqItems}
        heading={c.faqHeading}
        ariaLabel={c.faqAria}
        withJsonLd
        inLanguage={BCP47_BY_LOCALE[locale]}
        bare
        openFirst={false}
      />
    </RealestateServicePage>
  );
}

function Section({ id, h2, children }: { id?: string; h2: string; children: ReactNode }) {
  return (
    <div id={id} className={id ? "scroll-mt-24" : undefined}>
      <ReH2>{h2}</ReH2>
      {children}
    </div>
  );
}

function P({ children }: { children: ReactNode }) {
  return <p className="mt-3 leading-relaxed text-text">{children}</p>;
}
