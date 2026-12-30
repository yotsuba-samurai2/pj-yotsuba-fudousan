import { describe, expect, it } from "vitest";
import { localizeFixedValue } from "../property-i18n";

describe("sale listing fixed value translations", () => {
  it.each(["en", "zh-tw", "zh"] as const)("translates supported sale fields in %s without losing amounts", (locale) => {
    for (const value of ["税込", "全部委託", "通勤", "なし（清掃員のみ）", "地上3階建（RC造陸屋根）", "地上4階建（RC造）", "3・4階"]) {
      expect(localizeFixedValue(value, locale), value).toBeTruthy();
    }
    expect(localizeFixedValue("月額16,370円", locale)).toContain("16,370");
    const combined = localizeFixedValue("修繕積立金 月額21,220円／ルーフバルコニー使用料 月額1,260円", locale);
    expect(combined).toContain("21,220");
    expect(combined).toContain("1,260");
  });
  it("does not silently drop extra conditions from free text", () => {
    expect(localizeFixedValue("月額16,370円（別途費用あり）", "en")).toBeNull();
    expect(localizeFixedValue("地上4階建（RC造）・増築あり", "en")).toBeNull();
  });
});
it("translates basement floors and cleaning-only staff without dropping qualifiers", () => {
  expect(localizeFixedValue("地下1階付3階建", "en")).toBe("3 stories above ground, 1 basement level");
  expect(localizeFixedValue("地下2階付11階建", "en")).toBe("11 stories above ground, 2 basement levels");
  expect(localizeFixedValue("地下1階付3階建", "zh-tw")).toBe("地上3層、地下1層");
  expect(localizeFixedValue("地下1階付3階建", "zh")).toBe("地上3层、地下1层");
  expect(localizeFixedValue("清掃員のみ", "en")).toBe("Cleaning staff only");
  expect(localizeFixedValue("清掃員のみ", "zh-tw")).toBe("僅清潔人員");
  expect(localizeFixedValue("清掃員のみ", "zh")).toBe("仅清洁人员");
  expect(localizeFixedValue("地下1階付3階建（増築あり）", "en")).toBeNull();
});


it("translates above and basement counts without dropping qualifiers", () => { expect(localizeFixedValue("地上11階・地下1階", "en")).toBe("11 stories above ground, 1 basement level"); expect(localizeFixedValue("地上11階・地下1階", "zh-tw")).toBe("地上11層、地下1層"); expect(localizeFixedValue("地上11階・地下1階", "zh")).toBe("地上11层、地下1层"); expect(localizeFixedValue("地上1階・地下2階", "en")).toBe("1 story above ground, 2 basement levels"); expect(localizeFixedValue("地上11階・地下1階（増築あり）", "en")).toBeNull(); });
it("translates unqualified building stories without dropping qualifiers", () => {
  expect(localizeFixedValue("8階建", "en")).toBe("8 stories");
  expect(localizeFixedValue("1階建", "en")).toBe("1 story");
  expect(localizeFixedValue("8階建", "zh-tw")).toBe("8層建築");
  expect(localizeFixedValue("8階建", "zh")).toBe("8层建筑");
  expect(localizeFixedValue("8階建（増築あり）", "en")).toBeNull();
});

it("translates exact self-management without losing qualifiers", () => {
  expect(localizeFixedValue("自主管理", "ja")).toBe("自主管理");
  expect(localizeFixedValue("自主管理", "en")).toBe("Self-managed");
  expect(localizeFixedValue("自主管理", "zh-tw")).toBe("自行管理");
  expect(localizeFixedValue("自主管理", "zh")).toBe("自行管理");
  expect(localizeFixedValue("自主管理（詳細未定）", "en")).toBeNull();
});
