import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const TRACKS = [
  { name: "不動産仲介｜文京区の学区", ids: ["q01", "q02", "q03", "q04", "q05", "q06", "q08"] },
  { name: "国内相続｜相続不動産", ids: ["q15", "q16", "q17"] },
  { name: "国際相続｜既存定点は台湾華語のみ", ids: ["q22"] },
  { name: "指名検索｜比較指標から分離", ids: ["q07", "q27", "q28"] },
];

export function hostKey(value) {
  if (typeof value !== "string") return "";
  const h = value.trim().toLowerCase().replace(/^www\./, "").replace(/\.$/, "");
  return /^(?:[a-z0-9-]+\.)+[a-z]{2,}$/.test(h) ? h : "";
}

function safeSource(input, host) {
  try {
    const url = new URL(input);
    if (url.protocol !== "https:" || url.username || url.password || url.port || hostKey(url.hostname) !== host) return "";
    return url.href;
  } catch { return ""; }
}

function owned(host, url) {
  return ["luck428.com", "samurai.co.jp"].some(x => host === x || host.endsWith("." + x)) ||
    (host === "note.com" && /^\/luck428(?:\/|$)/.test(url ? new URL(url).pathname : ""));
}

const markdown = value => String(value).replace(/[\r\n]+/g, " ").replace(/[<>|]/g, c =>
  ({ "<": "&lt;", ">": "&gt;", "|": "&#124;" })[c]);
const count = (rows, key) => rows.filter(r => r[key] === 1).length;
const ratio = (n, d) => d ? `${n}/${d}` : "未計測";
const trackOf = id => TRACKS.find(t => t.ids.includes(id));

export function buildCompetitorReport(rows, questions, registry) {
  const questionById = new Map(questions.map(q => [q.id, q]));
  const registryByHost = new Map(registry.map(r => [r.host, r]));
  const cohorts = new Map();
  for (const row of rows) {
    if (!row || !/^\d{4}-\d{2}-\d{2}$/.test(row.date) || !questionById.has(row.qid) || !trackOf(row.qid)) continue;
    const key = JSON.stringify([row.date, row.engine, row.model]);
    if (!cohorts.has(key)) cohorts.set(key, new Map());
    const record = cohorts.get(key);
    if (record.has(row.qid)) throw new Error(`重複計測: ${key}/${row.qid}`);
    record.set(row.qid, row);
  }
  const report = [
    "# 四葉｜競合・引用元の比較",
    "",
    "既存のAI定点の保存済み回答を再集計。検索順位、顧客の実体験、施策効果を示すものではない。データ取得・外部送信は行わない。",
    "第三者出典＝自社サイト以外。競合・専門家・公的機関・ポータルを区別。引用として出現した回答数と、本文の根拠として使われた回答数を分ける。",
    "同じ回答内の同一ホストは1回。欠測は×にせず、別日や別モデルは合算しない。出典の実体URLを特定できない場合はリンクなし。",
  ];
  if (cohorts.size === 0) report.push("", "利用できる保存済み計測なし。");
  for (const key of [...cohorts.keys()].sort().reverse()) {
    const [date, engine, model] = JSON.parse(key);
    const batch = cohorts.get(key);
    report.push("", `## ${markdown(date)}｜${markdown(engine ?? "不明")} / ${markdown(model ?? "不明")}`);
    for (const track of TRACKS) {
      const present = track.ids.map(id => batch.get(id)).filter(Boolean);
      const measured = present.filter(r => r.measured === 1);
      report.push("", `### ${track.name}`, "",
        `計測 ${measured.length}/${track.ids.length}・自社引用 ${ratio(count(measured, "cite"), measured.length)}・自社名指し ${ratio(count(measured, "named"), measured.length)}`,
        "", "| 設問 | 計測 | 自社引用 | 自社名指し |", "| --- | --- | --- | --- |");
      const tally = new Map();
      for (const id of track.ids) {
        const row = batch.get(id);
        const ok = row?.measured === 1;
        report.push(`| ${id} ${markdown(questionById.get(id)?.q ?? "設問情報なし")} | ${ok ? "済" : "欠測"} | ${ok ? row.cite === 1 ? "○" : "×" : "—"} | ${ok ? row.named === 1 ? "○" : "×" : "—"} |`);
        if (!ok) continue;
        for (const item of Array.isArray(row.chunks) ? row.chunks : []) {
          if (!item || typeof item !== "object") continue;
          const host = hostKey(item.host);
          if (!host || host === "vertexaisearch.cloud.google.com") continue;
          const url = safeSource(item.url, host);
          if (owned(host, url)) continue;
          if (!tally.has(host)) tally.set(host, { ids: new Set(), supported: new Set(), links: new Map() });
          const hit = tally.get(host);
          hit.ids.add(id);
          if (item.supported === true) hit.supported.add(id);
          if (url) hit.links.set(url, Boolean(hit.links.get(url) || item.supported === true));
        }
      }
      if (!tally.size) { report.push("", "第三者出典：記録なし。"); continue; }
      report.push("", "| 第三者の出典 | 種別 | 回答に出現 | 根拠として使用 | 設問ID | 出典URL（最大3件） |", "| --- | --- | ---: | ---: | --- | --- |");
      for (const [host, hit] of [...tally].sort(([ha, a], [hb, b]) => b.supported.size - a.supported.size || b.ids.size - a.ids.size || ha.localeCompare(hb))) {
        const links = [...hit.links].sort(([ua, a], [ub, b]) => Number(b) - Number(a) || ua.localeCompare(ub))
          .slice(0, 3).map(([url], i) => `[${i + 1}](<${url.replaceAll("|", "%7C")}>)`).join(" ");
        report.push(`| ${host} | ${markdown(registryByHost.get(host)?.role ?? "未分類")} | ${hit.ids.size} | ${hit.supported.size} | ${[...hit.ids].join(", ")} | ${links || "URL未解決"} |`);
      }
    }
  }
  if (registry.some(x => x.publicPage)) report.push("", "## 公開ページの照合と改善優先度", "", "以下はWebで別途確認した情報。AIで引用された実績、有料掲載や提携の可否とは区別する。");
  for (const item of registry.filter(x => x.publicPage)) {
    const url = safeSource(item.publicPage, item.host);
    if (!url) continue;
    report.push(`- **${markdown(item.name)}**（${markdown(item.role)}、確認 ${markdown(item.checked)}）[確認ページ](<${url}>): ${markdown(item.observation)} → ${markdown(item.action)}`);
  }
  return report.join("\n") + "\n";
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const [dir, privateRegistry] = process.argv.slice(2);
  if (!dir || process.argv.length > 4) {
    process.stderr.write("使い方: node scripts/ai-visibility/competitors.mjs <保存済み回答のディレクトリ> [非公開の出典分類JSON]\n");
    process.exit(2);
  }
  const rows = readdirSync(dir).filter(x => /^\d{4}-\d{2}-\d{2}\.jsonl$/.test(x)).sort()
    .flatMap(file => readFileSync(join(dir, file), "utf8").split(/\r?\n/).filter(x => x.trim()).map(line => JSON.parse(line)));
  const questions = JSON.parse(readFileSync(new URL("./questions.json", import.meta.url), "utf8")).questions;
  const registry = privateRegistry ? JSON.parse(readFileSync(privateRegistry, "utf8")) : [];
  if (!Array.isArray(registry)) throw new TypeError("出典分類はJSON配列で指定してください");
  process.stdout.write(buildCompetitorReport(rows, questions, registry));
}
