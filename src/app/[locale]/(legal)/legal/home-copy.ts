import type { LangCode } from "@/config/languages";

type Topic = {
  name: string;
  situation: string;
  example: string;
  support: string;
  fees: string;
  ask: string;
};

type HomeCopy = {
  title: string;
  headline: string;
  partners: string;
  lead: string;
  ask: string;
  guide: string;
  teamHeading: string;
  timing: string;
  team: `${string}士業.com${string}`;
  separate: string;
  topics: Record<"international" | "family-trust" | "will", Topic>;
  details: string;
  domestic: string;
  scope: string;
  questions: { q: string; a: string }[];
};

export const HOME_COPY: Record<LangCode, HomeCopy> = {
  ja: {
    title: "国際相続・家族信託・遺言のご相談｜四葉行政書士事務所",
    headline: "国際相続・家族信託・遺言",
    partners: "台湾、香港、シンガポールなど多くの国・地域に協力パートナー事務所があります。",
    lead: "東京・文京区の行政書士が、日本語・中国語で直接お話を伺います。",
    ask: "相談・見積りを依頼",
    guide: "相談内容と費用",
    teamHeading: "国際相続は、期限の確認から。",
    timing: "海外の証明書の取り寄せや翻訳に時間がかかると、相続税の申告や相続登記の期限までに余裕がなくなることがあります。",
    team: "四葉グループは、四葉不動産が運営する「士業.com」のメンバーと協力し、相続手続きがスムーズに進むようお手伝いします。相続税の申告は税理士、相続登記は司法書士、日本で提出する相続関係書類の準備は当事務所の行政書士が担当します。",
    separate: "各専門家とは個別にご契約いただき、費用もそれぞれにお支払いいただきます。",
    topics: {
      international: {
        name: "国際相続", situation: "海外に家族や財産がある",
        example: "海外に住むきょうだいと、日本の預金を相続したい。",
        support: "日本の銀行などに提出する書類と、現地で準備する資料を分けて整理します。日本の戸籍収集や、相続人の間で合意した内容に基づく遺産分割協議書の作成をお手伝いします。",
        fees: "国際相続の費用", ask: "国際相続を相談する",
      },
      "family-trust": {
        name: "家族信託", situation: "財産の管理を家族に託したい",
        example: "元気なうちに、賃貸物件の管理を子どもに託したい。",
        support: "どの財産を誰に託し、家賃を誰のために使うのか。ご家族の希望を整理し、家族信託契約書の原案作成と公証役場との文案調整を支援します。",
        fees: "家族信託の料率と最低額", ask: "家族信託を相談する",
      },
      will: {
        name: "遺言", situation: "誰に何を残すか決めたい",
        example: "長年暮らした自宅を、配偶者に残したい。",
        support: "ご本人の希望を伺い、自宅や預貯金などの財産と、受け取る方を一つずつ確認します。その内容を遺言書の原案にまとめ、公正証書遺言に向けた準備もお手伝いします。",
        fees: "遺言書案の作成費用", ask: "遺言を相談する",
      },
    },
    details: "海外に相続人や口座がある場合の手順",
    domestic: "国内の相続手続き・戸籍収集・銀行提出書類",
    scope: "紛争がある場合や、どの国の法律が適用されるかの判断は、弁護士にご相談ください。",
    questions: [
      { q: "海外の協力事務所には何を依頼できますか？", a: "まず関係する国・地域と、財産の種類をお知らせください。現地で依頼できる業務や費用は案件ごとに確認します。ご相談内容を共有する前に、共有先と範囲についてご同意を伺います。" },
      { q: "家族信託を依頼すると、事務所が財産を管理しますか？", a: "当事務所は契約書の作成を支援します。財産をお預かりしたり、資金を管理したりすることはありません。" },
      { q: "遺言の内容がまだ決まっていません。相談できますか？", a: "はい。「自宅を誰に残したいか」など、決まっていることからお聞かせください。原案を作る前に、確認が必要な点を一緒に整理します。" },
      { q: "初回の相談に書類は必要ですか？", a: "最初はご事情を一言お知らせいただくだけで結構です。口座番号、証明書の画像、ご家族の個人情報は送らないでください。" },
    ],
  },
  "zh-tw": {
    title: "跨國繼承、家族信託與遺囑諮詢｜四葉行政書士事務所",
    headline: "跨國繼承・家族信託・遺囑",
    partners: "我們在台灣、香港、新加坡等多個國家與地區，都有合作的事務所。",
    lead: "位於東京文京區的行政書士，可直接用中文或日文與您討論。",
    ask: "諮詢與索取報價",
    guide: "服務與費用",
    teamHeading: "跨國繼承，先確認各項期限",
    timing: "向海外申請證明文件及安排翻譯都需要時間，可能壓縮在日本申報遺產稅及辦理不動產繼承登記的時間。",
    team: "四葉集團與四葉不動産營運的「士業.com」專業成員合作，協助您順利辦理各項手續。稅理士負責申報日本遺產稅，司法書士辦理不動產繼承登記，本事務所的行政書士則協助準備在日本提交的繼承文件。",
    separate: "您與各專業人士分別簽約，並直接向各方支付費用。",
    topics: {
      international: {
        name: "跨國繼承", situation: "家人或財產在海外",
        example: "手足住在海外，該如何一起繼承日本的存款？",
        support: "我們會列出日本銀行等收件單位要求的文件，說明哪些要在當地準備，並協助調閱日本戶籍謄本，依繼承人已達成的共識擬定遺產分割協議書。",
        fees: "跨國繼承費用", ask: "諮詢跨國繼承",
      },
      "family-trust": {
        name: "家族信託", situation: "想將財產交給家人管理",
        example: "想趁身體健康時，安排子女接手管理出租的房子。",
        support: "您想將哪些財產交給誰管理？租金要用來照顧誰？我們會釐清家人的想法，協助草擬家族信託契約，並與日本公證處確認契約文字。",
        fees: "家族信託費率與最低收費", ask: "諮詢家族信託",
      },
      will: {
        name: "遺囑", situation: "想決定財產留給誰",
        example: "想把長年居住的房子留給配偶。",
        support: "我們會聽取您的意願，逐一確認房屋、存款等財產要留給誰，協助擬定遺囑草案，也可協助您準備在日本辦理公證遺囑所需的資料。",
        fees: "遺囑草擬費用", ask: "諮詢遺囑",
      },
    },
    details: "繼承人或銀行帳戶在海外時的辦理流程",
    domestic: "日本境內繼承手續、戶籍謄本與銀行文件",
    scope: "如有爭議或需判斷適用哪一國的法律，請洽律師。",
    questions: [
      { q: "海外合作事務所可以協助哪些事？", a: "請先告訴我們涉及的國家或地區與財產種類。當地能承接的業務及費用會依個案確認。分享諮詢內容前，我們會說明分享對象及範圍，並徵得您的同意。" },
      { q: "辦理家族信託後，由事務所管理財產嗎？", a: "本事務所協助擬定信託契約，不保管財產，也不代管資金。" },
      { q: "還沒決定遺囑內容，可以先諮詢嗎？", a: "可以。從您已有的想法談起，例如想把房子留給誰。我們會在起草前與您一起整理待確認的事項。" },
      { q: "第一次諮詢需要準備文件嗎？", a: "簡單說明情況即可。請先不要傳送銀行帳號、證件照片或家人的個人資料。" },
    ],
  },
  en: {
    title: "Cross-border inheritance, family trusts and wills | 四葉行政書士事務所",
    headline: "Cross-border inheritance, family trusts and wills",
    partners: "We have partner offices in Taiwan, Hong Kong, Singapore and many other countries and regions.",
    lead: "Consultations in Japanese and Chinese in Tokyo.",
    ask: "Get in touch",
    guide: "Services and fees",
    teamHeading: "Check deadlines early in a cross-border inheritance",
    timing: "Obtaining and translating records abroad can leave little time to file an inheritance tax return or register inherited real estate in Japan.",
    team: "Yotsuba Group works with members of 士業.com to keep each step on track. Yotsuba Real Estate (四葉不動産) operates the platform. A tax accountant handles Japanese inheritance tax filings, a judicial scrivener handles property registration, and our administrative scrivener helps prepare inheritance documents for use in Japan.",
    separate: "You engage and pay each professional separately.",
    topics: {
      international: {
        name: "Cross-border inheritance", situation: "Heirs or assets are abroad",
        example: "My siblings live abroad. How do we inherit savings in Japan?",
        support: "We identify what the Japanese bank or other institution requires and which documents to obtain abroad. We can gather Japanese family records and draft an estate division agreement once the heirs have agreed on the terms.",
        fees: "Cross-border fees", ask: "Ask about an inheritance",
      },
      "family-trust": {
        name: "Family trusts", situation: "Family will manage my assets",
        example: "I’d like my children to take over managing my rental property.",
        support: "We help you specify which assets to entrust to whom and who should benefit from the rent. We then help draft the family trust agreement and review the wording with the notary’s office in Japan.",
        fees: "Trust rates and minimum fee", ask: "Ask about a trust",
      },
      will: {
        name: "Wills", situation: "I want to decide who inherits",
        example: "I want to leave our family home to my spouse.",
        support: "We listen to your wishes and list each asset, such as your home and savings, alongside the intended recipient. We help draft your will and gather the information needed for a notarized will in Japan.",
        fees: "Will drafting fees", ask: "Ask about a will",
      },
    },
    details: "Steps for heirs or accounts outside Japan",
    domestic: "Inheritance in Japan, family records and bank forms",
    scope: "For disputes and questions about which law applies, consult a lawyer.",
    questions: [
      { q: "How can the overseas partner offices help?", a: "Tell us which countries or regions and types of assets are involved. We check local services and fees for each case. Before sharing your information, we ask for your consent to what will be shared and with whom." },
      { q: "Will your office manage the assets in my family trust?", a: "We help prepare the trust agreement. We do not take custody of assets or manage funds." },
      { q: "Can I ask about a will before I’ve made all my decisions?", a: "Yes. Start with any wishes you already have, such as who should inherit your home. We’ll identify the remaining questions together before drafting." },
      { q: "Do I need documents for my first inquiry?", a: "A brief description is enough. Please leave out account numbers, images of certificates and personal details about family members." },
    ],
  },
  zh: {
    title: "跨国继承、家族信托与遗嘱咨询｜四葉行政書士事務所",
    headline: "跨国继承・家族信托・遗嘱",
    partners: "我们在台湾、香港、新加坡等多个国家和地区，都有合作的事务所。",
    lead: "位于东京文京区的行政书士可直接用中文或日语与您沟通。",
    ask: "咨询与询价",
    guide: "服务与费用",
    teamHeading: "跨国继承，先确认各项期限",
    timing: "在海外申请证明文件和安排翻译都需要时间，可能压缩在日本申报遗产税和办理不动产继承登记的时间。",
    team: "四叶集团与四葉不動産运营的「士業.com」专业成员合作，协助您顺利办理各项手续。税理士负责申报日本遗产税，司法书士办理不动产继承登记，本事务所的行政书士协助准备在日本提交的继承文件。",
    separate: "您与各专业人士分别签约，并直接向各方支付费用。",
    topics: {
      international: {
        name: "跨国继承", situation: "家人或财产在海外",
        example: "兄弟姐妹住在海外，如何一起继承日本的存款？",
        support: "我们会列出日本银行等受理机构要求的文件，说明哪些需要在当地准备，并协助调取日本户籍材料，根据继承人已达成的共识起草遗产分割协议书。",
        fees: "跨国继承费用", ask: "咨询跨国继承",
      },
      "family-trust": {
        name: "家族信托", situation: "想把财产交给家人管理",
        example: "想趁身体健康时，让子女接手管理出租的房子。",
        support: "您想把哪些财产交给谁管理？租金用来照顾谁？我们会了解家人的想法，协助起草家族信托合同，并与日本公证处确认合同措辞。",
        fees: "家族信托费率与最低收费", ask: "咨询家族信托",
      },
      will: {
        name: "遗嘱", situation: "想决定财产留给谁",
        example: "想把住了多年的房子留给配偶。",
        support: "我们会听取您的意愿，逐项确认房屋、存款等财产要留给谁，协助起草遗嘱，也可以帮您准备在日本办理公证遗嘱所需的材料。",
        fees: "遗嘱起草费用", ask: "咨询遗嘱",
      },
    },
    details: "继承人或银行账户在海外时的办理流程",
    domestic: "日本境内继承手续、户籍材料与银行文件",
    scope: "涉及争议或需要判断适用哪一国的法律时，请咨询律师。",
    questions: [
      { q: "海外合作事务所可以提供哪些帮助？", a: "请先告知涉及的国家或地区及财产类型。当地可承接的业务和费用需根据具体情况确认。分享咨询内容前，我们会说明分享对象及范围，并征得您的同意。" },
      { q: "办理家族信托后，由事务所管理财产吗？", a: "本事务所协助起草信托合同，不保管财产，也不代管资金。" },
      { q: "还没决定遗嘱内容，可以先咨询吗？", a: "可以。从已有的想法谈起，比如想把房子留给谁。起草前，我们会和您一起梳理还需要确认的事项。" },
      { q: "首次咨询需要准备材料吗？", a: "简单说明情况即可。请先不要发送银行账号、证件照片或家人的个人信息。" },
    ],
  },
};
