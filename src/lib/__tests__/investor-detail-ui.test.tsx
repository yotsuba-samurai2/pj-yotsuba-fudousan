import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import InvestorPage from "../../app/toushi/[portal]/page";
import { investorCopy } from "../../app/toushi/[portal]/copy";
import { investorLocales } from "../investor-locales";
import { OVERVIEW_COOKIE, issueMemberOverview, investorEmailDigest, overviewSessionDigest } from "../investor-lounge";

// Use the real page, URL handling, catalog schema, member session and gallery filter.
// Substitute only the request cookie jar and DB-backed audit/overview I/O.
const session = vi.hoisted(() => ({ token:"", audit:true }));
vi.mock("next/headers", () => ({cookies: async () => ({
  get: (key:string) => key === OVERVIEW_COOKIE && session.token ? {value:session.token} : undefined,
})}));
vi.mock("@/lib/investor-audit", () => ({
  auditInvestorView: async () => session.audit, authorizeInvestorOverviewActor: async (token?:string) => overviewSessionDigest(token) ? "overview-fixture" : null,
}));

const portal = "folia-aurea-123456";
const email = "member@example.test";
const title = {ja:"検証項目",en:"Test item",zh:"测试条目","zh-tw":"測試項目"};
const comments = {ja:"JA_NOTE",en:"EN_NOTE",zh:"ZH_NOTE","zh-tw":"TW_NOTE"};
const photo = (id:string, kind?:string, approved=true, redactionChecked=true) => ({
  id, kind, approved, redactionChecked, storageKey:"member-gallery/"+id+".png",
});
const listing = {id:"test-item",title,summary:title,kind:"residence",priceYen:12,approvedForQr:true,requiresNameUp:true,
  editorComment:comments,sourceBroker:"SYNTHETIC_INTERNAL_FIELD", photos:[
    photo("fixture-photo","photo"),photo("fixture-cg","cg"),photo("fixture-plan","floorplan"),photo("fixture-unknown"),
    photo("fixture-unchecked","floorplan",true,false),photo("fixture-held","photo",false),
  ]};
const base = "/"+portal+"?view=members";
async function render(href:string) {
  const url = new URL(href,"https://example.test");
  return renderToStaticMarkup(await InvestorPage({params:Promise.resolve({portal:url.pathname.slice(1)}),
    searchParams:Promise.resolve(Object.fromEntries(url.searchParams))}));
}
function detailHref(html:string) {
  const match = html.match(/<a\b[^>]*href="([^"]*[?&](?:amp;)?item=test-item)"/);
  expect(match, "the card links to the individual member detail page").not.toBeNull();
  return match![1].replaceAll("&amp;","&");
}
beforeEach(() => {
  vi.stubEnv("INVESTOR_PATH_LABEL","123456");
  vi.stubEnv("INVESTOR_SESSION_KEY","1".repeat(64));
  vi.stubEnv("INVESTOR_QR_ITEMS",JSON.stringify([listing]));
  vi.stubEnv("INVESTOR_CATALOG_SOURCE","env");
  session.token = issueMemberOverview(investorEmailDigest(email)!)!; session.audit=true;
});
afterEach(() => vi.unstubAllEnvs());

it.each(investorLocales)("%s: follows the card into its detail page with labeled, zoomable protected media",async locale => {
  const t = (key:Parameters<typeof investorCopy>[1]) => investorCopy(locale,key);
  const cards = await render(base+"&kind=residence&lang="+locale);
  expect(cards).toContain(t("viewPhotosPlans"));
  expect(cards).not.toContain(t("assignments"));
  expect(cards).not.toContain(comments[locale]);
  const url = detailHref(cards);
  expect(new URL(url,"https://example.test").searchParams.get("kind")).toBe("residence");
  const detail = await render(url);
  expect(detail).toContain("<h1>"+title[locale]+"</h1>");
  expect(detail).not.toContain(t("assignments"));
  for (const key of ["detail","photo","cg","floorplan","materialImage","editorComment","openImage","nameUpBadge"] as const) expect(detail).toContain(t(key));
  expect(detail).toContain(comments[locale]);
  for (const [code,value] of Object.entries(comments)) if(code!==locale) expect(detail).not.toContain(value);
  for (const id of ["fixture-photo","fixture-cg","fixture-plan","fixture-unknown"]) {
    expect(detail).toContain('href="/'+portal+'/thumb/test-item?photo='+id+'"');
  }
  expect(detail).toContain("#listing-test-item");
  for (const html of [cards,detail]) {
    expect(html).not.toMatch(/fixture-unchecked|fixture-held|member-gallery\/|SYNTHETIC_INTERNAL_FIELD/);
  }
});

