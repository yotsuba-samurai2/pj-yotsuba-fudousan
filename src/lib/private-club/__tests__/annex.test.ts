import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GET as shortUrl } from "@/app/club-annex/route";
import { GET as standaloneOpen } from "@/app/club-annex/open/route";
import { GET as soloGet, POST as soloPost } from "@/app/club-annex/[...parts]/route";
import { issueAnnexCookie, readAnnexCookie, ANNEX_COOKIE } from "../annex-cookie";
import { investorEmailDigest } from "@/lib/investor-lounge";
import { GET, POST } from "@/app/toushi/[portal]/annex/[[...parts]]/route";
import { GET as oldRoom } from "@/app/toushi/[portal]/private-room/[[...parts]]/route";
import { ORIGIN, SESSION } from "../policy";
import { asset, assets, cards } from "../store";
import { authorizeInvestorOverviewActor, reserveInvestorAttempt } from "@/lib/investor-audit";

vi.mock("../admin-store", () => ({ recordAnnexView: vi.fn() }));
vi.mock("../store", () => ({ cards: vi.fn(), asset:vi.fn(), assets:vi.fn() }));
vi.mock("@/lib/investor-audit", () => ({ authorizeInvestorOverviewActor: vi.fn(), reserveInvestorAttempt: vi.fn() }));

const portal = "folia-aurea-123";
const base = "/" + portal + "/annex";
const item = "20000000-0000-4000-8000-000000000001";
const invitation = "v".repeat(43);
const cookie = `${SESSION}=${invitation}`;
const ctx = (parts: string[] = []) => ({ params: Promise.resolve({ portal, parts }) });
const request = (path: string, cookies = "") =>
  new NextRequest(ORIGIN + path, { headers: { Cookie: cookies } });

afterEach(() => { vi.unstubAllEnvs(); vi.resetAllMocks(); });

