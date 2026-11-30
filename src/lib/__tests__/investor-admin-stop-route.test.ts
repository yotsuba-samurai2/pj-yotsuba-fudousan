import {afterEach,expect,it,vi} from "vitest";
import {NextRequest} from "next/server";
import {POST} from "../../app/api/admin/investor-invites/route";

const mocks=vi.hoisted(()=>({verify:vi.fn(),revoke:vi.fn()}));
vi.mock("@/lib/api-auth",()=>({verifyInquiryOwner:mocks.verify,AuthError:class extends Error{constructor(public status:number){super();}}}));
vi.mock("@/lib/investor-invite-control",()=>({revokeInvestorInvite:mocks.revoke}));
const args={id:"fixture-owner",actionTag:"a".repeat(64)};
function post(action:string){
  return POST(new NextRequest("https://example.test/api/admin/investor-invites",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...args,action})}));
}
afterEach(()=>vi.resetAllMocks());
it("retired activation cannot change the directory, even for a signed-in owner",async()=>{
  mocks.verify.mockResolvedValue({});
  expect((await post("confirm")).status).toBe(400);
  expect(mocks.revoke).not.toHaveBeenCalled();
});
it("retains the existing owner-protected stop operation",async()=>{
  mocks.verify.mockResolvedValue({});
  mocks.revoke.mockResolvedValue(true);
  expect((await post("revoke")).status).toBe(200);
  expect(mocks.revoke).toHaveBeenCalledExactlyOnceWith(args.id,args.actionTag);
});
