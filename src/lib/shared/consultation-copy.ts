import type { LangCode } from "@/config/languages";
import { ghPropertyHref, consultationPath, type ConsultationTopic } from "./consultation-path";

type Copy = [heading: string, details: string, label: string, beforeHeading?: string];
const copy: Record<ConsultationTopic, Record<LangCode, Copy>> = {
  rentReview: {
    ja: ["入居中の家賃と売却価格の比較", "市区町村や入居状況など分かる範囲でお知らせください。借主名、部屋番号、契約書、納税資料、本人確認書類は送らないでください。", "今の家賃と売却価格を相談する", "弁護士費用は何か月分の増収に当たりますか？"],
    "zh-tw": ["比較目前租金與出售價格", "先告訴我們房子在哪個市區町村、是否出租，知道多少就說多少。請勿傳送房客姓名、房號、租約、納稅資料或身分證明文件。", "用中文詢問租金和售價", "請律師的費用，相當於幾個月多收的租金？"],
    zh: ["比较现有租金与售价", "先说说房产所在市区町村和出租情况，提供您了解的部分即可。请勿发送租客姓名、房号、租约、纳税资料或身份证明文件。", "用中文咨询租金和售价", "律师费相当于几个月多收的租金？"],
    en: ["Compare the current rent with a sale", "Share what you know about the municipality and occupancy. Please leave out tenant names, unit numbers, leases, tax records and identity documents.", "Discuss my rent and sale price", "How many months of extra rent would cover the legal fees?"],
  },
  seal: {
    ja: ["台湾の印鑑証明を日本に提出する方へ", "銀行や法務局などの提出先と、求められた書類名を分かる範囲でお知らせください。証明書の写しや口座番号は不要です。", "印鑑証明の準備を相談する", "段取りは、どの順番で進めればよいでしょうか？"],
    en: ["Using a Taiwanese seal certificate in Japan", "Tell us who requested it and what the document is called. Please leave out account numbers and document copies.", "Ask about the seal certificate", "In what order should the steps be carried out?"],
    "zh-tw": ["用台灣印鑑證明辦理日本的繼承手續", "第一次來信時，請說明收件單位（例如日本的銀行或法務局）、要辦理的手續，以及對方指定的文件名稱（如有）。請勿提供證件號碼、銀行帳號或文件影本。", "詢問印鑑證明的準備方式", "順序應如何進行？"],
    zh: ["向日本机构提交台湾印章证明", "请说明接收材料的机构和对方要求的文件名称。无需提供证件号码、银行账号或文件副本。", "咨询印章证明的准备方法", "顺序应如何进行？"],
  },
  registry: {
    ja: ["相続に必要な台湾の戸籍・除戸謄本", "日本での提出先と、お手元の戸籍・除戸謄本の種類をお知らせください。戸籍の写しや個人番号は送らずにご相談ください。", "戸籍の集め方を相談する", "翻訳と認証はどこまで必要か"],
    en: ["Taiwanese household records for inheritance in Japan", "Name the institution in Japan and the types of records you already have. Please omit ID numbers and copies.", "Ask about household records", "How much translation and authentication is necessary?"],
    "zh-tw": ["在日本辦理繼承所需的台灣戶籍資料", "請告訴我們日本的收件單位，以及已取得的戶籍謄本或除戶謄本種類。請勿傳送文件影本或身分證字號。", "詢問戶籍謄本的準備方式", "翻譯與認證需要到什麼程度"],
    zh: ["在日本办理继承所需的台湾户籍材料", "请告知日本的接收机构和已取得的台湾户籍材料种类。请勿发送证件号码或文件副本。", "咨询户籍材料"],
  },
  overseas: {
    ja: ["海外に住む相続人の書類準備", "相続人が暮らす国・地域と、日本での提出先や手続きの種類をお知らせください。氏名の一覧や証明書の写しは不要です。", "海外の相続書類を相談する"],
    en: ["Documents for heirs living outside Japan", "Tell us the country or region and which procedure in Japan is on hold. Please omit names of heirs and document copies.", "Ask about documents for Japan"],
    "zh-tw": ["繼承人居住在日本境外時的文件準備", "請說明繼承人居住的國家或地區，以及在日本要辦的手續。無須提供繼承人名單或證件影本。", "詢問跨國繼承文件"],
    zh: ["继承人居住在日本境外时的材料准备", "请说明继承人居住的国家或地区，以及在日本要办的手续。无需提供继承人名单或证件副本。", "咨询跨境继承材料"],
  },
  estate: {
    ja: ["台湾から日本の相続不動産を管理・売却する方へ", "市区町村、空室か賃貸中か、管理・売却など検討中のことをお知らせください。番地は不要です。", "相続した物件を相談する"],
    en: ["Managing or selling inherited property in Japan from Taiwan", "Tell us the municipality, whether the property is occupied and whether you are considering management or a sale. No street address is needed.", "Discuss the inherited property"],
    "zh-tw": ["從台灣管理或出售在日本繼承的房屋", "請告訴我們房屋所在的市區町村、目前空置或出租，以及想先了解管理還是出售。無須提供門牌。", "詢問繼承房屋的管理或出售"],
    zh: ["从台湾管理或出售在日本继承的房产", "请告知房产所在的市区町村、目前是否出租，以及您想了解管理还是出售。无需提供门牌号。", "咨询继承房产的管理或出售"],
  },
  owner: {
    ja: ["空き家をグループホームに貸したい大家さんへ", "市区町村、間取り、貸し出せる時期が分かれば、事業者への賃貸についてご相談いただけます。番地は不要です。", "大家として貸し出しを相談する"],
    en: ["Leasing your house to a group home operator", "Tell us the municipality, layout and when the house could be available. No street address is needed.", "Discuss leasing my house"],
    "zh-tw": ["將空屋出租給團體家屋業者", "請告訴我們房屋所在的市區町村、格局及可出租時間，不必提供門牌。", "詢問房東出租事宜"],
    zh: ["将空置房屋出租给团体家屋经营者", "请告知房屋所在的市区町村、户型和可出租时间，无需提供门牌号。", "咨询房屋出租"],
  },
  neighbors: {
    ja: ["グループホーム開設前の近隣説明", "開設予定の市区町村、予定定員、自治体との相談状況をお知らせください。近隣の方のお名前は不要です。", "近隣説明の準備を相談する"],
    en: ["Preparing for a neighborhood briefing", "Tell us the municipality, planned capacity and what you have discussed with local officials. Leave out neighbors’ names.", "Ask about the briefing"],
    "zh-tw": ["開設團體家屋前的鄰里說明", "請提供預定開設的市區町村、預計名額與洽詢地方政府的進度，無須提供鄰居姓名。", "詢問鄰里說明的準備方式"],
    zh: ["开办团体家屋前的居民说明会", "请提供计划开办的市区町村、预计人数和与当地政府沟通的进度，无需提供邻居姓名。", "咨询居民说明会的准备工作"],
  },
  operator: {
    ja: ["開設候補の物件を契約する前に", "市区町村、予定定員、候補物件の有無をお知らせください。物件探しと指定申請の窓口を選べます。", "指定申請の準備を相談する"],
    en: ["Checking a group home site before signing a lease", "Tell us the municipality, planned capacity and whether you have a site in mind. Choose a property search or an application inquiry.", "Ask about provider approval"],
    "zh-tw": ["簽約前確認團體家屋的開設條件", "請說明市區町村、預計名額及是否已有候選物件。可分別洽詢物件搜尋或指定申請。", "詢問指定申請的準備方式"],
    zh: ["签约前确认团体家屋的开办条件", "请说明市区町村、计划人数和是否已有备选房源。可分别咨询房源或指定申请。", "咨询指定申请的准备工作"],
  },
  buyer: {
    ja: ["留学するお子さまの住まいを購入する方へ", "希望エリア、予算、入居希望時期をお知らせください。学校名やお子さまのお名前は不要です。", "日本での住宅購入を相談する"],
    en: ["Buying a home for a student in Japan", "Share your preferred area, budget and move-in date. No student or school names are needed.", "Discuss buying a home in Japan"],
    "zh-tw": ["為到日本留學的子女購屋", "請告訴我們希望的地區、購屋預算及入住時間，無須提供子女姓名或就讀學校。", "詢問在日本購屋的事宜"],
    zh: ["为赴日留学的子女购房", "请告知意向区域、购房预算和入住时间，无需提供子女姓名或就读学校。", "咨询在日本购房"],
  },
  school: {
    ja: ["文京区で学区を指定して住まいを探す方へ", "希望学区、賃貸か購入か、ご予算と引っ越し時期をお知らせください。お子さまの個人情報は不要です。", "学区を指定して住まいを相談する"],
    en: ["Finding a home by school district in Bunkyo", "Tell us the district, whether you plan to rent or buy, your budget and moving date. Leave out your child’s personal details.", "Ask about homes in the district"],
    "zh-tw": ["依學區在文京區找房", "請告訴我們希望的學區、租屋或購屋、預算與搬家時間。無須提供孩子的個人資料。", "詢問學區內的房源"],
    zh: ["按学区在文京区找房", "请告知意向学区、租房或购房、预算和搬家时间。无需提供孩子的个人信息。", "咨询学区内的房源"],
  },
};

const search = { ja: "開設用の物件探しを相談する", en: "Find a group home site", "zh-tw": "尋找開設用物件", zh: "寻找开办场地" };

export function consultationCopy(base: string, locale: LangCode) {
  const route = consultationPath(base, locale);
  if (!route) return undefined;
  const [heading, details, label, beforeHeading] = copy[route.topic][locale];
  const alternative = route.topic === "operator" ? { href: ghPropertyHref, label: search[locale] } : undefined;
  // Preserve existing mid-article LINE links. The Taiwan seal article already had a single form.
  const showLine = route.topic !== "school" && !(route.topic === "seal" && locale === "zh-tw");
  return { ...route, heading, details, label, beforeHeading, alternative, showLine };
}
