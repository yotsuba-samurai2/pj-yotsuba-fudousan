import { test } from "node:test";
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
import { buildCompetitorReport, hostKey } from "./competitors.mjs";

const questions = [{ id: "q01", q: "学区の相談先" }, { id: "q02", q: "学校の賃貸" }, { id: "q07", q: "指名" }];
const row = (qid, overrides = {}) => ({ date: "2026-11-14", engine: "sample", model: "A", qid,
  measured: 1, cite: 0, named: 0, chunks: [], ...overrides });
const chunk = (host, supported, url = `https://${host}/a`) => ({ host, supported, url });

test("deduplicates the same host per answer, distinguishing citation and use", () => {
  const rows = [
    row("q01", { chunks: [chunk("www.example.com", false), chunk("example.com", true),
      chunk("luck428.com", true), chunk("note.com", true, "https://note.com/luck428/n/a")] }),
    row("q02", { chunks: [chunk("example.com", false), chunk("note.com", true, "https://note.com/luck428other/n/a")] }),
  ];
  const report = buildCompetitorReport(rows, questions, [{ host: "example.com", role: "競合候補" }]);
  assert.match(report, /example\.com \| 競合候補 \| 2 \| 1 \| q01, q02/);
  assert.match(report, /note\.com \| 未分類 \| 1 \| 1 \| q02/);
  assert.doesNotMatch(report, /luck428\.com|note\.com\/luck428\/n/);
});

test("separates dates, models and branded prompts; missing or absent are excluded from totals", () => {
  const report = buildCompetitorReport([
    row("q01", { cite: 1 }),
    row("q02", { measured: 0, cite: 1 }),
    row("q07", { cite: 1, named: 1 }),
    row("q01", { model: "B", cite: 0 }),
    row("q01", { date: "2026-11-15", cite: 1 }),
  ], questions, []);
  assert.match(report, /計測 1\/7・自社引用 1\/1/);
  assert.match(report, /q02 学校の賃貸 \| 欠測 \| — \| —/);
  assert.equal((report.match(/^## 2026/gm) ?? []).length, 3);
  assert.match(report, /指名検索｜比較指標から分離/);
});

test("does not link mismatched or unverified destinations", () => {
  assert.equal(hostKey(" WWW.Example.com. "), "example.com");
  const report = buildCompetitorReport([row("q01", { chunks: [
    chunk("example.com", true, "https://elsewhere.com/a"),
    chunk("example.com", false, "javascript:alert(1)"),
    chunk("example.com", false, "https://user:secret@example.com/a"),
    chunk("vertexaisearch.cloud.google.com", true),
  ] })], questions, []);
  assert.match(report, /example\.com \| 未分類 \| 1 \| 1 \| q01 \| URL未解決/);
  assert.doesNotMatch(report, /elsewhere|javascript|secret|vertexaisearch/);
});

test("duplicates in the same cohort fail instead of being silently counted", () => {
  assert.throws(() => buildCompetitorReport([row("q01"), row("q01")], questions, []), /重複計測/);
});

test("CLI requires an explicit input location and does not discover a registry implicitly", () => {
  const script = fileURLToPath(new URL("./competitors.mjs", import.meta.url));
  const dir = mkdtempSync(join(tmpdir(), "yotsuba-public-fixture-"));
  try {
    const noInput = spawnSync(process.execPath, [script], { encoding: "utf8" });
    assert.equal(noInput.status, 2);
    assert.equal(noInput.stdout, "");
    writeFileSync(join(dir, "2026-01-01.jsonl"), JSON.stringify(row("q01", {
      chunks: [chunk("example.org", true)] })) + "\n");
    const registry = join(dir, "local-registry.json");
    writeFileSync(registry, JSON.stringify([{ host: "example.org", role: "テスト分類" }]));
    const noRegistry = spawnSync(process.execPath, [script, dir], { encoding: "utf8" });
    assert.equal(noRegistry.status, 0);
    assert.match(noRegistry.stdout, /example\.org \| 未分類/);
    assert.doesNotMatch(noRegistry.stdout, /テスト分類|改善優先度/);
    const withRegistry = spawnSync(process.execPath, [script, dir, registry], { encoding: "utf8" });
    assert.equal(withRegistry.status, 0);
    assert.match(withRegistry.stdout, /example\.org \| テスト分類/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
