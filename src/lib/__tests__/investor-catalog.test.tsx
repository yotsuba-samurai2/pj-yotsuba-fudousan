import { NextRequest } from "next/server";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import InvestorPage from "../../app/toushi/[portal]/page";
import { GET as thumbnail } from "../../app/toushi/[portal]/thumb/[id]/route";
import { loadInvestorCatalog } from "../investor-catalog";
import { COOKIE, OVERVIEW_COOKIE, grants, hashCode, signIn } from "../investor-lounge";

const state = vi.hoisted(() => ({
  token: "", audit: true, overview: false, authorized: true, auditView: vi.fn(),
  query: vi.fn(), image: vi.fn(),
}));
vi.mock("@/lib/prisma", () => ({prisma: {$queryRaw: state.query}}));
// Mock only the additional DB control layer here; preserve real cookie verification.
vi.mock("@/lib/investor-invite-control", async () => {
  const { getMember } = await vi.importActual<typeof import("../investor-lounge")>("@/lib/investor-lounge");
  return { authorizeInvestorMember: async (token?: string) => state.authorized ? getMember(token) : null };
});
vi.mock("@/lib/investor-audit", () => ({
  auditInvestorView: state.auditView,
  authorizeInvestorOverviewActor: async (token?: string) => state.overview && token === "fixture-overview" ? "overview-fixture" : null,
  authorizeInvestorOverview: async (token?: string) => state.overview && token === "fixture-overview",
}));
vi.mock("@/lib/investor-pdf", () => ({fetchInvestorFile: state.image}));
vi.mock("next/headers", () => ({cookies: async () => ({
  get: (key: string) => key === COOKIE && state.token ? {value: state.token}
    : key === OVERVIEW_COOKIE && state.overview ? {value: "fixture-overview"} : undefined,
})}));

const portal = "folia-aurea-123456";
const origin = "https://fixture.example.test";
const path = "/"+portal;
const text = (value: string) => ({ja:value, en:value, zh:value, "zh-tw":value});
const cover = (name: string) => ({storageKey: "member-thumbnails/"+name+".png", approved: true, redactionChecked: true});
const gallery = (name: string) => ({id: name, storageKey: "member-gallery/"+name+".png", approved: true, redactionChecked: true});
const listing = (id: string) => ({id, title: text("title:"+id), summary: text("summary:"+id),
  kind: "land", priceYen: 1, approvedForQr: true, thumbnail: cover(id), photos: [gallery(id+"-photo")]});
