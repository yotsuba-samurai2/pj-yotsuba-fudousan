import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { investorAuditScope } from "@/lib/investor-audit-scope";
import { isAnnexOwner } from "./store";
import { calendarWindow, type annexHistoryFilter } from "./calendar";
import { MIN_PRICE, digest, normalizedEmail, TOKEN, UUID } from "./policy";

const memberId = /^[a-f0-9]{64}$/;
export async function issueCalendarLink(email: string, member: string, items: string[], raw: string, month: "current"|"next") {
  if (normalizedEmail(email)!==email || !memberId.test(member) || !TOKEN.test(raw) || items.length<1 ||
      items.length>25 || new Set(items).size!==items.length || items.some(i=>!UUID.test(i))) return null;
  const {starts,expires} = calendarWindow(new Date(),month);
  const ids=Prisma.sql`ARRAY[${Prisma.join(items)}]::uuid[]`;
  const [result]=await prisma.$queryRaw<{starts:Date;expires:Date}[]>`
    WITH added AS (
      INSERT INTO investor_private.premium_calendar_link
        (member_digest,email,token_digest,item_ids,starts_at,expires_at)
      SELECT ${member},${email},${digest("link",raw)},${ids},${starts}::timestamptz,${expires}::timestamptz
      WHERE ${expires}::timestamptz > now() AND
        (SELECT count(*) FROM investor_private.premium_item
        WHERE published AND (price_jpy>=${MIN_PRICE} OR price_band='upper_two_hundred_oku') AND (NOT owner_only OR ${isAnnexOwner(member)}) AND id=ANY(${ids}))=${items.length}
      ON CONFLICT(member_digest,starts_at) DO UPDATE SET email=excluded.email,token_digest=excluded.token_digest,
        item_ids=excluded.item_ids,expires_at=excluded.expires_at,issued_at=now(),revoked_at=NULL
      RETURNING starts_at,expires_at
    ), superseded_legacy AS (
      UPDATE investor_private.premium_link SET revoked_at=now()
      WHERE member_digest=${member} AND revoked_at IS NULL AND EXISTS(SELECT 1 FROM added WHERE starts_at<=now())
    )
    SELECT starts_at AS starts,expires_at AS expires FROM added`;
  return result??null;
}

export async function stopAnnexLinks(member:string) {
  if(!memberId.test(member))return false;
  const [r]=await prisma.$queryRaw<{ok:boolean}[]>`
    WITH managed AS (UPDATE investor_private.premium_calendar_link SET revoked_at=now()
      WHERE member_digest=${member} AND revoked_at IS NULL AND expires_at>now() RETURNING 1),
    legacy AS (UPDATE investor_private.premium_link SET revoked_at=now()
      WHERE member_digest=${member} AND revoked_at IS NULL AND expires_at>now() RETURNING 1)
    SELECT (EXISTS(SELECT 1 FROM managed) OR EXISTS(SELECT 1 FROM legacy)) AS ok`;
  return r?.ok??false;
}

export async function recordAnnexView(member:string, proof:string, item?:string) {
  if(!memberId.test(member)||!TOKEN.test(proof)||(item&&!UUID.test(item)))return;
  const actor="overview-"+member;
  try {
    if(investorAuditScope().current.has(actor)) return;
    const token=digest("link",proof);
    await prisma.$executeRaw`INSERT INTO investor_private.premium_annex_audit(member_digest,event,item_id)
      SELECT ${member},${item?"item_view":"page_view"},${item??null}::uuid
      WHERE NOT EXISTS (SELECT 1 FROM investor_invite_controls WHERE member_id=${actor} AND omit_activity)
        AND EXISTS (
          SELECT 1 FROM (
            SELECT item_ids FROM investor_private.premium_calendar_link WHERE member_digest=${member}
             AND token_digest=${token} AND revoked_at IS NULL AND starts_at<=now() AND expires_at>now()
            UNION ALL
            SELECT item_ids FROM investor_private.premium_link WHERE member_digest=${member}
             AND token_digest=${token} AND expires_at>now() AND revoked_at IS NULL
          ) scope JOIN investor_private.premium_item i ON i.id=ANY(scope.item_ids)
          WHERE i.published AND NOT i.owner_only AND (i.price_jpy>=${MIN_PRICE} OR i.price_band='upper_two_hundred_oku')
          ${item?Prisma.sql`AND i.id=${item}::uuid`:Prisma.empty}
        )`;
  } catch { console.error("annex_audit_write_failed"); }
}
export async function annexAdminSnapshot(f:ReturnType<typeof annexHistoryFilter>){
  const omit=investorAuditScope().history.map(x=>x.startsWith("overview-")?x.slice(9):x);
  const clauses=[Prisma.sql`a.occurred_at >= now()-interval '90 days'`,
    Prisma.sql`NOT EXISTS(SELECT 1 FROM investor_invite_controls c WHERE c.member_id='overview-'||a.member_digest AND c.omit_activity)`];
  if(omit.length)clauses.push(Prisma.sql`a.member_digest NOT IN (${Prisma.join(omit)})`);
  if(f.from)clauses.push(Prisma.sql`a.occurred_at>=${f.from}`);
  if(f.until)clauses.push(Prisma.sql`a.occurred_at<${f.until}`);
  if(f.member)clauses.push(Prisma.sql`left(a.member_digest,12)=${f.member}`);
  if(f.item)clauses.push(Prisma.sql`a.item_id=${f.item}::uuid`);
  if(f.before)clauses.push(Prisma.sql`a.id<${BigInt(f.before)}`);
  const [history,links]=await Promise.all([
    prisma.$queryRaw<{id:string;member:string;event:string;item:string|null;time:Date}[]>`
      SELECT a.id::text,left(a.member_digest,12) AS member,a.event,a.item_id::text AS item,a.occurred_at AS time
      FROM investor_private.premium_annex_audit a WHERE ${Prisma.join(clauses," AND ")}
      ORDER BY a.id DESC LIMIT 51`,
    prisma.$queryRaw<{id:string;email:string;items:string[];starts:Date;expires:Date;state:string}[]>`
      SELECT left(member_digest,12) AS id,email,item_ids::text[] AS items,starts_at AS starts,expires_at AS expires,
       CASE WHEN revoked_at IS NOT NULL THEN 'stopped' WHEN expires_at<=now() THEN 'expired'
        WHEN starts_at>now() THEN 'scheduled' ELSE 'active' END AS state
      FROM investor_private.premium_calendar_link
      WHERE issued_at>=now()-interval '180 days' ORDER BY starts_at DESC,email LIMIT 250`,
  ]);
  const rows=history.slice(0,50);
  return {history:rows, next:history.length>50?rows[49].id:null, links};
}