it("does not publish empty comments, missing translations or imaginary media; legacy images keep a neutral label",async () => {
  vi.stubEnv("INVESTOR_QR_ITEMS",JSON.stringify([{...listing,editorComment:{ja:"JA_ONLY",en:" "},
    photos:[photo("fixture-held","photo",false),photo("fixture-unknown")]}]));
  const cards=await render(base+"&lang=en"); expect(cards).toContain("View images and details");
  const detail=await render(detailHref(cards));
  expect(detail).toContain("Listing image");
  expect(detail).not.toMatch(/A note from Uramatsu|JA_ONLY|Photograph|Floor plan|Architectural rendering|fixture-held/);
  vi.stubEnv("INVESTOR_QR_ITEMS",JSON.stringify([{...listing,photos:[],editorComment:undefined}]));
  const empty=await render(base); expect(empty).toContain("物件の詳細を見る");
  expect(empty).not.toContain("写真・間取り・詳細を見る");
  expect(await render(detailHref(empty))).not.toContain("浦松のひとこと");
});

it("uses only the approved cover and never promotes guessed, withdrawn or inaccessible content",async () => {
  vi.stubEnv("INVESTOR_QR_ITEMS",JSON.stringify([{...listing,photos:[photo("fixture-cg","cg")],
    thumbnail:{kind:"photo",approved:true,redactionChecked:false,storageKey:"member-thumbnails/unreviewed.png"}}]));
  const cards=await render(base); expect(cards).toContain("完成予想図・詳細を見る");
  expect(cards).not.toContain("実写写真");
  const href = detailHref(cards);
  for(const extra of [{closed:true},{approvedForQr:false}]) {
    vi.stubEnv("INVESTOR_QR_ITEMS",JSON.stringify([{...listing,...extra}]));
    expect(await render(href)).not.toMatch(/JA_NOTE|fixture-photo|検証項目|editor-note/);
  }
  vi.stubEnv("INVESTOR_QR_ITEMS",JSON.stringify([listing]));
  vi.stubEnv("INVESTOR_CATALOG_SOURCE","env");
  session.audit=false; expect(await render(href)).not.toMatch(/JA_NOTE|fixture-photo|検証項目|editor-note/);
  session.audit=true;
  session.token=""; expect(await render(href)).not.toMatch(/JA_NOTE|fixture-photo|検証項目|editor-note/);
});

it("shows the same approved range on the card and detail, never the internal sorting amount", async () => {
  const priceDisplay = {ja:"45億円以上50億円未満",en:"JPY 4.5 billion to under JPY 5 billion",zh:"45亿日元以上、不足50亿日元","zh-tw":"45億日圓以上、未滿50億日圓"};
  vi.stubEnv("INVESTOR_QR_ITEMS",JSON.stringify([{...listing,priceYen:4500000000,showExactPrice:false,priceDisplay}]));
  for (const locale of investorLocales) {
    const cards = await render(base+"&lang="+locale);
    const detail = await render(detailHref(cards));
    const price = new RegExp('<p class="[^"]*cardBudget[^"]*">([^<]+)</p>');
    expect(cards.match(price)?.[1]).toBe(priceDisplay[locale]);
    expect(detail.match(price)?.[1]).toBe(priceDisplay[locale]);
  }
});
