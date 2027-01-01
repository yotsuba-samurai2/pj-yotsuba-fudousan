import { describe, it, expect } from "vitest";
import { qaEntry, qaOrigin } from "@/lib/shared/qa-origin";
import { consultationLocaleSuffix } from "@/lib/locale";
import { possibleOffer } from "@/lib/inquiries/offer";

describe("Q&A attribution", () => {
  it("keeps only one of the 112 approved article/language/destination codes, even on language switch", () => {
    const codes = new Set();
    for (const site of ["03", "04"]) for (const n of [1, 2, 3, 4, 5, 6, site === "03" ? 8 : 7]) {
      for (const lang of ["ja", "en", "zh-tw", "zh"]) for (const doc of [true,false]) {
        const code = [site, "0"+n, lang, doc ? "doc" : "home"].join(".");
        const intent = doc ? "souzoku-legal" : "souzoku";
        const business = doc ? "legal" : "realestate";
        const query = "?intent="+intent+"&qa="+code;
        const visit = qaEntry(new URLSearchParams(query),business);
        expect(visit?.code).toBe(code);
        codes.add(visit?.code);
        expect(visit?.metrics).toEqual({qa_site:site,qa_page:site+".0"+n,qa_language:lang,qa_button:doc?"doc":"home"});
        expect(qaOrigin(code,doc?"realestate":"legal")).toBeUndefined();
        expect(consultationLocaleSuffix(doc?"/legal/contact":"/contact", query+"&email=private","#contact-form")).toBe(query+"#contact-form");
      }
    }
    expect(codes.size).toBe(112);
    expect(qaOrigin("03.08.en.doc", "legal")?.label).toContain("銀行2行に出す法定相続情報一覧図");
    expect(qaOrigin("04.07.zh-tw.home", "realestate")?.label).toContain("印鑑証明書の通数と用途");
    expect(qaOrigin("04.08.ja.home", "realestate")).toBeUndefined();
  });
  it("discards unknown, repeated and incompatible inputs", () => {
    for (const v of ["03.01.ja.doc&qa=03.01.ja.doc","05.01.ja.doc","03.07.ja.doc","03.01.ja.home","04.01.ja.doc&via=legal.inheritance","03.01.ja.doc%0A","03.01.en.doc?name=PRIVATE","", "03.01.es.doc"]) {
      expect(qaEntry(new URLSearchParams("intent=souzoku-legal&qa="+v),"legal")).toBeUndefined();
    }
  });
  it("marks offers conservatively while protecting referrals, clients and genuine inquiries", () => {
    for (const v of ["貴社の求人を無料で掲載します","突然のご連絡失礼します。集客に関するオンラインのご面談はいかがですか。"]) expect(possibleOffer(v)).toBe(true);
    for (const v of ["御社に弊社の従業員の入居希望をオンラインで相談します","法人のご担当者様、オンライン相談は可能ですか",
      "https://one.example https://two.example","御社担当者様、無料相談できますか"]) expect(possibleOffer(v)).toBe(false);
    for (const v of ["ＳＥＯ対策のご提案","弊社サービスをご紹介します","相互リンクのお願い","We offer SEO services"]) expect(possibleOffer(v)).toBe(true);
    for (const v of ["台湾で相続した家の集客支援のご案内を読みました","業務提携先のお客様を紹介したいです","弊社物件のご紹介です","紹介で相続書類をお願いしたいです","営業職です","我想詢問日本的繼承手續"]) expect(possibleOffer(v)).toBe(false);
  });
});
