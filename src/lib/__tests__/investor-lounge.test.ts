import { describe, expect, it, vi } from "vitest";
import { activeInvestorGrant, allowsDemoOverview, activeFolders, getDocument, findInvite, getMember, grants, hashCode, openMemberOverview, isMemberOverview, investorThumbnail, investorListingsForAudience, investorGallery, investorKind, investorKindGroup, investorPriceBand, investorRegion, PRIVATE_DOCUMENT_PRICE_LIMIT, publicItems, signIn } from "../investor-lounge";

const now = Date.parse("2026-11-29T09:00:00Z");
const key = "a".repeat(64);
const first = "x".repeat(43);
const second = "y".repeat(43);
const title = {ja:"テスト",en:"Test",zh:"测试","zh-tw":"測試"};
const doc = {id:"doc-fixture",title,storageKey:"member-a/example.pdf",priceYen:PRIVATE_DOCUMENT_PRICE_LIMIT-1,disclosureApproved:true,release:{nameUp:"done",agreement:"not-required"}};
const member = {id:"member-a",name:"試験 太郎",email:"alpha@example.com",inviteHash:hashCode(first),expiresAt:"2026-12-01T00:00:00Z",documents:[doc]};
const other = {id:"member-b",name:"試験 花子",email:"beta@example.com",inviteHash:hashCode(second),expiresAt:member.expiresAt,documents:[]};
const entries = grants(JSON.stringify([member,other]));
it("keeps email-only overview login out of public deployments", () => {
  expect(allowsDemoOverview("production")).toBe(false);
  expect(allowsDemoOverview("development")).toBe(true);
});