const legacy = listing("legacy-fixture");
const shared = listing("shared-fixture");
const restricted = {...listing("restricted-fixture"), audience: ["test-member-a"]};
const withdrawn = {...listing("withdrawn-fixture"), closed: true};
const source = "INVESTOR_CATALOG_SOURCE";
const snapshotRow = (payload: unknown) => ({
  isSingleton: true, revision: BigInt(3), rlsEnabled: true, rlsActive: false, payload,
});
const sentinel = {...snapshotRow(null), revision: BigInt(0)};
const entry = (id: string) => ({
  id, email: id+"@example.test", inviteHash: hashCode(id),
  expiresAt: "2099-01-01T00:00:00Z", documents: [],
});
const cookie = (index: number) => {
  const entry = grants()[index];
  return signIn(entry, entry.email)!;
};
async function page(href: string) {
  const url = new URL(href, origin);
  return renderToStaticMarkup(await InvestorPage({
    params: Promise.resolve({portal: url.pathname.slice(1)}),
    searchParams: Promise.resolve(Object.fromEntries(url.searchParams)),
  }));
}
async function image(id: string, photo?: string) {
  const url = origin + path + "/thumb/" + id + (photo ? "?photo="+photo : "");
  const header = [state.token && COOKIE+"="+state.token, state.overview && OVERVIEW_COOKIE+"=fixture-overview"].filter(Boolean).join("; ");
  return thumbnail(new NextRequest(url, {headers: {cookie: header}}), {params: Promise.resolve({portal,id})});
}
beforeEach(() => {
  vi.spyOn(console,"error").mockImplementation(() => {});
  vi.stubEnv("INVESTOR_PATH_LABEL", "123456");
  vi.stubEnv("INVESTOR_SESSION_KEY", "9".repeat(64));
  vi.stubEnv("INVESTOR_GRANTS", JSON.stringify([entry("test-member-a"), entry("test-member-b")]));
  vi.stubEnv("INVESTOR_QR_ITEMS", JSON.stringify([legacy]));
  vi.stubEnv(source, "database");
  state.token = cookie(0); state.audit = true; state.overview = false; state.authorized = true;
  state.auditView.mockReset().mockImplementation(async () => state.audit);
  state.query.mockReset().mockResolvedValue([snapshotRow([shared, restricted, withdrawn])]);
  state.image.mockReset().mockImplementation(async () => ({
    type: "image/png",
    response: new Response("FIXTURE", {headers: {"content-length": "7"}}),
  }));
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("catalog source", () => {
  it("keeps the Main unchanged until cutover and then excludes ¥3 billion and its images", async () => {
    state.overview=true;
    const boundary={...listing("boundary-fixture"),priceYen:3_000_000_000};
    const below={...listing("under-boundary-fixture"),priceYen:2_999_999_999};
    const both=snapshotRow([boundary,below]);
    state.query.mockResolvedValueOnce([both]);
    expect(await page(path+"?view=members")).toContain("title:boundary-fixture");
    state.query.mockResolvedValue([{...both,annexCutover:true}]);
    const result=await page(path+"?view=members");
    expect(result).toContain("title:under-boundary-fixture");
    expect(result).not.toContain("title:boundary-fixture");
    expect((await image("boundary-fixture")).status).toBe(404);
    expect(state.image).not.toHaveBeenCalled();
  });

  it("accepts up to 50,000 characters for English summaries without changing other fields", async () => {
    const long = (n: number) => ({ ...shared, summary: { ...shared.summary, en: "a".repeat(n) } });
    for (const n of [590, 50_000]) {
      state.query.mockResolvedValueOnce([snapshotRow([legacy, long(n)])]);
      const rows = await loadInvestorCatalog(null);
      expect(rows).toHaveLength(2);
      expect(rows.find(x => x.id === shared.id)?.summary.en).toHaveLength(n);
    }
    for (const invalid of [
      long(50_001),
      { ...shared, summary: { ...shared.summary, ja: "あ".repeat(501) } },
      { ...shared, title: { ...shared.title, en: "a".repeat(501) } },
    ]) {
      state.query.mockResolvedValueOnce([snapshotRow([legacy, invalid])]);
      await expect(loadInvestorCatalog(null)).resolves.toEqual([]);
    }
  });

  it.each([undefined,"env"])("keeps env mode compatible without any catalog DB I/O (%s)", async value => {
    vi.stubEnv(source, value);
    expect((await loadInvestorCatalog("test-member-a")).map(item => item.id)).toEqual([legacy.id]);
    expect(state.query).not.toHaveBeenCalled();
  });

  it("allows transitional fallback only for the explicit, visible uninitialized sentinel", async () => {
    vi.stubEnv(source,"database-or-env");
    state.query.mockResolvedValueOnce([sentinel]);
    expect((await loadInvestorCatalog("test-member-a")).map(item => item.id)).toEqual([legacy.id]);
    for (const rows of [[], [snapshotRow([])], [{...sentinel, rlsActive:true}], [{...sentinel, rlsEnabled:false}],
      [{...sentinel, isSingleton:false}], [sentinel,snapshotRow([shared])]]) {
      state.query.mockResolvedValueOnce(rows);
      await expect(loadInvestorCatalog("test-member-a")).resolves.toEqual([]);
    }
    vi.stubEnv(source, "database");
    state.query.mockResolvedValueOnce([sentinel]);
    await expect(loadInvestorCatalog("test-member-a")).resolves.toEqual([]);
  });

  it("does not fall back on denied access or other DB errors, and logs no data", async () => {
    vi.stubEnv(source,"database-or-env");
    state.query.mockRejectedValueOnce(new Error("NO_PRIVATE_DATA_IN_ERROR_LOGS"));
    await expect(loadInvestorCatalog("test-member-a")).resolves.toEqual([]);
    expect(console.error).toHaveBeenCalledExactlyOnceWith("investor_catalog_unavailable");
  });

  it("rejects a whole malformed/conflicting snapshot including mislabeled access rules", async () => {
    vi.stubEnv(source,"database-or-env");
    for (const payload of [
      null,
      JSON.stringify([shared]),
      {listings:[shared]},
      [shared, {...restricted, approvedForQr:false}],
      [shared, {...restricted,audience:undefined,audince:["test-member-a"]}],
      [shared, {...restricted,priceYen:-1}],
      [shared, shared],
      [shared, {...restricted,photos:[restricted.photos[0],restricted.photos[0]]}],
    ]) {
      state.query.mockResolvedValueOnce([snapshotRow(payload)]);
      await expect(loadInvestorCatalog("test-member-a")).resolves.toEqual([]);
    }
  });
});

describe("shared catalog integration with page and thumbnail routes", () => {
  it("does not read the catalog or storage before a valid sign-in", async () => {
    state.token = "invalid";
    const html = await page(path+"?view=private&item="+restricted.id);
    expect(html).not.toContain(restricted.title.ja);
    expect((await image(restricted.id)).status).toBe(404);
    expect(state.query).not.toHaveBeenCalled();
    expect(state.image).not.toHaveBeenCalled();
  });

  it("does not load catalog, storage or audit if a valid cookie is no longer authorized", async () => {
    state.authorized = false;
    expect(await page(path+"?view=private&item="+restricted.id)).not.toContain(restricted.title.ja);
    expect((await image(restricted.id)).status).toBe(404);
    expect(state.query).not.toHaveBeenCalled(); expect(state.image).not.toHaveBeenCalled(); expect(state.auditView).not.toHaveBeenCalled();
  });
  it("only records shared item views and never opens old personal sessions", async () => {
    expect(await page(path+"?view=private&item="+restricted.id)).not.toContain(restricted.title.ja);
    expect(state.auditView).not.toHaveBeenCalled();
    state.overview = true;
    expect(await page(path+"?view=members&item="+shared.id)).toContain(shared.title.ja);
    expect(state.auditView).toHaveBeenLastCalledWith("overview-fixture",undefined,shared.id);
    expect(await page(path+"?view=members&item="+restricted.id)).toContain(restricted.title.ja);
    expect(state.auditView).toHaveBeenLastCalledWith("overview-fixture",undefined,restricted.id);
  });
  it("follows a shared card and protects photo, thumbnail and audience", async () => {
    state.overview = true;
    const cards = await page(path+"?view=members&lang=zh-tw");
    expect(cards).toContain(shared.title.ja);
    expect(cards).not.toMatch(/legacy-fixture|withdrawn-fixture|member-(?:gallery|thumbnails)\//);
    const match = cards.match(/href="([^"]*item=shared-fixture)"/);
    expect(match).not.toBeNull();
    expect(await page(match![1].replaceAll("&amp;", "&"))).toContain(shared.summary.ja);
    const img = await image(shared.id,shared.photos[0].id);
    expect(img.status).toBe(200);
    expect(img.headers.get("Cache-Control")).toBe("private, no-store");
    expect(img.headers.get("X-Robots-Tag")).toContain("noimageindex");
    expect(await img.text()).toBe("FIXTURE");
    expect(state.image).toHaveBeenCalledExactlyOnceWith(shared.photos[0].storageKey);
  });

  it("shows all live properties to a registered member, but never assigned video or individual files", async () => {
    state.token = ""; state.overview = true;
    state.query.mockResolvedValue([snapshotRow([shared, {...restricted, videoUrl:"https://youtu.be/FAKE1234567"},withdrawn])]);
    const cards = await page(path+"?view=members");
    expect(cards).toContain(shared.title.ja);
    expect(cards).toContain(restricted.title.ja);
    expect(cards).not.toContain(withdrawn.title.ja);
    const detail=await page(path+"?view=members&item="+restricted.id);
    expect(detail).toContain(restricted.summary.ja);
    expect(detail).not.toContain("FAKE1234567");
    expect(detail).not.toContain("/doc/");
    expect((await image(shared.id)).status).toBe(200);
    expect((await image(restricted.id)).status).toBe(200);
  });

  it("does not revive an env listing after the DB catalog is withdrawn, missing or goes down", async () => {
    vi.stubEnv(source, "database-or-env");
    state.overview = true;
    const oldLink = path+"?view=members&item="+legacy.id;
    state.query.mockResolvedValueOnce([sentinel]).mockResolvedValueOnce([sentinel]);
    expect(await page(oldLink)).toContain(legacy.summary.ja);
    expect((await image(legacy.id)).status).toBe(200);
    state.image.mockClear();
    for (const rows of [[snapshotRow([])], [], "error"] as const) {
      if (rows === "error") state.query.mockRejectedValue(new Error("permission denied"));
      else state.query.mockResolvedValue(rows);
      expect(await page(oldLink)).not.toContain(legacy.summary.ja);
      expect((await image(legacy.id)).status).toBe(404);
    }
    expect(state.image).not.toHaveBeenCalled();
  });
});
