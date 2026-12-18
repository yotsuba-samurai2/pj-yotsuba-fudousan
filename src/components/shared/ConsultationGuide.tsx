import { Building2, ChevronDown, House, UsersRound, HandHeart } from "lucide-react";
import type { LangCode } from "@/config/languages";
import { INDEPENDENT_NOTES, INDEPENDENT_NOTES_TRIPLE } from "@/lib/cross-links";
import { addLocalePrefix } from "@/lib/locale";
import { SR_LAUNCHED, TENANT, type BusinessKey } from "@/lib/shared/office";
import { SR_OFFICE_NAME_ZH, SR_OFFICE_NAME_ZH_TW } from "@/lib/shared/sr-name";
import { guideHref, GUIDE_LABEL, GUIDE_TOPICS, guideRoutes, type GuideOrigin, type GuideTopic } from "@/lib/shared/consultation-guide";
import { brandVar } from "@/lib/tenant-theme";
import { GuideLink, GuideTopicPanel } from "./GuideLink";

type Service = typeof guideRoutes[number]["service"];
type Copy = {
  lead: string;
  contact: string;
  office: Record<BusinessKey, string>;
  task: Record<Service, string>;
};

// Keep the task links, office labels and reviewed notes in server-rendered HTML.
const copy: Record<LangCode, Copy> = {
  ja: {
    lead: "いま必要なことを選ぶと、担当窓口と相談フォームが分かります。",
    contact: "相談する",
    office: { realestate: TENANT.realestate.name, legal: TENANT.legal.name, labor: TENANT.labor.name },
    task: {
      "/souzoku": "実家を貸す・売る・管理する",
      "/legal/services/inheritance": "戸籍を集め、相続手続きの書類を整える",
      "/toushi": "店舗や事務所に使える物件を探す",
      "/legal/services/company": "会社設立の書類や営業許可を相談する",
      "/labor/services/saiyo": "求人票や雇用条件を整える",
      "/toushi/group-home": "グループホームに使える物件を探す",
      "/legal/services/shogai-fukushi": "障害福祉サービスの指定申請を準備する",
      "/labor/services/jinin-kijun-roumu": "職員の配置や勤務体制を相談する",
      "/shataku": "勤務先に通いやすい借り上げ社宅を探す",
      "/legal/services/visa": "在留資格の申請・変更について相談する",
      "/labor/services/gaikokujin-koyo": "外国人社員の雇用契約や社会保険を確認する",
    },
  },
  "zh-tw": {
    lead: "選擇目前的需求，查看負責的單位或直接開啟諮詢表單。",
    contact: "填寫諮詢表",
    office: { realestate: "四葉不動產", legal: "四葉行政書士事務所", labor: SR_OFFICE_NAME_ZH_TW },
    task: {
      "/souzoku": "出租、出售或管理繼承的住宅",
      "/legal/services/inheritance": "申請戶籍謄本並準備繼承文件",
      "/toushi": "尋找適合開店或辦公的物件",
      "/legal/services/company": "諮詢公司設立文件及營業許可",
      "/labor/services/saiyo": "準備徵才公告及聘僱條件",
      "/toushi/group-home": "尋找適合設立團體家屋的物件",
      "/legal/services/shogai-fukushi": "準備日本障礙福利服務的指定申請",
      "/labor/services/jinin-kijun-roumu": "諮詢人力配置及排班",
      "/shataku": "尋找通勤方便的公司承租宿舍",
      "/legal/services/visa": "諮詢在留資格的申請及變更",
      "/labor/services/gaikokujin-koyo": "確認外籍員工的勞動契約與社會保險",
    },
  },
  zh: {
    lead: "选择当前需求，查看负责的机构或直接打开咨询表。",
    contact: "填写咨询表",
    office: { realestate: "四叶不动产", legal: "四叶行政书士事务所", labor: SR_OFFICE_NAME_ZH },
    task: {
      "/souzoku": "出租、出售或管理继承的住房",
      "/legal/services/inheritance": "收集户籍材料并准备继承手续文件",
      "/toushi": "寻找适合开店或办公的房源",
      "/legal/services/company": "咨询公司设立文件和营业许可",
      "/labor/services/saiyo": "准备招聘信息和录用条件",
      "/toushi/group-home": "寻找适合开办残障人士集体生活设施的房源",
      "/legal/services/shogai-fukushi": "准备日本残障福利服务机构的指定申请",
      "/labor/services/jinin-kijun-roumu": "咨询人员配置和排班",
      "/shataku": "寻找通勤方便的公司租赁住房",
      "/legal/services/visa": "咨询在留资格的申请和变更",
      "/labor/services/gaikokujin-koyo": "确认外籍员工的劳动合同和社会保险",
    },
  },
  en: {
    lead: "Choose a situation to see who handles each task and contact that office directly.",
    contact: "Contact office",
    office: { realestate: "Yotsuba Real Estate", legal: "Yotsuba Gyoseishoshi Office", labor: "Yotsuba Sharoushi Office" },
    task: {
      "/souzoku": "Rent out, sell or manage an inherited home",
      "/legal/services/inheritance": "Gather family records and prepare inheritance documents",
      "/toushi": "Find a shop or office to rent",
      "/legal/services/company": "Discuss company formation documents and business permits",
      "/labor/services/saiyo": "Prepare job postings and employment terms",
      "/toushi/group-home": "Find a property for a group home",
      "/legal/services/shogai-fukushi": "Apply for designation as a disability service provider",
      "/labor/services/jinin-kijun-roumu": "Plan staffing and shift coverage",
      "/shataku": "Find company housing within commuting distance",
      "/legal/services/visa": "Apply for or change a status of residence",
      "/labor/services/gaikokujin-koyo": "Review contracts and social insurance for international hires",
    },
  },
};

