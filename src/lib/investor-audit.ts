import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { allowsDemoOverview, grants, investorEmailDigest, overviewSessionDigest } from "@/lib/investor-lounge";
import { inviteCanAccess, inviteControlMode, watchedInvites } from "@/lib/investor-invite-control";
import { investorAuditScope } from "@/lib/investor-audit-scope";
import { opaqueId, watchEvents, watchPageSize, watchThreshold, type Entry, type InvestorEvent, type WatchFilter, type WatchSnapshot } from "@/lib/investor-watch-shared";

type AuditRecord = {event: InvestorEvent; resource?: string};
async function recordEvents(member: string, events: AuditRecord[]) {
  if (!opaqueId.test(member) || !events.length) return false;
  if (events.some(({event,resource})=>!Object.hasOwn(watchEvents,event) ||
    ((event === "sign_in" || event === "page_view") ? resource !== undefined : !resource || !opaqueId.test(resource)))) return false;
  try {
    // The caller validated the session/grant. Exemption never bypasses auth.
    if (investorAuditScope().current.has(member)) return true;
    const records = events.map(({event,resource})=>Prisma.sql`(${member},${event},${event === "folder_open" || event === "document_open" ? resource : null},${event === "item_view" ? resource : null})`);
    // One statement for a combined folder+property view. A confirmed owner's
    // durable setting still prevents writes if the future configured aliases change.
    await prisma.$executeRaw`INSERT INTO investor_access_log (member_id,event,document_id,property_id)
      SELECT v.* FROM (VALUES ${Prisma.join(records)}) AS v(member_id,event,document_id,property_id)
      WHERE NOT EXISTS (SELECT 1 FROM investor_invite_controls c WHERE c.member_id = v.member_id AND c.omit_activity)`;
    return true;
  } catch {
    console.error("investor_access_log_write_failed");
    return false;
  }
}
export function auditInvestor(member: string, event: InvestorEvent, resource?: string) {
  return recordEvents(member,[{event,resource}]);
}
/** Only actual, authorised targets resolved for the viewer; never log raw query strings. */
export function auditInvestorView(actor: string, folder?: string, property?: string) {
  const events: AuditRecord[] = [];
  if (folder) events.push({event:"folder_open",resource:folder});
  if (property) events.push({event:"item_view",resource:property});
  return recordEvents(actor, events.length ? events : [{event:"page_view"}]);
}

