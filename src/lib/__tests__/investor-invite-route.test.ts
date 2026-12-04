import { afterEach, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { GET as retiredDocument } from "../../app/toushi/[portal]/doc/[id]/route";
import { POST } from "../../app/toushi/[portal]/session/route";
import { hashCode, overviewSessionDigest, investorEmailDigest, OVERVIEW_COOKIE } from "../investor-lounge";
import { investorMaterialsPath } from "../investor-path";
import { SESSION } from "../private-club/policy";

const mocks = vi.hoisted(() => ({ send: vi.fn(), allow: vi.fn(), reserve: vi.fn(), audit: vi.fn(), registered:vi.fn(), cards:vi.fn() }));
vi.mock("@/lib/private-club/store", () => ({cards:mocks.cards}));
vi.mock("resend", () => ({Resend: class {emails={send:mocks.send};}}));
vi.mock("@/lib/investor-invite-control", () => ({inviteCanAccess:mocks.allow}));
vi.mock("@/lib/investor-audit", () => ({
  auditInvestor:mocks.audit, reserveInvestorAttempt:mocks.reserve, investorOverviewRegistered:mocks.registered,
}));

const email = "club-member@example.test";
const invite = "A".repeat(43);
const entries = [{id:"fixture-member",email,inviteHash:hashCode(invite),expiresAt:"2099-01-01T00:00:00Z",documents:[]}];

function setup() {
  const vars={INVESTOR_PATH_LABEL:"12345678",INVESTOR_ORIGIN:"https://luck428.com",
    INVESTOR_GRANTS:JSON.stringify(entries), INVESTOR_SESSION_KEY:"a".repeat(64),
    INVESTOR_EMAIL_LOGIN:"enabled",RESEND_API_KEY:"test"};
  for (const [k,v] of Object.entries(vars)) vi.stubEnv(k,v);
  vi.stubEnv("INVESTOR_DEMO_OVERVIEW", "");
  mocks.allow.mockResolvedValue(true);
  mocks.reserve.mockResolvedValue(true);
  mocks.audit.mockResolvedValue(true);
}
function request(fields:Record<string,string>) {
  const path=investorMaterialsPath()!;
  return POST(new NextRequest("https://luck428.com"+path+"/session",{
    method:"POST", headers:{origin:"https://luck428.com","content-type":"application/x-www-form-urlencoded"},
    body:new URLSearchParams(fields).toString(),
  }),{params:Promise.resolve({portal:path.slice(1)})});
}
afterEach(() => { vi.useRealTimers();vi.unstubAllEnvs();vi.resetAllMocks(); });

it("rejects obsolete code forms without sending email, even with the old settings", async () => {
  setup();
  for (const intent of ["email-start","email-code"]) {
    const response=await request({intent,email});
    expect(response.status).toBe(404);
    expect(response.cookies.getAll()).toEqual([]);
  }
  expect(mocks.send).not.toHaveBeenCalled();
  expect(mocks.audit).not.toHaveBeenCalled();
});

it("admits a registered address from the common form; no code, no private invitation", async () => {
  setup();
  mocks.registered.mockImplementation(async (address:string) => address === email);
  const ok=await request({email,intent:"members"});
  expect(ok.headers.get("location")).toContain("view=members");
  expect(overviewSessionDigest(ok.cookies.get(OVERVIEW_COOKIE)?.value)).toBe(investorEmailDigest(email));
  expect((await request({email:"other@example.test",intent:"members"})).cookies.get(OVERVIEW_COOKIE)).toBeUndefined();
  expect((await request({email,invite})).cookies.get(OVERVIEW_COOKIE)).toBeUndefined();
  expect(mocks.send).not.toHaveBeenCalled();
});

it("retires individual file delivery without a redirect or a file body", async () => {
  const res = await retiredDocument();
  expect(res.status).toBe(404);
  expect(res.headers.get("Cache-Control")).toBe("private, no-store");
  expect(await res.text()).toBe("");
});

it("admits only the configured lunch guest number and applies a shared guest-only limiter", async () => {
  setup();
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-02T11:30:00+09:00"));
  vi.stubEnv("INVESTOR_LUNCH_GUEST_CODE", "57263190");
  const success = await request({email:"57263190", intent:"members", lang:"zh"});
  expect(success.headers.get("location")).toContain("lang=zh&view=members");
  expect(success.cookies.get(OVERVIEW_COOKIE)?.value).toBeTruthy();
  expect(mocks.registered).not.toHaveBeenCalled();
  expect(mocks.reserve).toHaveBeenCalledWith("lunch-guest-2026-12-02");
  expect((await request({email:"57263191", intent:"members"})).cookies.get(OVERVIEW_COOKIE)).toBeUndefined();
  mocks.reserve.mockImplementation(async (scope:string) => scope !== "lunch-guest-2026-12-02");
  expect((await request({email:"57263190", intent:"members"})).cookies.get(OVERVIEW_COOKIE)).toBeUndefined();
  mocks.registered.mockResolvedValueOnce(true);
  expect((await request({email,intent:"members"})).cookies.get(OVERVIEW_COOKIE)?.value).toBeTruthy();
  mocks.reserve.mockResolvedValue(true);
  vi.setSystemTime(new Date("2026-12-03T00:00:00+09:00"));
  expect((await request({email:"57263190", intent:"members"})).cookies.get(OVERVIEW_COOKIE)).toBeUndefined();
});

it("uses the common member lookup for the annex without issuing an invitation or sending email", async () => {
  setup();
  mocks.registered.mockImplementation(async (address:string) => address === email);
  const annex = "https://luck428.com" + investorMaterialsPath() + "/annex";
  const fields = {intent:"members",destination:"annex",lang:"zh"};
  const success = await request({...fields,email});
  expect(success.status).toBe(303);
  expect(success.headers.get("location")).toBe(annex+"?lang=zh");
  expect(success.cookies.getAll().map(x=>x.name)).toEqual([OVERVIEW_COOKIE]);
  expect(overviewSessionDigest(success.cookies.get(OVERVIEW_COOKIE)?.value)).toBe(investorEmailDigest(email));
  expect(success.cookies.get(OVERVIEW_COOKIE)?.path).toBe(investorMaterialsPath());
  expect(mocks.registered).toHaveBeenCalledWith(email);
  const rejected = await request({...fields,email:"unknown@example.test"});
  expect(rejected.headers.get("location")).toBe(annex+"?lang=zh&status=members-retry");
  expect(rejected.cookies.getAll()).toEqual([]);
  const unrelated = await request({...fields,email,destination:"https://example.test"});
  expect(unrelated.headers.get("location")).toBe("https://luck428.com"+investorMaterialsPath()+"?lang=zh&view=members");
  expect(mocks.send).not.toHaveBeenCalled();
});

it("does not accept the temporary numeric guest path on the annex form", async () => {
  setup();
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-02T11:30:00+09:00"));
  vi.stubEnv("INVESTOR_LUNCH_GUEST_CODE", "33337890");
  expect((await request({email:"33337890",intent:"members",destination:"annex"})).cookies.getAll()).toEqual([]);
  expect(mocks.registered).not.toHaveBeenCalled();
});

it("continues the personal invitation after a first-time sign in, and retains it on a mistyped email", async () => {
  setup();
  mocks.registered.mockImplementation(async (address:string) => address === email);
  const proof = "P".repeat(43);
  const fields = {intent:"members",destination:"annex",annex_invite:proof,lang:"zh"};
  const retry = await request({...fields,email:"typo@example.test"});
  expect(retry.status).toBe(200);
  expect(retry.headers.get("cache-control")).toContain("no-store");
  expect(retry.headers.get("location")).toBeNull();
  expect(await retry.text()).toContain('name="annex_invite" value="'+proof+'"');
  expect(retry.cookies.getAll()).toEqual([]);
  expect(mocks.cards).not.toHaveBeenCalled();
  mocks.cards.mockResolvedValueOnce([{id:"synthetic-property"}]);
  const success = await request({...fields,email});
  expect(mocks.cards).toHaveBeenCalledWith(proof,investorEmailDigest(email),"zh");
  expect(success.status).toBe(303);
  expect(success.headers.get("location")).toBe("https://luck428.com"+investorMaterialsPath()+"/annex?lang=zh");
  expect(success.cookies.get(SESSION)?.value).toBe(proof);
  expect(success.cookies.get(SESSION)?.httpOnly).toBe(true);
  expect(success.cookies.get(OVERVIEW_COOKIE)?.value).toBeTruthy();
  expect(mocks.send).not.toHaveBeenCalled();
});

it("rejects a registered signer when the invitation does not cover that address or has expired", async () => {
  setup();
  mocks.registered.mockResolvedValue(true);
  mocks.cards.mockResolvedValue([]);
  const response = await request({email,intent:"members",destination:"annex",annex_invite:"R".repeat(43)});
  expect(response.cookies.getAll()).toEqual([]);
  expect(response.headers.get("location")).toBeNull();
  expect(await response.text()).toContain("招待リンクを開けませんでした");
  expect(mocks.audit).not.toHaveBeenCalled();
});