describe("investor access and disclosure", () => {
  it("opens overview for a registered email without an invite, but cannot open a private folder", () => {
    const token = openMemberOverview("ALPHA@example.com",entries,key,now)!;
    expect(isMemberOverview(token,key,now)).toBe(true);
    expect(isMemberOverview(token,key,now+2*3600_000)).toBe(false);
    expect(getMember(token,entries,key,now)).toBeNull();
    expect(openMemberOverview("unknown@example.com",entries,key,now)).toBeNull();
  });
  it("requires the individual link and matching email", () => {
    expect(findInvite("z".repeat(43),entries,now)).toBeNull();
    expect(findInvite(first,entries,now)).toEqual(entries[0]);
    expect(signIn(entries[0],"",key,now)).toBeNull();
    expect(signIn(entries[0],"beta@example.com",key,now)).toBeNull();
    expect(signIn(entries[0]," ALPHA@example.com ",key,now)).toBeTruthy();
    expect(signIn(entries[0],"alpha@example.com",key,now)).toBeTruthy();
    expect(signIn(entries[0],"alpha@example.com","short",now)).toBeNull();
    expect(findInvite(first,entries,Date.parse(member.expiresAt))).toBeNull();
  });
  it("isolates the PDF by member", () => {
    const a = signIn(entries[0],"alpha@example.com",key,now)!;
    const b = signIn(entries[1],"beta@example.com",key,now)!;
    expect(getDocument(getMember(a,entries,key,now),doc.id)?.storageKey).toBe("member-a/example.pdf");
    expect(getDocument(getMember(b,entries,key,now),doc.id)).toBeNull();
    expect(getDocument(null,doc.id)).toBeNull();
  });
  it("separates people with the same name by their invitation", () => {
    const people = grants(JSON.stringify([member,{...other,name:member.name}]));
    const firstMember = findInvite(first,people,now)!;
    const otherMember = findInvite(second,people,now)!;
    expect(getDocument(firstMember,doc.id)).not.toBeNull();
    expect(getDocument(otherMember,doc.id)).toBeNull();
  });
  it("rejects modified, expired and revoked sessions, including when an email changes", () => {
    const token = signIn(entries[0],"alpha@example.com",key,now)!;
    expect(getMember(token.replace("member-a","member-b"),entries,key,now)).toBeNull();
    expect(getMember(token,entries,key,now+8*3600_000)).toBeNull();
    expect(getMember(token,entries.slice(1),key,now)).toBeNull();
    expect(getMember(token,[{...entries[0],inviteHash:hashCode(second)}],key,now)).toBeNull();
    expect(getMember(token,[{...entries[0],email:"updated@example.com"}],key,now)).toBeNull();
  });
  it("does not serve withdrawn or expired PDFs from an old link", () => {
    const source = entries[0];
    expect(getDocument({...source,documents:[{...source.documents[0],closed:true}]},doc.id,now)).toBeNull();
    expect(getDocument({...source,documents:[{...source.documents[0],expiresAt:new Date(now).toISOString()}]},doc.id,now)).toBeNull();
  });
  it("groups an approved brochure and photo without exposing closed files", () => {
    const source = entries[0];
    const folder = {id: "folder-a", title};
    const firstFile = {...source.documents[0], folder};
    const photo = {...firstFile, id:"photo-001", storageKey:"member-a/photo-001.jpg"};
    const closed = {...photo, id:"photo-002", closed:true};
    expect(activeFolders({...source,documents:[firstFile,photo,closed]},now).map(group=>[group.id,...group.files.map(file=>file.id)])).toEqual([["folder-a",doc.id,"photo-001"]]);
    expect(activeFolders(entries[1],now)).toEqual([]);
  });
  it("waits for required name-up and agreement before showing or serving detail", () => {
    const source = entries[0];
    const original = source.documents[0];
    for (const release of [{nameUp:"pending",agreement:"done"},{nameUp:"done",agreement:"pending"}] as const) {
      const blocked = {...source, documents:[{...original,release}]};
      expect(getDocument(blocked,original.id,now)).toBeNull();
      expect(activeFolders(blocked,now)).toEqual([]);
    }
  });
  it("allows only approved preview images in the dedicated thumbnail namespace", () => {
    const listing = {id:"item-a",title,summary:title,kind:"building",priceYen:10,approvedForQr:true};
    const sample = (storageKey:string, approved:boolean, closed=false)=>publicItems(JSON.stringify([{...listing,closed,thumbnail:{storageKey,approved,redactionChecked:true}}]));
    expect(investorThumbnail(sample("member-thumbnails/item-a.webp",true),"item-a")).toBe("member-thumbnails/item-a.webp");
    expect(investorThumbnail(sample("member-thumbnails/item-a.webp",false),"item-a")).toBeNull();
    expect(investorThumbnail(sample("member-thumbnails/item-a.webp",true,true),"item-a")).toBeNull();
    expect(investorThumbnail(sample("private/item-a.png",true),"item-a")).toBeNull();
  });
  it("exposes only approved, redaction-checked gallery files on the correct listing", () => {
    const photo = {id:"photo-safe",storageKey:"member-gallery/redacted.webp",approved:true,redactionChecked:true};
    const listing={id:"item-a",title,summary:title,kind:"building",priceYen:300000000,approvedForQr:true};
    const items=publicItems(JSON.stringify([{...listing,photos:[photo,{...photo,id:"photo-hold",redactionChecked:false}]}, {...listing,id:"item-b"}]));
    expect(investorGallery(items[0]).map(p=>p.id)).toEqual(["photo-safe"]);
    expect(investorThumbnail(items,"item-a","photo-safe")).toBe(photo.storageKey);
    expect(investorThumbnail(items,"item-a","photo-hold")).toBeNull();
    expect(investorThumbnail(items,"item-b","photo-safe")).toBeNull();
    expect(investorThumbnail(items,"item-a")).toBe(photo.storageKey);
  });
  it("allows approved luxury residences and rejects unknown property types", () => {
    const residence = {id:"home-a",title,summary:title,kind:"residence",priceYen:350_000_000,approvedForQr:true};
    expect(publicItems(JSON.stringify([residence,{...residence,id:"home-b",kind:"other"}])).map(i=>i.kind)).toEqual(["residence"]);
    expect(investorKind("residence")).toBe("residence");
    expect(investorKind("other")).toBeUndefined();
    expect(["building","business"].map(investorKind)).toEqual(["investment","investment"]);
    expect([investorKindGroup("building"),investorKindGroup("business")]).toEqual(["investment","investment"]);
  });
  it("parses only the three valid area filters", () => {
    expect(["central","tokyo","outside","other"].map(investorRegion)).toEqual(["central","tokyo","outside",undefined]);
  });
  it("accepts approved 100 oku summaries without relaxing document restrictions", () => {
    const qr = {id:"item-a",title,summary:title,kind:"building",priceYen:PRIVATE_DOCUMENT_PRICE_LIMIT-1,approvedForQr:true};
    expect(publicItems(JSON.stringify([qr,{...qr,id:"item-b",priceYen:10_000_000_000},{...qr,id:"item-c",approvedForQr:false}])).map(i=>i.id)).toEqual(["item-a","item-b"]);
    expect([299_999_999,300_000_000,1_999_999_999,2_000_000_000,10_000_000_000].map(investorPriceBand)).toEqual(["low","mid","mid","high","high"]);
    expect(grants(JSON.stringify([{...member,documents:[{...doc,priceYen:PRIVATE_DOCUMENT_PRICE_LIMIT}]}]))).toEqual([]);
    expect(grants(JSON.stringify([{...member,documents:[{...doc,disclosureApproved:false}]}]))).toEqual([]);
    expect(grants(JSON.stringify([{...member,documents:[{...doc,storageKey:"../../example.pdf"}]}]))).toEqual([]);
  });
});