const icons = { inheritance: House, hiring: UsersRound, welfare: HandHeart, opening: Building2 };
const order: Record<GuideOrigin, GuideTopic[]> = {
  realestate: ["inheritance", "opening", "welfare", "hiring"],
  legal: ["opening", "inheritance", "hiring", "welfare"],
  labor: ["hiring", "welfare", "opening", "inheritance"],
  profile: ["inheritance", "opening", "welfare", "hiring"],
};

type Props = { source: GuideOrigin; locale: LangCode; launched?: boolean };

export function ConsultationGuide({ source, locale, launched = SR_LAUNCHED }: Props) {
  const c = copy[locale];
  const note = (launched ? INDEPENDENT_NOTES_TRIPLE : INDEPENDENT_NOTES)[locale];
  return (
    <section id="consultation-guide" aria-labelledby="guide-heading" className="mt-10 scroll-mt-24">
      <h2 id="guide-heading" className="font-serif text-2xl font-semibold leading-snug text-ink">{GUIDE_LABEL[locale]}</h2>
      <p className="mt-2 text-sm leading-6 text-text-muted">{c.lead}</p>
      <div className="mt-4 divide-y divide-border border-y border-border">
        {order[source].map(topic => {
          const Icon = icons[topic];
          const rows = guideRoutes.filter(r => r.topic === topic && (launched || r.business !== "labor"));
          return (
            <GuideTopicPanel key={topic} event={{ guide_source: source, guide_topic: topic, language: locale }}>
              <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 py-3 font-semibold leading-6 text-ink hover:text-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
                <Icon aria-hidden="true" size={21} strokeWidth={1.6} className="shrink-0 text-primary-dark" />
                {GUIDE_TOPICS[locale][topic]}
                <ChevronDown aria-hidden="true" size={18} className="ml-auto shrink-0 group-open:rotate-180" />
              </summary>
              <ul className="mb-4 divide-y divide-border rounded-lg bg-surface px-4">
                {rows.map(({ business, intent, service }) => {
                  const event = { guide_source: source, guide_topic: topic, business, language: locale };
                  const form = addLocalePrefix(TENANT[business].contactHref, locale)
                    + "?intent=" + intent + "&guide=" + source + "." + topic + "#contact-form";
                  return (
                    <li key={business} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
                      <div className="min-w-0 flex-[1_1_16rem] border-l-[3px] pl-3" style={{ borderColor: brandVar(business) }}>
                        <p className="text-xs leading-5 text-text-muted">{c.office[business]}</p>
                        <GuideLink href={guideHref(addLocalePrefix(service, locale) + "?via=" + source + "." + topic)} event={{ ...event, action: "service" }}
                          className="inline-flex min-h-11 items-center py-1 text-sm font-medium leading-6 text-ink underline decoration-current/40 underline-offset-4 hover:text-primary-dark focus-visible:outline-2">
                          {c.task[service]}
                        </GuideLink>
                      </div>
                      <GuideLink href={guideHref(form)} event={{ ...event, action: "contact" }}
                        label={[c.contact, c.office[business], c.task[service]].join(" · ")}
                        className="inline-flex min-h-11 min-w-32 items-center justify-center rounded-lg border border-primary-dark px-4 py-2 text-sm font-semibold text-primary-dark hover:bg-primary-tint focus-visible:outline-2 focus-visible:outline-offset-2">
                        {c.contact}
                      </GuideLink>
                    </li>
                  );
                })}
              </ul>
            </GuideTopicPanel>
          );
        })}
      </div>
      <p className="mt-3 text-xs leading-6 text-text-muted">{note}</p>
    </section>
  );
}
