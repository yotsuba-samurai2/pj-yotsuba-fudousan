import type { LangCode } from "@/config/languages";

const routes = {
  "taiwan-inkan-shomei-isan-bunkatsu": [
    ["taiwan/qa", "seal-or-certificate", "seal"],
    ["qa", "bank-form-or-agreement", "bank"],
  ],
  "taiwan-koseki-jokoseki-shutoku": [
    ["taiwan/qa", "name-character-check", "name"],
    ["qa", "certified-heir-list", "list"],
  ],
} as const;

const labels = {
  ja: {
    heading: "台湾の家族と書類をそろえるときのQ&A",
    seal: "「印鑑を送って」と言われたら、印鑑証明書か押印済みの書類か、どう聞き返す？",
    bank: "銀行から届いた「相続届」と遺産分割協議書はどう違う？",
    name: "台湾の戸籍は「黃」、日本の協議書は「黄」。署名の前に誰に確認する？",
    list: "法定相続情報一覧図があれば、台湾の家族の印鑑証明書は省ける？",
  },
  "zh-tw": {
    heading: "和台灣家人一起備妥文件時的常見問題",
    seal: "家人說要「寄印章」，該怎麼問清楚是要印鑑證明還是蓋好章的文件？",
    bank: "日本銀行寄來的「相続届」和遺產分割協議書有什麼不同？",
    name: "台灣戶籍寫「黃」，日本的協議書寫「黄」，簽名前要先向誰確認？",
    list: "已有日本的「法定相続情報一覧図」，台灣家人還要辦印鑑證明嗎？",
  },
  zh: {
    heading: "与台湾家人一起准备文件时的常见问题",
    seal: "家人说要“寄印章”，怎么问清楚需要印鉴证明还是盖好章的文件？",
    bank: "日本银行寄来的“相続届”和遗产分割协议书有什么区别？",
    name: "台湾户籍上写的是“黃”，日本的协议书上写的是“黄”，签字前该向谁确认？",
    list: "已有日本的“法定相続情報一覧図”，台湾家人还需要办理印鉴证明吗？",
  },
  en: {
    heading: "Preparing documents with family in Taiwan",
    seal: "When a relative asks for a seal, do they need a seal certificate or a stamped document?",
    bank: "How does a Japanese bank’s inheritance form differ from an estate division agreement?",
    name: "The household record says 黃 but the draft agreement says 黄. Who can check before I sign?",
    list: "With a certified list of heirs, does my family in Taiwan still need a seal certificate?",
  },
} satisfies Record<LangCode, Record<"heading" | "seal" | "bank" | "name" | "list", string>>;

export function TaiwanInheritanceQuestions({ slug, locale }: { slug: string; locale: LangCode }) {
  if (!Object.hasOwn(routes, slug)) return null;
  const copy = labels[locale];
  return (
    <aside aria-label={copy.heading} className="my-8 rounded-xl border border-border bg-transparent p-5">
      <h2 className="text-lg font-semibold leading-relaxed">{copy.heading}</h2>
      <ul className="mt-2 divide-y divide-border">
        {routes[slug as keyof typeof routes].map(([base, path, key]) => (
          <li key={path}>
            <a className="block py-3 leading-7 text-primary-dark underline underline-offset-4"
              href={`https://japaninheritance.com/${base}/${locale}/${path}/`}>{copy[key]}</a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
