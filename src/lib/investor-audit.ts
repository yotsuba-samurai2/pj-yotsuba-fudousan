import { prisma } from "@/lib/prisma";
import { allowsDemoOverview, hasActiveOverviewGrant, investorEmailDigest, overviewSessionDigest } from "@/lib/investor-lounge";

export type InvestorEvent = "sign_in" | "page_view" | "folder_open" | "document_open";
export async function auditInvestor(member: string, event: InvestorEvent, doc?: string) {
  try {
    await prisma.$executeRaw`INSERT INTO "investor_access_log" ("member_id","event","document_id") VALUES (${member},${event},${doc ?? null})`;
    return true;
  } catch {
    // Never log emails, codes, document URLs, or SQL errors with user parameters.
    console.error("investor_access_log_write_failed");
    return false;
  }
}
export type Activity = { id: string; member: string; event: InvestorEvent; document: string | null; time: Date };
export function listInvestorActivity() {
  return prisma.$queryRaw<Activity[]>`
    SELECT "id"::text AS id,"member_id" AS member,"event","document_id" AS document,"occurred_at" AS time
    FROM "investor_access_log"
    WHERE "occurred_at" >= CURRENT_TIMESTAMP - INTERVAL '90 days'
    ORDER BY "occurred_at" DESC, "id" DESC LIMIT 500`;
}

export async function reserveInvestorAttempt(member: string) {
  const allowed = await prisma.$queryRaw<{attempts: number}[]>`
    INSERT INTO "investor_signin_limit" AS lim ("member_id","window_start","attempts")
    VALUES (${member}, CURRENT_TIMESTAMP, 1)
    ON CONFLICT ("member_id") DO UPDATE
    SET "attempts" = CASE WHEN lim."window_start" <= CURRENT_TIMESTAMP - INTERVAL '15 minutes' THEN 1 ELSE lim."attempts" + 1 END,
        "window_start" = CASE WHEN lim."window_start" <= CURRENT_TIMESTAMP - INTERVAL '15 minutes' THEN CURRENT_TIMESTAMP ELSE lim."window_start" END
    WHERE lim."window_start" <= CURRENT_TIMESTAMP - INTERVAL '15 minutes' OR lim."attempts" < 5
    RETURNING "attempts"`;
  return allowed.length === 1;
}

export async function investorOverviewRegistered(address: string) {
  const digest = investorEmailDigest(address);
  if (!digest) return false;
  return investorOverviewStatus(digest);
}
async function investorOverviewStatus(digest:string) {
  const rows = await prisma.$queryRaw<{ enabled: boolean }[]>`
    SELECT "enabled" FROM "investor_overview_members" WHERE "email_digest" = ${digest}`;
  return rows[0]?.enabled ?? null;
}

export async function setInvestorOverviewMember(address: string, enabled: boolean) {
  const digest = investorEmailDigest(address);
  if (!digest) throw new Error("Overview registration unavailable");
  await prisma.$executeRaw`
    INSERT INTO "investor_overview_members" ("email_digest","enabled","updated_at")
    VALUES (${digest},${enabled},CURRENT_TIMESTAMP)
    ON CONFLICT ("email_digest") DO UPDATE SET "enabled" = EXCLUDED."enabled", "updated_at" = CURRENT_TIMESTAMP`;
}

export async function authorizeInvestorOverview(token?:string) {
  if (!allowsDemoOverview()) return false;
  const digest = overviewSessionDigest(token);
  if (!digest) return false;
  try {
    const status = await investorOverviewStatus(digest);
    return status ?? hasActiveOverviewGrant(digest);
  } catch {
    return false;
  }
}
