import { createHmac } from "node:crypto";
import { prisma } from "@/lib/prisma";
import { getMember, grants, type Grant } from "@/lib/investor-lounge";
import { investorAuditScope } from "@/lib/investor-audit-scope";
import type { InviteAction, InviteMode, InviteState, InviteWatch } from "@/lib/investor-watch-shared";

type Stored = { member_id: string; revision: string; revoked_at: Date | null; omit_activity: boolean };
export function inviteControlMode(raw = process.env.INVESTOR_INVITE_CONTROL_MODE): InviteMode {
  if (raw === undefined || raw === "prepare") return "prepare";
  return raw === "required" ? "required" : "invalid";
}
function revision(grant: Grant, domain: "row" | "action") {
  const key = process.env.INVESTOR_SESSION_KEY;
  if (!key || !/^[a-f0-9]{64}$/.test(key)) throw new Error("Invite control unavailable");
  // Separate from the invite hash and member cookie; action tags cannot log in.
  return createHmac("sha256",key).update(JSON.stringify([domain,grant.id,grant.inviteHash,grant.email.toLowerCase(),grant.expiresAt])).digest("hex");
}
export function classifyInvite(grant: Grant | undefined, stored?: Stored, now = Date.now()): InviteState {
  if (stored?.revoked_at) return "revoked";
  if (!grant) return "removed";
  if (Date.parse(grant.expiresAt) <= now) return "expired";
  if (!stored) return "pending";
  return stored.revision === revision(grant, "row") ? "active" : "changed";
}
export async function inviteCanAccess(grant: Grant) {
  const mode = inviteControlMode();
  if (mode === "invalid" || Date.parse(grant.expiresAt) <= Date.now()) return false;
  // No cache: stopping a grant also covers previously signed member cookies.
  const [row] = await prisma.$queryRaw<Stored[]>`
    SELECT member_id,revision,revoked_at,omit_activity FROM investor_invite_controls WHERE member_id = ${grant.id}`;
  const state = classifyInvite(grant, row);
  return state === "active" || (state === "pending" && mode === "prepare");
}
export async function authorizeInvestorMember(cookie?: string) {
  const member = getMember(cookie);
  if (!member) return null;
  try { return await inviteCanAccess(member) ? member : null; }
  catch { return null; } // DB failure never falls through to env-only grants.
}
export async function watchedInvites(): Promise<InviteWatch[]> {
  const rows = await prisma.$queryRaw<Stored[]>`SELECT member_id,revision,revoked_at,omit_activity FROM investor_invite_controls`;
  const exclusions = investorAuditScope();
  const directory = new Map(grants().map(g => [g.id, g]));
  const stored = new Map(rows.map(r => [r.member_id,r]));
  return [...new Set([...directory.keys(), ...stored.keys()])].map(id => {
    const g = directory.get(id), row = stored.get(id);
    const state = classifyInvite(g,row);
    return { id, email: g?.email ?? null, state, expiresAt: g?.expiresAt ?? null, revokedAt: row?.revoked_at?.toISOString() ?? null, lastSeen: null, omitted: !!row?.omit_activity || exclusions.history.includes(id),
      actionTag: g && state === "pending" ? revision(g,"action") : null };
  });
}
/** One existing configured grant only; no invitation is issued or sent here.
 * Never clear revoked_at. A fresh invitation needs a fresh ID and link. */
export async function changeInviteControl(id: string, action: InviteAction, tag: string) {
  if (inviteControlMode() === "invalid") return false;
  const grant = grants().find(g => g.id === id);
  if (!grant || Date.parse(grant.expiresAt) <= Date.now() || revision(grant,"action") !== tag) return false;
  const rev = revision(grant,"row");
  const omit = investorAuditScope().isOwner(grant);
  if (action === "confirm") {
    return (await prisma.$executeRaw`
      INSERT INTO investor_invite_controls (member_id,revision,omit_activity) VALUES (${id},${rev},${omit})
      ON CONFLICT (member_id) DO NOTHING`) === 1;
  }
  return (await prisma.$executeRaw`
    INSERT INTO investor_invite_controls AS c (member_id,revision,omit_activity,revoked_at) VALUES (${id},${rev},${omit},CURRENT_TIMESTAMP)
    ON CONFLICT (member_id) DO UPDATE SET revoked_at = CURRENT_TIMESTAMP, omit_activity = c.omit_activity OR EXCLUDED.omit_activity
    WHERE c.revoked_at IS NULL AND c.revision = EXCLUDED.revision`) === 1;
}
