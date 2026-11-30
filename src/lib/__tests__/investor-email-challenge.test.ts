import { afterEach, expect, it, vi } from "vitest";
import { activeGrantsForEmail, challengeGrant, createChallenge, readChallenge } from "../investor-email-challenge";
import { grants, hashCode, normalizeEmail } from "../investor-lounge";

const now=Date.parse("2026-11-30T13:00Z");
const sample=["owner-a","owner-b","owner-c","customer"].map((id,i)=>({
  id,name:id,email:id+"@example.test",inviteHash:hashCode(String(i).repeat(43)),
  expiresAt:"2026-12-15T00:00:00Z",documents:[],
}));
function setup() {
  vi.stubEnv("INVESTOR_SESSION_KEY","a".repeat(64));
  vi.stubEnv("INVESTOR_GRANTS",JSON.stringify(sample));
}
afterEach(()=>vi.unstubAllEnvs());
it("uses the same challenge for the three owner aliases and a member without exposing addresses",()=>{
  setup();
  for (const entry of grants()) {
    const matched=activeGrantsForEmail(normalizeEmail(entry.email.toUpperCase()),now);
    expect(matched.map(x=>x.id)).toEqual([entry.id]);
    const issued=createChallenge(matched[0],now);
    expect(issued.cookie).not.toContain(entry.email);
    const c=readChallenge(issued.cookie,now)!;
    expect(challengeGrant(c,issued.code,now)?.id).toBe(entry.id);
    expect(challengeGrant(c,issued.code+"1",now)).toBeNull();
    expect(readChallenge(issued.cookie.replace(entry.id,"member-other"),now)).toBeNull();
    expect(readChallenge(issued.cookie,now+600_000)).toBeNull();
  }
});
it("rejects unmatched, revoked or modified identity and a code from another challenge",()=>{
  setup();
  const entry=grants()[0];
  const issued=createChallenge(entry,now);
  const c=readChallenge(issued.cookie,now)!;
  const dummy=createChallenge(null,now);
  expect(challengeGrant(readChallenge(dummy.cookie,now)!,dummy.code,now)).toBeNull();
  const wrong=issued.code==="00000000"?"11111111":"00000000";
  expect(challengeGrant(c,wrong,now)).toBeNull();
  vi.stubEnv("INVESTOR_GRANTS",JSON.stringify(sample.map((x,i)=>i?x:{...x,email:"other@example.test"})));
  expect(challengeGrant(c,issued.code,now)).toBeNull();
  vi.stubEnv("INVESTOR_GRANTS",JSON.stringify(sample.slice(1)));
  expect(challengeGrant(c,issued.code,now)).toBeNull();
});