type DbEntry = Omit<Entry,"time"> & { time: Date };
type Recent = { member: string; last_seen: Date; active: boolean; properties: number; documents: number };
export async function investorWatchSnapshot(filter: WatchFilter): Promise<WatchSnapshot> {
  // Apply before pagination, aggregation and alerts. Old rows remain untouched.
  const ownerScope = investorAuditScope();
  const excluded = ownerScope.history;
  const nonOwner = Prisma.sql`member_id NOT IN (${Prisma.join(excluded)})
    AND NOT EXISTS (SELECT 1 FROM investor_invite_controls c WHERE c.member_id = investor_access_log.member_id AND c.omit_activity)`;
  const clauses = [nonOwner,Prisma.sql`occurred_at >= CURRENT_TIMESTAMP - INTERVAL '90 days'`];
  if (filter.from) clauses.push(Prisma.sql`occurred_at >= ${filter.from}`);
  if (filter.until) clauses.push(Prisma.sql`occurred_at < ${filter.until}`);
  if (filter.event) clauses.push(Prisma.sql`event = ${filter.event}`);
  if (filter.member) clauses.push(Prisma.sql`member_id = ${filter.member}`);
  if (filter.property) clauses.push(Prisma.sql`property_id = ${filter.property}`);
  // Anchor on the database timestamp, not a JS millisecond round-trip.
  if (filter.before) clauses.push(Prisma.sql`(occurred_at,id) < (SELECT occurred_at,id FROM investor_access_log WHERE id=${BigInt(filter.before)})`);
  const [rows, recent, invites] = await Promise.all([
    prisma.$queryRaw<DbEntry[]>`SELECT id::text AS id,member_id AS member,event,document_id AS document,property_id AS property,occurred_at AS time
      FROM investor_access_log WHERE ${Prisma.join(clauses," AND ")}
      ORDER BY investor_access_log.occurred_at DESC,investor_access_log.id DESC LIMIT ${watchPageSize+1}`,
    prisma.$queryRaw<Recent[]>`SELECT member_id AS member,MAX(occurred_at) AS last_seen,
      MAX(occurred_at) >= CURRENT_TIMESTAMP - INTERVAL '5 minutes' AS active,
      (COUNT(DISTINCT property_id) FILTER (WHERE event='item_view' AND occurred_at >= CURRENT_TIMESTAMP - INTERVAL '10 minutes'))::int AS properties,
      (COUNT(DISTINCT document_id) FILTER (WHERE event='document_open' AND occurred_at >= CURRENT_TIMESTAMP - INTERVAL '10 minutes'))::int AS documents
      FROM investor_access_log WHERE ${nonOwner} AND occurred_at >= CURRENT_TIMESTAMP - INTERVAL '90 days'
      GROUP BY member_id ORDER BY MAX(occurred_at) DESC`,
    watchedInvites(),
  ]);
  const byMember = new Map(recent.map(row => [row.member,row]));
  const safeID = (value: string | null) => value && opaqueId.test(value) ? value : null;
  const page = rows.slice(0,watchPageSize).map(row => ({
    id: row.id, member: safeID(row.member) ?? "記録外", event: row.event, document: safeID(row.document), property: safeID(row.property), time: row.time.toISOString(),
  }));
  return {
    rows: page, next: rows.length > watchPageSize ? page[page.length-1].id : null,
    asOf: new Date().toISOString(), ownerAliases: ownerScope.ownerAliases, matchedAliases: ownerScope.matchedAliases, demoOverview: allowsDemoOverview(), mode: inviteControlMode(),
    invites: invites.map(i=>({...i,lastSeen:byMember.get(i.id)?.last_seen.toISOString() ?? null})).sort((a,b)=>(b.lastSeen ?? "").localeCompare(a.lastSeen ?? "") || a.id.localeCompare(b.id)),
    activeCount: recent.filter(r => r.active).length,
    alerts: recent.filter(r => opaqueId.test(r.member) && (r.properties >= watchThreshold || r.documents >= watchThreshold))
      .map(({ member, properties, documents })=>({ member, properties, documents })),
  };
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

/** Atomically consume a verified, short-lived challenge. */
export async function consumeInvestorChallenge(nonce: string) {
  if (!/^[a-f0-9]{32}$/.test(nonce)) return false;
  const used = await prisma.$executeRaw`
    INSERT INTO "investor_signin_limit" ("member_id","window_start","attempts")
    VALUES (${"email-used-"+nonce}, CURRENT_TIMESTAMP, 1)
    ON CONFLICT ("member_id") DO NOTHING`;
  return used === 1;
}

async function overviewEnabled(digest: string) {
  const [row] = await prisma.$queryRaw<{ enabled: boolean }[]>`
    SELECT "enabled" FROM "investor_overview_members" WHERE "email_digest" = ${digest}`;
  if (row?.enabled === false) return false;
  // A stopped private invitation must not keep its demo overview access via the
  // legacy email-directory fallback. The email-only path is off in production.
  const linked = grants().filter(g => investorEmailDigest(g.email) === digest);
  if (linked.length) {
    for (const g of linked) if (await inviteCanAccess(g)) return true;
    return false;
  }
  return row?.enabled === true;
}
export async function investorOverviewRegistered(address: string) {
  const digest = investorEmailDigest(address);
  return !!digest && overviewEnabled(digest);
}
export async function setInvestorOverviewMember(address: string, enabled: boolean) {
  const digest = investorEmailDigest(address);
  if (!digest) throw new Error("Overview registration unavailable");
  await prisma.$executeRaw`
    INSERT INTO "investor_overview_members" ("email_digest","enabled","updated_at")
    VALUES (${digest},${enabled},CURRENT_TIMESTAMP)
    ON CONFLICT ("email_digest") DO UPDATE SET "enabled" = EXCLUDED."enabled", "updated_at" = CURRENT_TIMESTAMP`;
}

export async function authorizeInvestorOverviewActor(token?: string) {
  if (!allowsDemoOverview()) return null;
  const digest = overviewSessionDigest(token);
  if (!digest) return null;
  try { return await overviewEnabled(digest) ? "overview-" + digest : null; }
  catch { return null; }
}
export async function authorizeInvestorOverview(token?: string) {
  return !!(await authorizeInvestorOverviewActor(token));
}