it("keeps owner-review listings and thumbnails invisible to other members, even with the listing ID", () => {
  const restricted = {
    id: "review-fixture", title, summary: title, kind: "residence", priceYen: null, approvedForQr: true,
    audience: ["member-a"], videoUrl: "https://youtu.be/ABCDEFGHIJK",
    thumbnail: { storageKey: "member-thumbnails/test-art.webp", approved: true, redactionChecked: true },
  };
  const json = JSON.stringify([restricted]);
  expect(investorListingsForAudience(undefined,json)).toEqual([]);
  expect(investorThumbnail(investorListingsForAudience("member-b",json),restricted.id)).toBeNull();
  const allowed = investorListingsForAudience("member-a",json);
  expect(allowed[0]?.priceYen).toBeNull();
  expect(allowed[0]?.videoUrl).toBe(restricted.videoUrl);
  expect(investorThumbnail(allowed,restricted.id)).toBe(restricted.thumbnail.storageKey);
  expect(publicItems(JSON.stringify([{...restricted,audience:undefined}]))).toEqual([]);
});

it("removes deadlines only from invitations still current at the cutover, with bounded member sessions",()=>{
  vi.stubEnv("INVESTOR_INVITES_NO_EXPIRY_AFTER","2026-11-30T13:55:00Z");
  try {
    const pastDeadline={...entries[1],expiresAt:"2026-11-30T13:54:59Z"};
    const future=Date.parse("2027-01-05T00:00:00Z");
    expect(activeInvestorGrant(pastDeadline,future)).toBe(false);
    expect(activeInvestorGrant(entries[0],future)).toBe(true);
    expect(findInvite(first,entries,future)?.id).toBe(member.id);
    const s=signIn(entries[0],entries[0].email,key,future)!;
    expect(getMember(s,entries,key,future)).not.toBeNull();
    expect(getMember(s,entries,key,future+8*3600_000)).toBeNull();
    vi.stubEnv("INVESTOR_INVITES_NO_EXPIRY_AFTER","not-a-date");
    expect(activeInvestorGrant(entries[0],future)).toBe(false);
  } finally { vi.unstubAllEnvs(); }
});
