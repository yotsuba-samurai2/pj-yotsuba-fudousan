import { Prisma } from "@prisma/client";
import { investorAuditScope } from "@/lib/investor-audit-scope";
import { prisma } from "@/lib/prisma";
import { MIN_PRICE, TOKEN, UUID, content, digest, type Lang } from "./policy";

const emailDigest = /^[a-f0-9]{64}$/;
export function isAnnexOwner(member:string) {
 try { return investorAuditScope().current.has("overview-"+member); } catch { return false; }
}
export async function issueLink(member:string, items:string[], raw:string, validity:"weekly"|"monthly"="weekly") {
 if(!emailDigest.test(member)||!TOKEN.test(raw)||items.length<1||items.length>25||
    items.some(x=>!UUID.test(x))||new Set(items).size!==items.length)return null;
 const ids=Prisma.sql`ARRAY[${Prisma.join(items)}]::uuid[]`;
 const [row]=await prisma.$queryRaw<{expires:Date}[]>`
 INSERT INTO investor_private.premium_link (member_digest,token_digest,item_ids,expires_at)
 SELECT ${member},${digest("link",raw)},${ids},CASE WHEN ${validity}='monthly' THEN now()+interval '30 days' ELSE now()+interval '168 hours' END
 WHERE (SELECT count(*) FROM investor_private.premium_item WHERE published AND (price_jpy>=5500000000 OR price_band='upper_two_hundred_oku') AND id=ANY(${ids}))=${items.length}
 ON CONFLICT(member_digest) DO UPDATE SET token_digest=excluded.token_digest,item_ids=excluded.item_ids,expires_at=excluded.expires_at,revoked_at=NULL
 RETURNING expires_at AS expires`;
 return row?.expires??null;
}
export async function revokeLink(member:string) {
 if(!emailDigest.test(member))return false;
 return (await prisma.$executeRaw`UPDATE investor_private.premium_link SET revoked_at=now() WHERE member_digest=${member} AND revoked_at IS NULL`)===1;
}
function allowed(raw:string,member:string,annex=false) {
 const token=digest("link",raw);
 const calendar=annex?Prisma.sql`UNION ALL SELECT item_ids FROM investor_private.premium_calendar_link
   WHERE token_digest=${token} AND member_digest=${member} AND starts_at<=now() AND expires_at>now() AND revoked_at IS NULL`:Prisma.empty;
 return Prisma.sql`FROM (SELECT item_ids FROM investor_private.premium_link
  WHERE token_digest=${token} AND member_digest=${member} AND expires_at>now() AND revoked_at IS NULL
  ${calendar}) s JOIN investor_private.premium_item i ON i.id=ANY(s.item_ids)
  WHERE i.published AND (i.price_jpy>=${annex?MIN_PRICE:BigInt(5500000000)} OR i.price_band='upper_two_hundred_oku')
  ${annex?Prisma.sql`AND (NOT i.owner_only OR ${isAnnexOwner(member)})`:Prisma.empty}`;
}
export async function cards(raw:string,member:string,lang:Lang,id?:string,annex=false) {
 if(!TOKEN.test(raw)||!emailDigest.test(member)||(id!==undefined&&!UUID.test(id)))return [];
 const rows=await prisma.$queryRaw<{id:string;price:string|null;band:string|null;content:unknown}[]>`SELECT i.id::text,i.price_jpy::text AS price,i.price_band AS band,i.content
 ${allowed(raw,member,annex)} ${id===undefined?Prisma.empty:Prisma.sql`AND i.id=${id}::uuid`} ORDER BY i.price_jpy DESC NULLS FIRST,i.id`;
 return rows.flatMap(r=>{const c=content(r.content,lang);return c?[{id:r.id,price:r.price,band:r.band,...c}]:[];});
}
export async function assets(raw:string,member:string,item:string,annex=false) {
 if(!TOKEN.test(raw)||!emailDigest.test(member)||!UUID.test(item))return [];
 const refs=annex?Prisma.sql`UNION ALL SELECT p.id::text,p.title,
 CASE WHEN p.storage_key LIKE '%.webp' THEN 'image/webp' WHEN p.storage_key LIKE '%.png' THEN 'image/png' ELSE 'image/jpeg' END
 FROM investor_private.premium_photo_ref p WHERE p.item_id=${item}::uuid
 AND EXISTS(SELECT 1 ${allowed(raw,member,annex)} AND i.id=p.item_id)`:Prisma.empty;
 return prisma.$queryRaw<{id:string;title:string;mime:string}[]>`SELECT a.id::text,a.title,a.mime FROM investor_private.premium_asset a
 WHERE a.item_id=${item}::uuid AND a.mime IN ('image/jpeg','image/png','image/webp') AND EXISTS(SELECT 1 ${allowed(raw,member,annex)} AND i.id=a.item_id)
 ${refs} ORDER BY title,id`;
}
export async function asset(raw:string,member:string,id:string,annex=false){
 if(!TOKEN.test(raw)||!emailDigest.test(member)||!UUID.test(id))return null;
 const rows=await prisma.$queryRaw<{mime:string;body:Uint8Array}[]>`SELECT a.mime,a.body FROM investor_private.premium_asset a
 WHERE a.id=${id}::uuid AND a.mime IN ('image/jpeg','image/png','image/webp') AND EXISTS(SELECT 1 ${allowed(raw,member,annex)} AND i.id=a.item_id) LIMIT 1`;
 return rows[0]??null;
}
export async function ownerItems() {
 const rows=await prisma.$queryRaw<{id:string;content:unknown;published:boolean;ownerOnly:boolean}[]>`SELECT id::text,content,published,owner_only AS "ownerOnly"
   FROM investor_private.premium_item ORDER BY price_jpy DESC NULLS FIRST,id`;
 return rows.flatMap(r=>{const c=content(r.content,"ja");return c?[{id:r.id,title:c.title,published:r.published,ownerOnly:r.ownerOnly}]:[];});
}

export async function photoRef(raw:string,member:string,id:string) {
 if(!TOKEN.test(raw)||!emailDigest.test(member)||!UUID.test(id))return null;
 const [photo]=await prisma.$queryRaw<{storageKey:string}[]>`SELECT p.storage_key AS "storageKey"
 FROM investor_private.premium_photo_ref p WHERE p.id=${id}::uuid
 AND EXISTS(SELECT 1 ${allowed(raw,member,true)} AND i.id=p.item_id)`;
 return photo?.storageKey??null;
}
