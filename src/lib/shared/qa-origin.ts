/** Fixed Q&A codes only. Not a referrer URL, personal identifier, or routing instruction. */
const pages: Record<string, string> = {
  "03.01": "銀行の相続届と協議書",
  "03.02": "証明書の取得時期",
  "03.03": "法定相続情報一覧図",
  "03.04": "来店前の署名",
  "03.05": "納税管理人",
  "03.06": "記載のない預金",
  "03.08": "銀行2行に出す法定相続情報一覧図",
  "04.01": "印鑑の紛失",
  "04.02": "転居後の印鑑登録",
  "04.03": "氏名の表記差",
  "04.04": "印鑑証明の代理取得",
  "04.05": "印鑑と証明書",
  "04.06": "海外居住者と国内連絡先",
  "04.07": "印鑑証明書の通数と用途",
};

export function qaOrigin(raw: unknown, business: string) {
  if (typeof raw !== "string" || raw.length > 18) return;
  const match = /^(0[34])\.(0[1-8])\.(ja|zh-tw|en|zh)\.(doc|home)$/.exec(raw);
  if (!match || match[0] !== raw) return;
  const [, site, id, language, button] = match;
  if (business !== (button === "doc" ? "legal" : "realestate")) return;
  const page = site + "." + id;
  if (!Object.hasOwn(pages, page)) return;
  return {
    code: raw,
    label: (site === "03" ? "国際相続ドットコム" : "台湾日本相続センター") + " ／ " +
      pages[page] + " ／ " + (button === "doc" ? "書類" : "物件") + " (" + raw + ")",
    metrics: { qa_site: site, qa_page: page, qa_language: language, qa_button: button },
  };
}

export function qaEntry(sp: URLSearchParams, business: string) {
  if (sp.getAll("qa").length !== 1 || sp.getAll("intent").length !== 1 ||
      sp.get("intent") !== (business === "legal" ? "souzoku-legal" : "souzoku") ||
      ["guide", "via", "listing"].some(name => sp.has(name))) return;
  return qaOrigin(sp.get("qa"), business);
}
