import { afterEach, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "../../app/toushi/[portal]/session/route";
import { hashCode, getMember, COOKIE } from "../investor-lounge";
import { investorMaterialsPath } from "../investor-path";

const mocks = vi.hoisted(() => ({ send: vi.fn(), allow: vi.fn(), reserve: vi.fn(), audit: vi.fn() }));
vi.mock("resend", () => ({Resend: class {emails={send:mocks.send};}}));
vi.mock("@/lib/investor-invite-control", () => ({inviteCanAccess:mocks.allow}));
vi.mock("@/lib/investor-audit", () => ({
  auditInvestor:mocks.audit, reserveInvestorAttempt:mocks.reserve, investorOverviewRegistered:vi.fn(),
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
afterEach(() => { vi.unstubAllEnvs();vi.resetAllMocks(); });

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

it("uses a registered email and its existing invitation, without a second step", async () => {
  setup();
  const ok=await request({email,invite});
  expect(ok.headers.get("location")).toContain("view=private");
  expect(getMember(ok.cookies.get(COOKIE)?.value)?.id).toBe(entries[0].id);
  const noInvite=await request({email});
  expect(noInvite.cookies.get(COOKIE)?.value).toBe("");
  const wrongEmail=await request({email:"other@example.test",invite});
  expect(wrongEmail.cookies.get(COOKIE)?.value).toBe("");
  mocks.allow.mockResolvedValueOnce(false);
  expect((await request({email,invite})).cookies.get(COOKIE)?.value).toBe("");
  expect(mocks.send).not.toHaveBeenCalled();
});
