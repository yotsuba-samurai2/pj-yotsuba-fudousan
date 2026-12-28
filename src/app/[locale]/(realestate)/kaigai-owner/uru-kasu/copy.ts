import type { LangCode } from "@/config/languages";
import type { FaqItem } from "@/components/shared/Faq";
import type { ownerSituations } from "@/lib/owner-rent-review";

type Copy = {
  home: string;
  title: string;
  summary: string;
  imageAlt: string;
  status: string;
  situations: Record<(typeof ownerSituations)[number]["id"], {
    label: string;
    question: string;
    compare: string;
    contact: string;
    line: string;
  }>;
  firstContact: string;
  privacy: string;
  fees: string;
  example: string;
  assumptions: string;
  article: string;
  faqHeading: string;
  faq: FaqItem[];
  rolesHeading: string;
  roles: string;
  scope: string;
  disclaimer: string;
};

export const copy: Record<LangCode, Copy> = {
  ja: {
    home: "ホーム",
    title: "希望価格で売れないとき、家賃を見直して持ち続ける選択肢",
    summary: "日本のマンションや一棟物件の売却を見送った方へ。今売ったときの手取りと、次に売りたい時期まで貸した場合の収支を比べます。",
    imageAlt: "夕暮れの集合住宅と玄関の鍵を描いた水彩画",
    status: "物件の状況を選んでください",
    situations: {
      occupied: {
        label: "入居中",
        question: "今の家賃を続けたら、いくら残りますか？",
        compare: "今の契約のまま売る、現行の家賃で持つ、家賃を見直して持つ。近隣の賃貸・売買事例をもとに、管理料や修繕費、改定にかかる時間と費用を含めて3つの案を比べます。",
        contact: "今の家賃と売却価格を相談する",
        line: "LINEで今の家賃を相談する",
      },
      vacant: {
        label: "空室",
        question: "貸し始めると、次に売る時期はどう変わりますか？",
        compare: "今売る場合の手取りと、近隣の事例から見た募集賃料を比べます。募集前の修繕費、入居までの空室期間、毎月の管理内容と料金も確認します。貸し始めると、希望時期に空室で売れるとは限りません。",
        contact: "売る場合と貸す場合を比べる",
        line: "LINEで売却と賃貸を相談する",
      },
      inherited: {
        label: "相続したばかりで状況を確認中",
        question: "どの契約が続き、どこに入金されていますか？",
        compare: "まず賃貸借契約、家賃の入金状況、管理会社との契約を確認します。管理を続ける場合に必要なことを整理し、いつ売りたいかに合わせて選択肢を比べます。",
        contact: "何から確認するか相談する",
        line: "LINEで相続した物件を相談する",
      },
    },
    firstContact: "初回は市区町村、物件の種類、入居状況、おおよその月額賃料（日本円）、希望時期のうち、分かることだけで十分です。",
    privacy: "フォームやLINEに借主名、部屋番号、契約書、納税資料、本人確認書類を送らないでください。必要な資料は安全な受け渡し方法を別途ご案内します。",
    fees: "家賃を見直す費用は何か月分の増収に当たりますか？",
    example: "仮に月20万円から23万円へ改定し、24か月満額入金されれば、増収は月3万円、合計72万円です。弁護士の着手金と報酬金の合計（税込）を増収の12か月分（36万円）または18か月分（54万円）と仮定すると、その費用だけを引いた差額は36万円または18万円です。金額はすべて日本円です。",
    assumptions: "試算用の仮定です。料金相場や交渉期間、回収を保証する数字ではありません。実際の見積もり、鑑定費用や実費、追加費用をご確認ください。管理料の増分、空室、修繕、税負担などは計算外で、差額は純利益ではありません。",
    article: "入居中の家賃を見直す手順と費用の比較表を読む",
    faqHeading: "売却と家賃の見直しについてよくある質問",
    faq: [
      { q: "更新前でも相談できますか？", a: "はい。更新日と、最後に家賃を合意した日を分けて確認します。増額を制限する特約にも注意が必要です。" },
      { q: "近所の募集額まで上げられますか？", a: "募集額だけでは決まりません。実際の成約額や契約条件、現在の借主と合意した経緯も確認します。" },
      { q: "借主と合意できないときは？", a: "現状維持や退去後の募集条件の見直しも選択肢です。請求や調停を検討する場合は弁護士にご相談ください。" },
      { q: "見積もりをどう比べますか？", a: "弁護士費用を月の増収で割り、改定後に持つ予定の月数と比べます。増額がゼロなら増収では回収できません。" },
      { q: "管理会社を変える必要はありますか？", a: "比較のために変更する必要はありません。今の管理契約で任せている業務と料金を確認しましょう。" },
    ],
    rolesHeading: "四葉不動産と専門家の役割",
    roles: "四葉不動産株式会社は周辺の賃料・売買事例を調べ、資料を整理し、中国語で収支を比較します。賃貸募集・管理と売却仲介も担当します。",
    scope: "法的判断、紛争の代理交渉、調停・訴訟の代理は弁護士、正式な鑑定評価は不動産鑑定士が担当します。各専門家と直接契約し、請求・お支払いも個別です。紹介料の授受、報酬の分配、一括料金の設定はありません。",
    disclaimer: "一般的な情報です。個別の法律判断や交渉については弁護士にご相談ください。",
  },
  "zh-tw": {
    home: "首頁",
    title: "日本的房子賣不到理想價格，該繼續賣，還是先出租？",
    summary: "如果暫時不賣，可以把現在出售能拿到的金額，和持有到下次想賣時的租金收支放在一起比較。房子已經出租了？先看看目前的租金是否合理。",
    imageAlt: "傍晚亮著燈的公寓和兩把鑰匙的水彩畫",
    status: "您的房子目前是哪一種情況？",
    situations: {
      occupied: {
        label: "房客還在住",
        question: "繼續收現在的租金，每月能留下多少？",
        compare: "可以連同租約一起出售、維持原租金繼續出租，或調整租金後繼續持有。我們會參考附近的租賃和買賣案例，把管理費、修繕費和調租所需的時間與費用都算進來。",
        contact: "用中文詢問目前的租金和售價",
        line: "用 LINE 詢問目前的租金",
      },
      vacant: {
        label: "目前是空屋",
        question: "現在先出租，以後想賣時能空屋交屋嗎？",
        compare: "先估算現在出售能實拿多少，再參考附近租賃案例估算招租價格，扣掉招租前的修繕費，並考慮空租期、每月管理項目和費用。租出去後，到了想賣的時候，不一定能以空屋交屋。",
        contact: "用中文比較出售與出租",
        line: "用 LINE 詢問出售與出租",
      },
      inherited: {
        label: "剛繼承，還在確認狀況",
        question: "租約還有效嗎？租金匯到哪裡？",
        compare: "先釐清租約、租金入帳和委託管理的情況，再整理繼續管理要辦哪些事。知道大約想在何時出售，就能比較接下來的安排。",
        contact: "用中文詢問該先確認哪些事",
        line: "用 LINE 詢問剛繼承的房子",
      },
    },
    firstContact: "第一次聯絡時，房屋所在的市區町村、房屋類型、有沒有出租、每月租金大約多少日圓、希望何時處理，知道多少就說多少。",
    privacy: "請勿透過表單或 LINE 傳送房客姓名、房號、租約、納稅資料或身分證明文件。需要文件時，我們會另外說明安全的交付方式。",
    fees: "調租的費用，相當於幾個月多收的租金？",
    example: "假設月租從20萬日圓調為23萬日圓，每月多收3萬日圓，調整後24個月都足額入帳，合計多收72萬日圓。若律師委任費與成功報酬合計（含稅）按多收金額的12或18個月試算，費用為36萬或54萬日圓。只扣這筆費用，分別剩下36萬或18萬日圓。",
    assumptions: "以上只是試算，並非行情、協商時間或回本保證。實際報價、鑑價費、代墊款和追加費用請先向律師確認。尚未計入增加的管理費、空租、修繕和稅負，差額也不是淨利。",
    article: "看房客還在住時怎麼談調租，以及律師費試算表",
    faqHeading: "屋主常問的問題",
    faq: [
      { q: "還沒要續約，可以先問嗎？", a: "可以。先分清楚上次續約的日期和上次談妥租金的日期，再看租約有沒有約定一段時間內不調漲。" },
      { q: "能調到跟附近招租的房子一樣嗎？", a: "光看開價還不夠。要看實際成交的租金、租約條件，以及當初和房客談定租金的經過。" },
      { q: "房客不同意怎麼辦？", a: "可以維持原租金，等房客日後搬走再重估招租價格。若要正式提出請求或聲請調解，請洽律師。" },
      { q: "拿到律師報價後，怎麼判斷划不划算？", a: "把報價除以每月多收的租金，再和調整後預計持有的月數比較。若沒調漲，就無法靠增加的租金回本。" },
      { q: "需要換管理公司嗎？", a: "單純比較方案不必換公司。先看看現有契約包含哪些管理項目、每月收費多少。" },
    ],
    rolesHeading: "四葉和其他專業人士各自負責什麼？",
    roles: "四葉不動產株式會社調查附近的租賃和買賣案例、整理資料、用中文比較收支，也提供招租、租賃管理與出售仲介服務。",
    scope: "法律判斷、代理協商爭議、調解和訴訟由律師處理，正式鑑價由不動產鑑定士負責。您和各專業人士直接簽約，分別請款、付款。各方不收付介紹費、不分配報酬，也沒有合併收費。",
    disclaimer: "以上為一般資訊。個案的法律判斷及協商，請洽律師。",
  },
  zh: {
    home: "首页",
    title: "日本的房子卖不到理想价格，继续卖还是先出租？",
    summary: "如果暂缓出售，可以把现在卖房能到手的金额和持有到下次出售时的租金收支放在一起比较。房子已经出租了？先看看现在的租金是否合理。",
    imageAlt: "傍晚亮着灯的公寓和两把钥匙的水彩画",
    status: "您的房子目前是什么情况？",
    situations: {
      occupied: {
        label: "租客还在住",
        question: "按现在的租金，每月能剩下多少？",
        compare: "可以带租约出售、维持原租金继续出租，也可以调整租金后继续持有。参考附近的租赁和买卖案例，把管理费、维修费和调租所需的时间与费用都考虑进去。",
        contact: "用中文咨询现有租金和售价",
        line: "用 LINE 咨询现有租金",
      },
      vacant: {
        label: "目前空置",
        question: "现在出租，将来出售时能空房交付吗？",
        compare: "先估算现在出售能到手多少钱，再参考附近出租案例估算招租价格，同时考虑招租前的维修费、空置期、每月的管理服务及费用。出租后，想卖的时候未必能空房交付。",
        contact: "用中文比较出售和出租",
        line: "用 LINE 咨询出售和出租",
      },
      inherited: {
        label: "刚继承，正在了解情况",
        question: "租约还在履行吗？租金打到哪个账户？",
        compare: "核对租约、租金到账记录和管理合同，了解继续委托管理需要办哪些手续，再根据希望出售的时间比较方案。",
        contact: "咨询应该先核对哪些事项",
        line: "用 LINE 咨询刚继承的房产",
      },
    },
    firstContact: "首次联系时，房产所在市区町村、房屋类型、出租情况、大致月租（日元）、希望办理的时间，提供您了解的部分即可。",
    privacy: "请勿通过表单或 LINE 发送租客姓名、房号、租约、纳税资料或身份证明文件。如需材料，我们会另行说明安全的交接方式。",
    fees: "调租成本相当于几个月的新增租金？",
    example: "假设月租从20万日元调到23万日元，每月多收3万日元。调租后连续24个月足额收租，合计多收72万日元。假设律师的前期委托费和成功报酬合计（含税）按月增收的12个月或18个月计算，费用为36万或54万日元。仅扣律师费后，分别剩下36万或18万日元。",
    assumptions: "以上仅为测算，不代表市场收费、协商时长或回本保证。实际报价、评估费、代垫款和追加费用请先向律师确认。差额未扣除增加的管理费、空置损失、维修费及税费，并非净利润。",
    article: "查看租期内调租的步骤和律师费测算表",
    faqHeading: "业主常见问题",
    faq: [
      { q: "续约前能先咨询吗？", a: "可以。先分清上次续约日和最后一次谈妥租金的日期，再看合同是否约定一定期限内不涨租。" },
      { q: "能涨到附近房源的挂牌价吗？", a: "挂牌价不能直接套用。还要考虑实际成交租金、合同条件及原租金的协商过程。" },
      { q: "租客不同意怎么办？", a: "可以维持原租金，等租客日后搬走再评估招租价格。正式提出请求或申请调解前请咨询律师。" },
      { q: "怎么比较成本？", a: "用律师报价除以每月多收的租金，再和调租后预计持有的月数比较。如果租金没涨，就无法靠增收回本。" },
      { q: "需要更换管理公司吗？", a: "比较方案无需更换公司。先核对现有管理合同的服务范围和费用。" },
    ],
    rolesHeading: "四叶与各专业人士的分工",
    roles: "四叶不动产株式会社调查附近的租赁和买卖案例、整理资料、用中文比较收支，也提供招租、租赁管理及出售中介服务。",
    scope: "法律判断、争议中的代理协商、调解和诉讼由律师处理，正式估价由不动产鉴定士负责。您与各专业人士直接签约，分别结算和付款。各方不收付介绍费、不分配报酬，也不打包收费。",
    disclaimer: "以上为一般信息。个案的法律判断和协商事宜，请咨询律师。",
  },
  en: {
    home: "Home",
    title: "Keep renting or sell below your asking price in Japan?",
    summary: "If you’ve put a sale on hold, compare what you could take home today with the income and costs of renting until you want to sell. Already have a tenant? Start with the rent you collect now.",
    imageAlt: "Watercolor of an apartment building at dusk with two keys in the foreground",
    status: "Which situation fits your property?",
    situations: {
      occupied: {
        label: "Tenant in place",
        question: "How much would you keep at the current rent?",
        compare: "You could sell with the tenant in place, keep the property at the current rent, or review the rent and continue letting it. We look at nearby leases and sales, management fees, repairs and the time and expense of a rent review.",
        contact: "Discuss my rent and sale price",
        line: "Ask about my rent on LINE",
      },
      vacant: {
        label: "Vacant",
        question: "Could you sell with vacant possession when you want to?",
        compare: "Compare estimated net sale proceeds with a potential asking rent based on nearby leases. Allow for repairs before listing, time without a tenant, monthly management services and fees. A new lease could prevent you from offering vacant possession on your intended sale date.",
        contact: "Compare selling and renting out",
        line: "Discuss both options on LINE",
      },
      inherited: {
        label: "Just inherited and checking the details",
        question: "Which agreements are in place and where is the rent paid?",
        compare: "Check the lease, payments received and the management agreement. We can outline what continuing management would involve and compare it with your preferred sale timeline.",
        contact: "Ask what to check first",
        line: "Ask about an inheritance on LINE",
      },
    },
    firstContact: "For a first inquiry, share only what you know about the municipality, property type, occupancy, approximate monthly rent in Japanese yen and preferred timing.",
    privacy: "Please keep tenant names, unit numbers, leases, tax records and identity documents out of the form and LINE. We’ll arrange a secure transfer separately if documents are needed.",
    fees: "How many months of extra rent would cover legal fees?",
    example: "Suppose monthly rent rises from JPY 200,000 to JPY 230,000. With full payments for 24 months, the extra JPY 30,000 per month adds up to JPY 720,000. Assume the initial legal fee and success fee together, including tax, equal 12 or 18 months of extra rent. Subtract JPY 360,000 or JPY 540,000 in fees alone and JPY 360,000 or JPY 180,000 remains, respectively.",
    assumptions: "The figures are illustrative. Actual fees and negotiation times vary, and you may never recover the cost. Ask for a quote including appraisal costs, expenses and additional charges. The balance excludes extra management fees, vacancy, repairs and taxes, so it is not net profit.",
    article: "Read the rent review guide and compare both fee scenarios",
    faqHeading: "Questions from property owners",
    faq: [
      { q: "Can I ask before renewal?", a: "Yes. Check the last rent agreement date as well as the renewal date and look for any period during which increases are barred." },
      { q: "Can I match a nearby listing?", a: "Asking rent alone cannot answer that. Look at signed rents, lease terms and how the current rent was agreed." },
      { q: "What if we can’t agree?", a: "You could leave the rent unchanged and reassess it when the tenant moves out. Consult a lawyer about formal claims or mediation." },
      { q: "How do I compare quotes?", a: "Divide each quote by the monthly increase and compare the result with the months you expect to keep the property after the change. No increase means no extra rent to cover the cost." },
      { q: "Do I need to change property managers?", a: "You can compare options with your current manager in place. Check which tasks and fees your agreement covers." },
    ],
    rolesHeading: "Who handles each part?",
    roles: "Yotsuba Real Estate Co., Ltd. researches local rents and sales, organizes information and compares income and expenses in Chinese. We also find tenants, manage rentals and broker sales.",
    scope: "Lawyers handle legal advice, negotiations in disputes, mediation and litigation. Real estate appraisers provide formal valuations. You contract with and pay each professional directly against separate invoices. There are no referral fees, shared fees or bundled charges.",
    disclaimer: "This is general information. Consult a lawyer about legal questions or negotiations in your case.",
  },
};
