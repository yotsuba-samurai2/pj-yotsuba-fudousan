import { afterEach, expect, it, vi } from "vitest";
import { parseWatchFilter, pollingMs } from "../investor-watch-shared";
import { startWatchPoll } from "../investor-watch-poll";
import { classifyInvite, inviteControlMode } from "../investor-invite-control";
import { investorAuditScope } from "../investor-audit-scope";
import { hashCode, type Grant } from "../investor-lounge";

const q = (v: string) => parseWatchFilter(new URLSearchParams(v));
const sample: Grant = { id:"fixture-owner",email:"fixture-owner@example.invalid",expiresAt:"2099-12-31T00:00:00Z",inviteHash:hashCode("synthetic"),documents:[] };
afterEach(()=>{ vi.useRealTimers(); vi.unstubAllEnvs(); });
it("parses inclusive Japan calendar days into precise UTC instants, including leap days",()=>{
  const f=q("from=2024-02-29&to=2024-02-29&member=guest-001&event=item_view&property=item-001&before=998");
  expect(f.from?.toISOString()).toBe("2024-02-28T15:00:00.000Z");
  expect(f.until?.toISOString()).toBe("2024-02-29T15:00:00.000Z");
  expect(f).toMatchObject({member:"guest-001",event:"item_view",property:"item-001",before:"998"});
});
it.each(["from=2026-02-29","from=2026-11-30&to=2026-11-29","member=user@example.invalid","event=constructor","event=other","before=9223372036854775808","before=0","event=sign_in&event=sign_in","name=x"])("rejects invalid query %s",value=>expect(()=>q(value)).toThrow());
it("updates on open and at 15s; never overlaps, suspends while hidden and detaches",async()=>{
  vi.useFakeTimers();
  let visible=true, listener=()=>{}, detach=false, release=()=>{};
  const calls: AbortSignal[]=[];
  const stop=startWatchPoll(async signal => {calls.push(signal); await new Promise<void>(resolve=>{release=resolve;});},true,{
    visible:()=>visible,observe(fn){listener=fn;return()=>{detach=true;};},
  });
  expect(calls).toHaveLength(1);
  await vi.advanceTimersByTimeAsync(2*pollingMs); expect(calls).toHaveLength(1);
  release(); await vi.advanceTimersByTimeAsync(0);
  visible=false; await vi.advanceTimersByTimeAsync(pollingMs); expect(calls).toHaveLength(1);
  visible=true; listener(); expect(calls).toHaveLength(2);
  release(); await vi.advanceTimersByTimeAsync(pollingMs); expect(calls).toHaveLength(3);
  stop(); expect(calls[2].aborted).toBe(true); expect(detach).toBe(true);
  release(); await vi.advanceTimersByTimeAsync(60_000); expect(calls).toHaveLength(3);
});
it("manual and historical modes fetch once, without timer or visibility subscription",async()=>{
  vi.useFakeTimers();const read=vi.fn(async()=>{}),observe=vi.fn(()=>()=>{});
  const stop=startWatchPoll(read,false,{visible:()=>true,observe});
  await vi.advanceTimersByTimeAsync(60_000); expect(read).toHaveBeenCalledTimes(1);expect(observe).not.toHaveBeenCalled();stop();
});
it("distinguishes expired, removed and revoked; typo does not loosen enforcement",()=>{
  expect(inviteControlMode("required")).toBe("required");expect(inviteControlMode("requried")).toBe("invalid");
  expect(classifyInvite(sample)).toBe("pending");
  expect(classifyInvite({...sample,expiresAt:"2000-01-01T00:00:00Z"})).toBe("expired");
  expect(classifyInvite(undefined)).toBe("removed");
  expect(classifyInvite(undefined,{member_id:sample.id,revision:"a".repeat(64),revoked_at:new Date(),omit_activity:false})).toBe("revoked");
});
it("uses validated server grants/aliases, not names, for owner omissions; never includes retired IDs as current exemptions",()=>{
  vi.stubEnv("INVESTOR_SESSION_KEY","1".repeat(64));
  vi.stubEnv("INVESTOR_AUDIT_OWNER_EMAILS", "FIXTURE-OWNER@example.invalid,other-fixture@example.invalid,third-fixture@example.invalid");
  vi.stubEnv("INVESTOR_AUDIT_OWNER_PAST_IDS","retired-001");
  vi.stubEnv("INVESTOR_GRANTS",JSON.stringify([sample,{...sample,id:"guest-001",inviteHash:hashCode("different"),email:"guest@example.invalid",name:"Owner"}]));
  const scope=investorAuditScope();
  expect(scope.current.has(sample.id)).toBe(true);expect(scope.current.has("guest-001")).toBe(false);
  expect(scope.current.has("retired-001")).toBe(false);expect(scope.history).toContain("retired-001");
  expect([...scope.current].filter(id=>id.startsWith("overview-"))).toHaveLength(3);
  vi.stubEnv("INVESTOR_AUDIT_OWNER_EMAILS","");expect(investorAuditScope).toThrow();
});
