import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { LABOR_COLUMNS_SEED } from "@/lib/data/labor-columns-seed";
import { REALESTATE_COLUMNS_DAILY_SEED } from "@/lib/data/realestate-columns-daily-seed";
import { SOUZOKU_LEGAL_COLUMNS_SEED } from "@/lib/data/souzoku-legal-columns-seed";

const load = createRequire(import.meta.url)("../../../scripts/column-data-loader.cjs") as (s: string) => string;

it.each([
  ["labor-columns", "LABOR_COLUMNS_SEED", LABOR_COLUMNS_SEED],
  ["realestate-columns-daily", "REALESTATE_COLUMNS_DAILY_SEED", REALESTATE_COLUMNS_DAILY_SEED],
  ["souzoku-legal-columns", "SOUZOKU_LEGAL_COLUMNS_SEED", SOUZOKU_LEGAL_COLUMNS_SEED],
] as const)("preserves all fields, translations and order in %s", (stem, name, original) => {
  const result = load(readFileSync("src/lib/data/" + stem + "-seed.ts", "utf8"));
  const prefix = "export const " + name + " = JSON.parse(";
  expect(result.startsWith(prefix) && result.endsWith(");")).toBe(true);
  const serialized = JSON.parse(result.slice(prefix.length, -2));
  expect(serialized === JSON.stringify(original)).toBe(true);
});

it("rejects unrecognized input and extra runtime exports", () => {
  for (const source of ["", "export const DATA: Item[] = {};", "export const DATA: Item[] = []; export const MORE = 1;"]) {
    expect(() => load(source)).toThrow();
  }
});