describe("overview-only Club Annex", () => {
  it("opens a non-indexed Annex entry without exposing the Main Club path", async () => {
    vi.stubEnv("INVESTOR_PATH_LABEL", "123");
    const r = await shortUrl(request("/club-annex?lang=zh&sensitive=ignored"));
    expect(r.status).toBe(200);
    expect(r.headers.get("location")).toBeNull();
    expect(await r.text()).not.toContain(portal);
    expect(r.headers.get("x-robots-tag")).toContain("noindex");
    expect(r.headers.get("cache-control")).toContain("no-store");
    expect(r.headers.get("set-cookie")).toBeNull();
  });

  it("renders a common email sign-in in four languages, with no property read before invitation", async () => {
    vi.stubEnv("INVESTOR_PATH_LABEL", "123");
    for (const lang of ["ja","en","zh","zh-tw"]) {
      const r=await GET(request(base+"?lang="+lang), ctx());
      const html=await r.text();
      expect(r.headers.get("referrer-policy")).toBe("no-referrer");
      expect(r.headers.get("x-robots-tag")).toContain("noindex");
      expect(html).toContain('<html lang="'+lang+'">');
      expect(html).not.toContain('type="email"');
    }
    const front = await (await GET(request(base),ctx())).text();
    expect(front).toContain("ごく限られたお客様");
    expect(front).toContain("第三者への転送はご遠慮ください");
    expect(front).toContain("今月の別館専用リンク");
    expect(cards).not.toHaveBeenCalled();
  });

  it("never reads property data without a member session and a valid-shaped invitation", async () => {
    vi.stubEnv("INVESTOR_PATH_LABEL", "123");
    const noMember = await GET(request(base + "/item/" + item, cookie), ctx(["item", item]));
    expect(noMember.status).toBe(404);
    vi.mocked(authorizeInvestorOverviewActor).mockResolvedValue("overview-" + "a".repeat(64));
    const noInvite = await GET(request(base + "/item/" + item), ctx(["item", item]));
    expect(noInvite.status).toBe(404);
    expect(cards).not.toHaveBeenCalled();
  });

  it("shows only overview and a manual contact, and serves only permission-scoped image types, never a PDF", async () => {
    vi.stubEnv("INVESTOR_PATH_LABEL", "123");
    vi.mocked(authorizeInvestorOverviewActor).mockResolvedValue("overview-" + "a".repeat(64));
    vi.mocked(cards).mockResolvedValue([{id:item,title:"Synthetic fixture",price:"5500000000",band:null,
      summary:"Approved overview",detail:"Exact address and private materials"}]);
    vi.mocked(assets).mockResolvedValue([{id:item,title:"Approved photo",mime:"image/png"},{id:"not-a-link",title:"Private PDF",mime:"application/pdf"}]);
    const r = await GET(request(base + "/item/" + item + "?lang=ja", cookie), ctx(["item", item]));
    expect(r.status).toBe(200);
    expect(cards).toHaveBeenCalledWith(invitation, "a".repeat(64), "ja", item, true);
    const html = await r.text();
    expect(html).toContain("四葉倶楽部　別館");
    expect(html).toContain("Approved overview");
    expect(html).toContain("55億円");
    expect(html).toContain("mailto:uramatsujoji@luck428.com");
    expect(html).toContain("/asset/" + item);
    expect(html).not.toMatch(/Exact address|Private PDF|not-a-link|\.pdf["?]/);
    expect(html).toContain("詳細はお問い合わせください");
    vi.mocked(asset).mockResolvedValue({mime:"application/pdf",body:Buffer.from("%PDF-")});
    for (const get of [GET,oldRoom]) {
      expect((await get(request(base + "/asset/" + item,cookie),ctx(["asset",item]))).status).toBe(404);
    }
    vi.mocked(asset).mockResolvedValue({mime:"image/png",body:Buffer.from("89504e470d0a1a0a", "hex")});
    expect((await GET(request(base + "/asset/" + item,cookie),ctx(["asset",item]))).headers.get("content-type")).toBe("image/png");
    vi.mocked(cards).mockResolvedValue([]);
    expect((await GET(request(base + "/item/" + item,cookie),ctx(["item",item]))).status).toBe(404);
  });

  it("keeps the approved price band instead of exposing the stored threshold", async () => {
    vi.stubEnv("INVESTOR_PATH_LABEL","123");
    vi.mocked(authorizeInvestorOverviewActor).mockResolvedValue("overview-"+"a".repeat(64));
    vi.mocked(cards).mockResolvedValue([{id:item,title:"Fixture",price:"4500000000",band:null,
      priceLabel:"45億円以上50億円未満",summary:"",detail:""}]);
    const body=await (await GET(request(base,cookie),ctx())).text();
    expect(body).toContain("45億円以上50億円未満");
    expect(body).not.toContain("<strong>45億円</strong>");
  });

  it("opens the common form directly when the personal invitation is reached before sign-in", async () => {
    vi.stubEnv("INVESTOR_PATH_LABEL", "123");
    const request = () => new NextRequest(ORIGIN + base + "/redeem", {
      method:"POST", headers:{Origin:ORIGIN}, body:new URLSearchParams({proof:invitation, lang:"zh"}),
    });
    const first = await POST(request(),ctx(["redeem"]));
    expect(first.status).toBe(200);
    const form = await first.text();
    expect(form).toContain('name="annex_invite" value="'+invitation+'"');
    expect(form).toContain('name="email"');
    expect(form).toContain('class="language-form" action="'+base+'/redeem" method="post"');
    expect(form).toContain('name="lang" value="en" lang="en"');
    expect(form).not.toContain('href="'+base+'?lang=');
    expect(first.headers.get("location")).toBeNull();
    expect(cards).not.toHaveBeenCalled();
    vi.mocked(authorizeInvestorOverviewActor).mockResolvedValue("overview-" + "a".repeat(64));
    const again = await POST(request(),ctx(["redeem"]));
    expect(again.status).toBe(200);
    expect(await again.text()).toContain('name="email"');
    expect(again.headers.get("set-cookie")).toBeNull();
    expect(cards).not.toHaveBeenCalled();
  });

  it("uses the existing redemption method without any automatic email", async () => {
    vi.stubEnv("INVESTOR_PATH_LABEL", "123");
    const opening = await GET(request(base + "/open?lang=zh"),ctx(["open"]));
    expect(await opening.text()).toContain(base + "/redeem");
    const crossSite = new NextRequest(ORIGIN + base + "/redeem", {
      method:"POST", headers:{Origin:"https://example.test"}, body:new URLSearchParams({proof:invitation}),
    });
    expect((await POST(crossSite,ctx(["redeem"]))).status).toBe(404);
  });
});

describe("separate Annex-only login",()=>{
 const key="b".repeat(64);
 const email="annex-only@example.invalid";
 const c=(...parts:string[])=>({params:Promise.resolve({parts})});
 const get=(parts:string[], header="")=>soloGet(request("/club-annex/"+parts.join("/"),header),c(...parts));
 const post=(part:string,form:Record<string,string>,origin=ORIGIN)=>
  soloPost(new NextRequest(ORIGIN+"/club-annex/"+part,{method:"POST",headers:{Origin:origin},body:new URLSearchParams(form)}),c(part));
 const fixture={id:item,title:"Authorized Annex fixture",price:"5500000000",band:null,summary:"Approved",detail:""};
 function setup(){
  vi.stubEnv("INVESTOR_SESSION_KEY",key);
  vi.stubEnv("INVESTOR_PATH_LABEL","");
  vi.mocked(reserveInvestorAttempt).mockResolvedValue(true);
  const id=investorEmailDigest(email)!;
  vi.mocked(cards).mockImplementation(async(raw,member)=>raw===invitation&&member===id?[fixture]:[]);
  return id;
 }

 it("opens the invitation form with the Ginza artwork on an independent URL",async()=>{
  setup();
  const front=standaloneOpen(request("/club-annex/open?lang=zh-tw"));
  expect(front.headers.get("content-security-policy")).toMatch(/script-src 'sha256-/);
  expect(await front.text()).toContain("/club-annex/redeem");
  const r=await post("redeem",{proof:invitation});
  const html=await r.text();
  expect(html).toContain("/hero/annex-ginza-wako.webp");
  expect(html).toContain("本館への登録は不要");
  expect(html).toContain('action="/club-annex/sign-in"');
  expect(html).toContain('name="email"');
  expect(html).not.toContain(fixture.title);
  expect(cards).not.toHaveBeenCalled();
  expect(authorizeInvestorOverviewActor).not.toHaveBeenCalled();
 });

 it("grants only the matching Annex invitation; does not create a Main Club session",async()=>{
  setup();
  const failed=await post("sign-in",{email:"different@example.invalid",proof:invitation});
  expect(failed.headers.get("set-cookie")).toBeNull();
  const r=await post("sign-in",{email:" ANNEX-ONLY@example.invalid ",proof:invitation});
  expect(r.status).toBe(303);
  expect(r.headers.get("location")).toBe(ORIGIN+"/club-annex?lang=ja");
  const sc=r.headers.get("set-cookie")!;
  expect(sc).toMatch(/HttpOnly.*SameSite=strict/i);
  expect(sc).toContain(ANNEX_COOKIE+"=");
  expect(sc).not.toContain("overview");
  const pair=sc.split(";")[0];
  const result=await shortUrl(request("/club-annex",pair));
  expect(await result.text()).toContain(fixture.title);
  vi.mocked(cards).mockResolvedValue([]); // revoked, expired, item unpublished or no longer in scope
  expect(await (await shortUrl(request("/club-annex",pair))).text()).not.toContain(fixture.title);
  expect((await get(["item",item],pair)).status).toBe(404);
  expect((await get(["asset",item],cookie)).status).toBe(404);
  const bye=await post("logout",{});
  expect(bye.headers.get("set-cookie")).toContain(ANNEX_COOKIE+"=");
  expect(bye.headers.get("set-cookie")).toContain("Max-Age=0");
  expect(authorizeInvestorOverviewActor).not.toHaveBeenCalled();
 });

 it("blocks cross-origin posts and rate-limited attempts",async()=>{
  setup();
  expect((await post("sign-in",{email,proof:invitation},"https://example.invalid")).status).toBe(404);
  vi.mocked(reserveInvestorAttempt).mockResolvedValue(false);
  expect((await post("sign-in",{email,proof:invitation})).headers.get("set-cookie")).toBeNull();
  expect(cards).not.toHaveBeenCalled();
 });

 it("distinguishes the Annex signature from a modified, expired or unsigned session",()=>{
  const member=setup(),now=1796550000000;
  const sig=issueAnnexCookie(member,invitation,key,now)!;
  expect(readAnnexCookie(sig,key,now+1000)).toEqual({member,proof:invitation});
  expect(readAnnexCookie(sig.replace(invitation,"c".repeat(43)),key,now+1000)).toBeNull();
  expect(readAnnexCookie(sig,key,now+2*3600*1000)).toBeNull();
  expect(readAnnexCookie(invitation,key,now)).toBeNull();
 });
});
