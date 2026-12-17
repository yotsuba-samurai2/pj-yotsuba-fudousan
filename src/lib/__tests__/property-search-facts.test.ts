import { describe, expect, it, vi } from "vitest";
import type { PublicProperty, RentalSpec } from "../property-shared";
import { propertySearchText, rentalSubtotal } from "../property-search-facts";
import { resolveListingInquiry } from "../listing-inquiry";
import { filterProperties } from "../property-filters";

const spec = {
  dealType: "rental", layout: "2LDK", exclusiveAreaSqm: 45.5, managementFee: "共益費 月額15,000円",
  accessText: "東京メトロ丸ノ内線 茗荷谷駅 徒歩6分", conditions: "未確認", buildingType: "マンション",
} as RentalSpec;
const room = {
  slug: "rent-unit-301", status: "published", dealType: "rental", title: "テスト 301", priceYen: 185000, access: [],
  locales: ["ja", "en", "zh-tw", "zh"], spec,
  translations: { en: { title: "Test 301", spec: {accessText: "6 min walk to Myogadani Station"} } },
} as unknown as PublicProperty;
describe("掲載データだけで成り立つ物件検索", () => {
  it.each(["共益費15,000円", "管理費・共益費として月額15,000円", "管理費 月額１５，０００円", "月額15000円"])("%s は管理費込みの予算で探せる", managementFee => {
    const property = { ...room, spec: {...spec, managementFee} };
    expect(rentalSubtotal(property)).toBe(200000);
    expect(filterProperties([property], { maxMonthly: 200000 })).toEqual([property]);
    expect(filterProperties([property], { maxMonthly: 199999 })).toEqual([]);
  });
  it.each(["未確認", "管理費別途", "税別12,000円", "月額12,000円 水道3,000円", "応相談", ""])("%s を0円とみなさない", managementFee => {
    const property = { ...room, spec: {...spec, managementFee} };
    expect(rentalSubtotal(property)).toBeUndefined();
    expect(filterProperties([property], {maxMonthly:300000})).toEqual([]);
    expect(filterProperties([property], {})).toEqual([property]);
  });
  it("明記された管理費なしと有料を区別する", () => {
    expect(rentalSubtotal({...room,spec:{...spec,managementFee:"管理費・共益費なし"}})).toBe(room.priceYen);
  });
  it.each(["ja", "en", "zh-tw", "zh"] as const)("媒体用の見出しと相談文は公開中の %s に限定", async locale => {
    const text = propertySearchText(room, locale);
    expect(text.title).toContain("2LDK");
    expect(text.title).toContain("45.5");
    if (locale === "ja") expect(text.title).toContain("茗荷谷駅");
    if (locale === "en") expect(text.title).toContain("Myogadani");
    const read = vi.fn(async () => room);
    const inquiry = await resolveListingInquiry({intent:"rental", listing: room.slug}, locale, read);
    expect(inquiry?.category).toBe("rental");
    expect(inquiry?.message).toContain(locale === "en" ? "Test 301" : "テスト 301");
    expect(inquiry?.message).toContain((locale==="ja" ? "" : "/"+locale)+"/bukken/"+room.slug);
    expect(inquiry?.propertyId).toBe(room.slug);
  });
  it("URLからの任意文、取引種別違い、終了済み、他言語限定の情報を引き継がない", async () => {
    const q = {intent:"rental", listing:room.slug};
    const read = vi.fn(async () => room);
    for(const listing of ["name@example.test","//example.com",["x","y"],"../contact","__proto__"])
      expect(await resolveListingInquiry({...q,listing}, "ja", read)).toBeUndefined();
    expect(read).not.toHaveBeenCalled();
    expect(await resolveListingInquiry({...q,intent:"sale"},"ja",read)).toBeUndefined();
    expect(await resolveListingInquiry(q,"en",async()=>({...room,locales:["ja"]}))).toBeUndefined();
    expect(await resolveListingInquiry(q,"ja",async()=>({...room,status:"closed"}))).toBeUndefined();
    expect(await resolveListingInquiry(q,"ja",async()=>undefined)).toBeUndefined();
  });
  it("在庫ゼロでも学校名・希望種別を引き継ぐ", async () => {
    const read = vi.fn(async()=>undefined);
    const preset = await resolveListingInquiry({intent:"gakku-kubomachi-rental"},"ja",read);
    expect(preset?.message).toContain("窪町");
    expect(preset?.category).toBe("rental");
    expect(await resolveListingInquiry({intent:"gakku-not-a-school-rental"},"ja",read)).toBeUndefined();
    expect(read).not.toHaveBeenCalled();
  });
});

it("0件でも選択した学区と条件を確認でき、無関係な入力を含めない", async () => {
  const q = {intent: "gakku-kubomachi-rental", layout: "2LDK", station: "茗荷谷駅", maxMonthly: "250000"};
  const read = vi.fn(async()=>undefined);
  const msg = (await resolveListingInquiry(q, "ja", read))?.message;
  for (const value of ["窪町", "2LDK", "茗荷谷", "250,000"]) expect(msg).toContain(value);
  const bad = await resolveListingInquiry({...q,layout:"unknown", station:"test@example.com", maxMonthly:"1234567"}, "ja", read);
  expect(bad?.message).not.toMatch(/unknown|example|1234567/);
  expect(read).not.toHaveBeenCalled();
});
