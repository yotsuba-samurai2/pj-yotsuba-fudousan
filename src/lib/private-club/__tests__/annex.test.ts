import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GET as shortUrl } from "@/app/club-annex/route";
import { GET, POST } from "@/app/toushi/[portal]/annex/[[...parts]]/route";
import { GET as oldRoom } from "@/app/toushi/[portal]/private-room/[[...parts]]/route";
import { ORIGIN, SESSION } from "../policy";
import { asset, assets, cards } from "../store";
import { authorizeInvestorOverviewActor } from "@/lib/investor-audit";

vi.mock("../store", () => ({ cards: vi.fn(), asset:vi.fn(), assets:vi.fn() }));
vi.mock("@/lib/investor-audit", () => ({ authorizeInvestorOverviewActor: vi.fn() }));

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
  it("keeps the entry non-indexed, on the same origin and within the existing cookie path", () => {
    vi.stubEnv("INVESTOR_PATH_LABEL", "123");
    const r = shortUrl(request("/club-annex?lang=zh&sensitive=ignored"));
    expect(r.status).toBe(302);
    expect(r.headers.get("location")).toBe(ORIGIN + base + "?lang=zh");
    expect(r.headers.get("x-robots-tag")).toContain("noindex");
    expect(r.headers.get("cache-control")).toContain("no-store");
    expect(r.headers.get("set-cookie")).toBeNull();
  });

  it("renders a common email sign-in in four languages, with no property read before invitation", async () => {
    vi.stubEnv("INVESTOR_PATH_LABEL", "123");
    for (const lang of ["ja","en","zh","zh-tw"]) {
      const r=await GET(request(base+"?lang="+lang), ctx());
      const html=await r.text();
      expect(r.headers.get("referrer-policy")).toBe("same-origin");
      expect(r.headers.get("x-robots-tag")).toContain("noindex");
      expect(html).toContain('<html lang="'+lang+'">');
      expect(html).toContain('action="/'+portal+'/session" method="post"');
      expect(html).toContain('name="destination" value="annex"');
      expect(html).toContain('name="intent" value="members"');
      expect(html).toContain('type="email"');
    }
    const retry = await (await GET(request(base+"?status=members-retry"),ctx())).text();
    expect(retry).toContain('role="alert"');
    expect(retry).toContain("ごく限られたお客様");
    expect(retry).toContain("第三者への転送はご遠慮ください");
    vi.mocked(authorizeInvestorOverviewActor).mockResolvedValue("overview-" + "a".repeat(64));
    const signed=await (await GET(request(base),ctx())).text();
    expect(signed).toContain("ログイン済み");
    expect(signed).not.toContain('type="email"');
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
    expect(cards).toHaveBeenCalledWith(invitation, "a".repeat(64), "ja", item);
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
    vi.mocked(cards).mockResolvedValue([]);
    const mismatch = await POST(request(),ctx(["redeem"]));
    expect(await mismatch.text()).toContain("无法打开邀请");
    expect(mismatch.headers.get("set-cookie")).toBeNull();
    vi.mocked(cards).mockResolvedValue([{id:item,title:"Fixture",price:"5500000000",band:null,summary:"Fixture",detail:""}]);
    const allowed = await POST(request(),ctx(["redeem"]));
    expect(allowed.status).toBe(303);
    expect(allowed.cookies.get(SESSION)?.value).toBe(invitation);
    expect(allowed.headers.get("location")).toBe(ORIGIN+base+"?lang=zh");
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
