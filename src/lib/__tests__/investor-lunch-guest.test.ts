import { describe, expect, it } from "vitest";
import { investorGuestDigest, investorGuestEnd, issueMemberOverview, overviewSessionDigest } from "@/lib/investor-lounge";
const start = Date.parse("2026-12-02T00:00:00+09:00");
const key = "1".repeat(64);
const secret = "87020654";
describe("December 2 guest access", () => {
  it("requires a configured exact eight-digit number and a valid signing key", () => {
    expect(investorGuestDigest(secret, start, secret, key)).toMatch(/^[a-f0-9]{64}$/);
    for (const input of ["1428","11428","00000000","８７０２０６５４"]) expect(investorGuestDigest(input,start,secret,key)).toBeNull();
    expect(investorGuestDigest(secret,start,"",key)).toBeNull();
    expect(investorGuestDigest(secret,start,secret,"bad")).toBeNull();
  });
  it("rejects logins before and after the day and never issues a session beyond it", () => {
    expect(investorGuestDigest(secret,start-1,secret,key)).toBeNull();
    expect(investorGuestDigest(secret,investorGuestEnd,secret,key)).toBeNull();
    const digest = investorGuestDigest(secret,investorGuestEnd-1000,secret,key)!;
    const session = issueMemberOverview(digest,key,investorGuestEnd-1000,investorGuestEnd)!;
    expect(overviewSessionDigest(session,key,investorGuestEnd-1)).toBe(digest);
    expect(overviewSessionDigest(session,key,investorGuestEnd)).toBeNull();
  });
});
