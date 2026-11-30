import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import InvestorPage from "../../app/toushi/[portal]/page";
import { investorCopy } from "../../app/toushi/[portal]/copy";
import { investorEmail, investorLocales, type InvestorLocale } from "../investor-locales";
import { COOKIE, OVERVIEW_COOKIE, hashCode } from "../investor-lounge";

const state = vi.hoisted(() => ({ token: "", shared: false }));
vi.mock("next/headers", () => ({ cookies: async () => ({
  get: (key: string) => key === COOKIE && state.token ? { value: state.token }
    : key === OVERVIEW_COOKIE && state.shared ? { value: "fixture-shared" } : undefined,
}) }));
// Mock only the additional DB control layer here; preserve real cookie verification.
vi.mock("@/lib/investor-invite-control", async () => {
  const { getMember } = await vi.importActual<typeof import("../investor-lounge")>("@/lib/investor-lounge");
  return { authorizeInvestorMember: async (token?: string) => getMember(token) };
});
vi.mock("@/lib/investor-audit", () => ({
  authorizeInvestorOverviewActor: async (token?: string) => token === "fixture-shared" ? "overview-fixture" : null,
  auditInvestorView: async () => true,
}));

const portal = "folia-aurea-123456";
const member = { id: "fixture-member", name: "Fixture Member", email: "fixture@example.test",
  inviteHash: hashCode("fixture-invite"), expiresAt: "2099-01-01T00:00:00Z", documents: [] };
const listing = { id: "fixture-property", title: { ja: "架空物件", en: "Test property", zh: "测试房源", "zh-tw": "測試物件" },
  summary: { ja: "架空の概要", en: "Fixture overview", zh: "测试概要", "zh-tw": "測試概要" },
  kind: "land", priceYen: 1, approvedForQr: true };
const expected = {
  ja: { title: "どんな物件をお探しですか？", time: "1週間程度を目安", policy: "主に非公開物件をご案内しています", fields: ["物件の種類：", "予算：", "希望エリア：", "希望時期：", "譲れない条件："] },
  en: { title: "What kind of property are you looking for?", time: "about a week", policy: "Most listings here are off-market", fields: ["Property type:", "Budget:", "Preferred area:", "Time frame:", "Must-haves:"] },
  zh: { title: "您想找什么样的房源？", time: "一周左右", policy: "这里主要介绍非公开房源", fields: ["房产类型：", "预算：", "意向区域：", "期望时间：", "必备条件："] },
  "zh-tw": { title: "您想找什麼樣的物件？", time: "一週左右", policy: "這裡以未公開物件為主", fields: ["物件類型：", "預算：", "希望區域：", "希望時程：", "必要條件："] },
};
async function visit(query: Record<string, string>) {
  return renderToStaticMarkup(await InvestorPage({ params: Promise.resolve({portal}), searchParams: Promise.resolve(query) }));
}
function band(html: string) {
  const matches = html.match(/<section\b[^>]*aria-labelledby="property-search-title"[^>]*>[\s\S]*?<\/section>/g);
  expect(matches).toHaveLength(1);
  return matches![0];
}
function checkDraft(html: string, locale: InvestorLocale) {
  const block = band(html);
  const matches = [...block.matchAll(/href="(mailto:[^"]+)"/g)];
  expect(matches).toHaveLength(1);
  const url = new URL(matches[0][1].replaceAll("&amp;", "&"));
  expect(url.pathname).toBe(investorEmail);
  expect([...url.searchParams.keys()]).toEqual(["subject", "body"]);
  expect(url.searchParams.get("subject")).toMatch(/ \[YOTSUBA-REQUEST\]$/);
  expect(url.searchParams.get("body")!.split("\r\n").slice(-5)).toEqual(expected[locale].fields);
  expect(block).toContain(expected[locale].title);
  expect(block).toContain(expected[locale].time);
  expect(block).not.toMatch(/fixture-|folia-aurea|example\.test|<form|<script/);
  // A webmail user can expand the manual draft and use the same tagged subject and recipient.
  expect(block).toContain("<details");
  expect(block).toContain(url.searchParams.get("subject"));
  return url.href;
}

beforeEach(() => {
  vi.stubEnv("INVESTOR_PATH_LABEL", "123456");
  vi.stubEnv("INVESTOR_SESSION_KEY", "1".repeat(64));
  vi.stubEnv("INVESTOR_GRANTS", JSON.stringify([member]));
  vi.stubEnv("INVESTOR_QR_ITEMS", JSON.stringify([listing]));
  vi.stubEnv("INVESTOR_CATALOG_SOURCE", "env"); // never query a live catalog
  vi.stubEnv("INVESTOR_LOCAL_DEMO", "0");
  state.token = "";
  state.shared = false;
});
afterEach(() => vi.unstubAllEnvs());

it.each(investorLocales)("%s: sign-in and shared catalog, and a card’s detail share a generic request, not a materials request", async lang => {
  const query = { lang };
  const login = await visit({ ...query, view: "private", item: listing.id });
  const href = checkDraft(login, lang);
  expect(login).toContain('id="folia-signin-title"');
  expect(login).not.toContain(listing.title[lang]);
  expect(login).not.toContain(expected[lang].policy);
  state.shared = true;
  const shared = await visit({ ...query, view: "members" });
  expect(checkDraft(shared, lang)).toBe(href);
  expect(shared).toContain(expected[lang].policy);
  const list = shared;
  expect(checkDraft(list, lang)).toBe(href);
  expect(list).toContain(expected[lang].policy);
  expect(list.indexOf('id="property-search-title"')).toBeLessThan(list.indexOf('id="overview-title"'));
  const card = list.match(/href="([^"]*\bitem=fixture-property)"/);
  expect(card).not.toBeNull();
  const detail = await visit(Object.fromEntries(new URL(card![1].replaceAll("&amp;", "&"), "https://example.test").searchParams));
  expect(detail).toContain("<h1>" + listing.title[lang] + "</h1>");
  expect(detail).not.toContain(expected[lang].policy);
  expect(checkDraft(detail, lang)).toBe(href);
  // Existing item-specific contact still refers to the selected listing and has no criteria tag.
  expect(detail).toContain(encodeURIComponent(investorCopy(lang, "requestSubject") + " [" + listing.id + "]"));
  expect(detail).toContain('id="request-heading"');
});

it("leaves local demo requests as readable examples instead of opening an addressed message", async () => {
  vi.stubEnv("NODE_ENV", "development");
  vi.stubEnv("INVESTOR_LOCAL_DEMO", "1");
  const block = band(await visit({ lang: "ja" }));
  expect(block).toContain("リクエストメールの見本を見る");
  expect(block).not.toContain("mailto:");
  expect(block).toContain("[YOTSUBA-REQUEST]");
});

it("orders the entrance as motto, login, property request and information handling",async()=>{
 const html=await visit({});
 const parts=["私たちのモットーは利他です。","club-login-heading","property-search-title","folia-discretion"];
 const positions=parts.map(part=>html.indexOf(part));
 expect(positions.every((x,i)=>x>=0 && (!i || x>positions[i-1]))).toBe(true);
 expect(html).not.toContain("いつもお世話になっております。四葉不動産の浦松です。");
 expect(html).not.toContain("不正利用防止のため、識別ID");
 expect(html).not.toContain('value="email-start"');
 const login=html.match(/<form[^>]*action="[^"]+\/session"[^>]*>([\s\S]*?)<\/form>/)?.[1]??"";
 expect(login.match(/name="email"/g)).toHaveLength(1);
 expect(login).not.toMatch(/name="invite"|name="code"/);
});
