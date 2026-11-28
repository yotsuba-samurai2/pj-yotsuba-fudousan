import { describe, expect, it } from "vitest";
import type { AdminProperty } from "../../property-shared";
import { ATBB_EXAMPLE, buildRotationDesk, collectItandiCandidates, existingCandidates, parseAtbbSnapshot, readRotationCheckpoint, rotationIdentity, snapshotFresh, type Checkpoint } from "../rotation-desk";

const now = new Date("2026-11-29T00:00:00Z");
const address="東京都文京区大塚1-2-3";
function sample(overrides:Partial<AdminProperty>={}):AdminProperty {
  return {
    id:"001",slug:"rental-001",status:"published",dealType:"rental",title:"テストハイツ 201",locationText:address,
    infoUpdatedAt:"2026-11-28",nextUpdateAt:"2026-12-08",updatedAt:"2026-11-28T00:00:00Z",category:"residential",
    tradeMode:"broker",priceYen:200000,access:[],images:[],description:"",
    spec:{dealType:"rental"},
    internal:{rentalImport:{source:{provider:"itandi",building:"テストハイツ",address,unit:"201",roomId:"123456789"}}},...overrides,
  } as AdminProperty;
}
const date=new Date("2026-11-28T23:00:00Z");
const snap=(body=ATBB_EXAMPLE)=>parseAtbbSnapshot(body,date);

describe("rotation desk handoff",()=>{
  it("normalizes typography and numeric room zeroes but never matches a different room, missing address or partial locality",()=>{
    const expectId=rotationIdentity("テストハイツ",address,"201");
    expect(rotationIdentity("テスト ハイツ","東京都文京区大塚１丁目２番３号","０２０１号室")).toBe(expectId);
    expect(rotationIdentity("テストハイツ",address,"202")).not.toBe(expectId);
    expect(rotationIdentity("テストハイツ","東京都文京区大塚", "201")).toBeNull();
    expect(rotationIdentity("テストハイツ","東京都文京区大塚1-2", "201")).not.toBe(expectId);
    expect(rotationIdentity("テストハイツ",address,"2階")).toBeNull();
  });

  it("keeps update expiry, transmission and public visibility independent",()=>{
    const out=buildRotationDesk([sample()],snap(),now);
    expect(out).toHaveLength(1);
    expect(out[0]).toMatchObject({match:"matched",priority:1,sourceUrl:"https://itandibb.com/rent_rooms/123456789"});
    expect(out[0].reasons).toContain("ATBBの情報更新期限切れ");
    expect(out[0].reasons).toContain("ATBBの一般公開状態が未確認");
    expect(out[0].property?.status).toBe("published");
    expect(out[0].atbb?.transmission).toBe("送信済み");
  });

  it("blocks ambiguous duplicates in either source and preserves unknown rows for manual work",()=>{
    const atbb=ATBB_EXAMPLE+"\n"+ATBB_EXAMPLE.split("\n")[1].replace("12345678","23456789");
    expect(buildRotationDesk([sample()],snap(atbb),now).map(r=>r.match)).toEqual(["ambiguous","ambiguous","ambiguous"]);
    expect(buildRotationDesk([sample(),sample({id:"002",slug:"rental-002",status:"draft"})],snap(),now).every(r=>r.match==="ambiguous")).toBe(true);
    const different=buildRotationDesk([sample()],snap(ATBB_EXAMPLE.replace("0201","0202")),now);
    expect(new Set(different.map(r=>r.match))).toEqual(new Set(["atbb","yotsuba"]));
    expect(different.flatMap(r=>r.reasons).join()).toContain("未掲載とは限りません");
  });

  it("does not use uncertain identities or source links for manually edited address changes",()=>{
    const out=buildRotationDesk([sample({locationText:"東京都文京区大塚1-2-4"})],snap(),now);
    expect(out.some(r=>r.match==="matched")).toBe(false);
    expect(out.find(r=>r.property)?.sourceUrl).toBeUndefined();
  });

  it("prioritizes a live medium mismatch and JST expiry without asserting a write",()=>{
    const live=snap(ATBB_EXAMPLE.replace(/\t不明$/,"\t公開中"));
    expect(buildRotationDesk([sample({status:"closed"})],live,now)[0]).toMatchObject({priority:0,match:"matched"});
    const due=sample({nextUpdateAt:"2026-11-29",description:"初回保証料無料キャンペーンは2026年11月30日まで。"});
    const item=buildRotationDesk([due],null,now)[0];
    expect(item.reasons[0]).toContain("2026-11-30");
    expect(item.reasons).toContain("四葉の情報更新予定日");
  });

  it("rehydrates progress but reopens it when the four-leaf row or ATBB observation changes or ages",()=>{
    const p=sample();
    const a=snap(), row=buildRotationDesk([p],a,now)[0];
    const input:Checkpoint={version:1,snapshot:a,progress:{[row.key]:{mark:"現状を読戻し済み",revision:row.revision}}};
    const c=readRotationCheckpoint(JSON.stringify(input),now);
    expect(c.progress[row.key].revision).toBe(buildRotationDesk([p],c.snapshot,now)[0].revision);
    expect(buildRotationDesk([sample({status:"closed"})],c.snapshot,now)[0].revision).not.toBe(row.revision);
    const tomorrow=new Date("2026-11-30T00:00:00Z");
    expect(snapshotFresh(c.snapshot,tomorrow)).toBe(false);
    expect(buildRotationDesk([p],c.snapshot,tomorrow)[0].revision).not.toBe(row.revision);
    expect(buildRotationDesk([p],c.snapshot,tomorrow)[0].reasons).toContain("ATBB照合データを再取得");
  });

  it("rejects duplicate IDs, malformed inputs, unsupported checkpoints and future snapshots",()=>{
    expect(()=>snap(ATBB_EXAMPLE+"\n"+ATBB_EXAMPLE.split("\n")[1])).toThrow("重複");
    expect(()=>snap(ATBB_EXAMPLE.replace("送信済み","公開中"))).toThrow();
    expect(()=>readRotationCheckpoint('{"version":2}',now)).toThrow();
    expect(()=>readRotationCheckpoint(JSON.stringify({version:1,snapshot:{...snap(),checkedAt:"2026-12-01T00:00:00Z"},progress:{}}),now)).toThrow();
    expect(snapshotFresh({...snap(),checkedAt:"2026-12-01T00:00:00Z"},now)).toBe(false);
  });
});

describe("ITANDI intake without extra approval",()=>{
  it("accepts exact source links before income/price/room metadata and groups duplicate IDs",()=>{
    const url="https://itandibb.com/rent_rooms/";
    const list=collectItandiCandidates(url+"123456789\n"+url+"123456789/");
    expect(list).toEqual([{id:"123456789",mark:"未確認"}]);
    list[0].mark="後で確認";
    expect(collectItandiCandidates(url+"123456789\n"+url+"7654321",list)).toEqual([{id:"123456789",mark:"後で確認"},{id:"7654321",mark:"未確認"}]);
    expect(existingCandidates([sample()]).get("123456789")).toHaveLength(1);
    expect(()=>collectItandiCandidates("https://itandibb.com.invalid/rent_rooms/123456789")).toThrow();
    expect(readRotationCheckpoint(JSON.stringify({version:1,snapshot:null,progress:{},candidates:list}),now).candidates).toEqual(list);
  });
});
