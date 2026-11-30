import { afterEach, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "../../app/toushi/[portal]/session/route";
import { hashCode, getMember, COOKIE } from "../investor-lounge";
import { CHALLENGE_COOKIE } from "../investor-email-challenge";
import { investorMaterialsPath } from "../investor-path";

const mocks = vi.hoisted(()=>({
  send:vi.fn(), allow:vi.fn(), reserve:vi.fn(), consume:vi.fn(), audit:vi.fn(),
}));
vi.mock("resend",()=>({Resend: class {emails={send:mocks.send};}}));
vi.mock("@/lib/investor-invite-control",()=>({inviteCanAccess:mocks.allow}));
vi.mock("@/lib/investor-audit",()=>({
  auditInvestor:mocks.audit, consumeInvestorChallenge:mocks.consume,
  reserveInvestorAttempt:mocks.reserve, investorOverviewRegistered:vi.fn(),
}));

const emails=["owner-one@example.test","owner-two@example.test","owner-three@example.test","customer@example.test"];
const records=emails.map((email,i)=>({id:"fixture-"+i,email,inviteHash:hashCode(String(i).repeat(43)),expiresAt:"2099-01-01T00:00:00Z",documents:[]}));
function setup() {
  const vars={INVESTOR_PATH_LABEL:"12345678",INVESTOR_ORIGIN:"https://luck428.com",INVESTOR_GRANTS:JSON.stringify(records),
    INVESTOR_SESSION_KEY:"a".repeat(64),INVESTOR_EMAIL_LOGIN:"enabled",INVESTOR_RETIRE_OWNER_INVITES:"enabled",RESEND_API_KEY:"test",
    INVESTOR_AUDIT_OWNER_EMAILS:emails.slice(0,3).join(",")};
  for (const [k,v] of Object.entries(vars))vi.stubEnv(k,v);
  mocks.send.mockResolvedValue({data:{id:"stub"},error:null});
  mocks.allow.mockResolvedValue(true);
  mocks.reserve.mockResolvedValue(true);
  mocks.consume.mockResolvedValue(true);
  mocks.audit.mockResolvedValue(true);
}
function request(fields:Record<string,string>,cookie?:string,origin="https://luck428.com") {
  const path=investorMaterialsPath()!;
  const headers:Record<string,string>={origin,"content-type":"application/x-www-form-urlencoded"};
  if(cookie)headers.cookie=CHALLENGE_COOKIE+"="+cookie;
  return POST(new NextRequest("https://luck428.com"+path+"/session",{method:"POST",headers,body:new URLSearchParams(fields).toString()}),{params:Promise.resolve({portal:path.slice(1)})});
}
afterEach(()=>{vi.unstubAllEnvs();vi.resetAllMocks();});

it("authenticates only after the delivered code and keeps customer grant identity",async()=>{
  setup();
  for(const [i,email] of emails.entries()){
    const pending=await request({intent:"email-start",email,lang:"zh-tw"});
    expect(pending.headers.get("location")).toContain("status=code-sent");
    expect(pending.cookies.get(COOKIE)).toBeUndefined();
    const message=mocks.send.mock.lastCall![0];
    expect(message.to).toBe(email);
    expect(message.subject).toBe("四葉俱樂部登入驗證碼");
    const code=message.text.match(/\d{8}$/)[0];
    const cookie=pending.cookies.get(CHALLENGE_COOKIE)!.value;
    const response=await request({intent:"email-code",code,lang:"zh-tw"},cookie);
    expect(response.headers.get("location")).toContain("view=private");
    expect(getMember(response.cookies.get(COOKIE)?.value)?.id).toBe(records[i].id);
  }
});
it("blocks retries, revoked accounts and legacy owner invites while retaining the customer fallback",async()=>{
  setup();
  const pending=await request({intent:"email-start",email:emails[0]});
  const cookie=pending.cookies.get(CHALLENGE_COOKIE)!.value;
  const code=mocks.send.mock.lastCall![0].text.match(/\d{8}$/)[0];
  mocks.consume.mockResolvedValue(false);
  expect((await request({intent:"email-code",code},cookie)).cookies.get(COOKIE)).toBeUndefined();
  mocks.allow.mockResolvedValue(false);
  expect((await request({intent:"email-code",code},cookie)).cookies.get(COOKIE)).toBeUndefined();
  mocks.allow.mockResolvedValue(true);
  expect((await request({invite:"0".repeat(43),email:emails[0]})).cookies.get(COOKIE)).toBeUndefined();
  expect(getMember((await request({invite:"3".repeat(43),email:emails[3]})).cookies.get(COOKIE)?.value)?.id).toBe("fixture-3");
  expect((await request({intent:"email-start",email:emails[0]},undefined,"https://external.example")).status).toBe(403);
  const unknown=await request({intent:"email-start",email:"unknown@example.test"});
  expect(unknown.headers.get("location")).toContain("status=code-sent");
  expect(mocks.send).toHaveBeenCalledTimes(1);
});
