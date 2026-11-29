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

describe("private catalog integration with page and thumbnail routes", () => {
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
  it("only records an item view after resolving the database item for this member", async () => {
    expect(await page(path+"?view=private&item="+restricted.id+"&folder=not-a-folder")).toContain(restricted.title.ja);
    expect(state.auditView).toHaveBeenLastCalledWith("test-member-a",undefined,restricted.id);
    state.token=cookie(1);
    expect(await page(path+"?view=private&item="+restricted.id)).not.toContain(restricted.title.ja);
    expect(state.auditView).toHaveBeenLastCalledWith("test-member-b",undefined,undefined);
  });
  it("follows a real card href into its detail and protects photo, thumbnail and audience", async () => {
    const cards = await page(path+"?view=private&lang=zh-tw");
    expect(cards).toContain(restricted.title.ja);
    expect(cards).not.toMatch(/legacy-fixture|withdrawn-fixture|member-(?:gallery|thumbnails)\//);
    const match = cards.match(/href="([^"]*\bitem=restricted-fixture)"/);
    expect(match).not.toBeNull();
    const href = match![1].replaceAll("&amp;", "&");
    expect(await page(href)).toContain(restricted.summary.ja);
    const img = await image(restricted.id, restricted.photos[0].id);
    expect(img.status).toBe(200);
    expect(img.headers.get("Cache-Control")).toBe("private, no-store");
    expect(img.headers.get("X-Robots-Tag")).toContain("noimageindex");
    expect(await img.text()).toBe("FIXTURE");
    expect(state.image).toHaveBeenCalledExactlyOnceWith(restricted.photos[0].storageKey);
    state.image.mockClear();
    state.token = cookie(1);
    expect(await page(path+"?view=private")).not.toContain(restricted.title.ja);
    expect(await page(href)).not.toContain(restricted.summary.ja);
    expect((await image(restricted.id)).status).toBe(404);
    expect((await image(restricted.id, restricted.photos[0].id)).status).toBe(404);
    expect((await image(withdrawn.id)).status).toBe(404);
    expect(state.image).not.toHaveBeenCalled();
  });

  it("restricts an authorized overview to shared listings, including on the image route", async () => {
    state.token = ""; state.overview = true;
    const cards = await page(path+"?view=members");
    expect(cards).toContain(shared.title.ja);
    expect(cards).not.toContain(restricted.title.ja);
    expect(await page(path+"?view=members&item="+restricted.id)).not.toContain(restricted.summary.ja);
    expect((await image(shared.id)).status).toBe(200);
    expect((await image(restricted.id)).status).toBe(404);
  });

  it("does not revive an env listing after the DB catalog is withdrawn, missing or goes down", async () => {
    vi.stubEnv(source, "database-or-env");
    const oldLink = path+"?view=private&item="+legacy.id;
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
