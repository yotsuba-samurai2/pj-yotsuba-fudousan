import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { TOKEN, UUID, content, digest, type Lang, normalizedEmail } from "./policy";

export async function endSession(raw:string) {
 if(TOKEN.test(raw))await prisma.$executeRaw`DELETE FROM investor_private.premium_session WHERE token_hash=${digest("session",raw)}`;
}
function allowed(raw:string) {
 return Prisma.sql`FROM investor_private.premium_session s
 JOIN investor_private.premium_grant g ON s.viewer_hash=g.viewer_hash
 JOIN investor_private.premium_item i ON i.id=g.item_id
 WHERE s.token_hash=${digest("session",raw)} AND s.expires_at>now() AND g.revoked_at IS NULL
 AND g.expires_at>now() AND i.published AND i.price_jpy>=5500000000`;
}
export async function cards(raw:string,lang:Lang,id?:string) {
 if(!TOKEN.test(raw) || (id!==undefined&&!UUID.test(id)))return [];
 const rows=await prisma.$queryRaw<{id:string;price:string;content:unknown}[]>`SELECT i.id::text,i.price_jpy::text AS price,i.content
 ${allowed(raw)} ${id===undefined?Prisma.empty:Prisma.sql`AND i.id=${id}::uuid`}
 ORDER BY i.price_jpy DESC, i.id`;
 return rows.flatMap(r=>{const c=content(r.content,lang);return c?[{id:r.id,price:r.price,...c}]:[];});
}
export async function assets(raw:string,item:string) {
 if(!TOKEN.test(raw)||!UUID.test(item))return [];
 return prisma.$queryRaw<{id:string;title:string;mime:string}[]>`SELECT a.id::text,a.title,a.mime FROM investor_private.premium_asset a
 WHERE a.item_id=${item}::uuid AND EXISTS(SELECT 1 ${allowed(raw)} AND i.id=a.item_id) ORDER BY a.title,a.id`;
}
export async function asset(raw:string,id:string){
 if(!TOKEN.test(raw)||!UUID.test(id))return null;
 const rows=await prisma.$queryRaw<{mime:string;body:Uint8Array}[]>`SELECT a.mime,a.body FROM investor_private.premium_asset a
 WHERE a.id=${id}::uuid AND EXISTS(SELECT 1 ${allowed(raw)} AND i.id=a.item_id) LIMIT 1`;
 return rows[0]??null;
}
export async function ownerItems() {
 const rows=await prisma.$queryRaw<{id:string;content:unknown;published:boolean}[]>`SELECT id::text,content,published
   FROM investor_private.premium_item ORDER BY price_jpy DESC,id`;
 return rows.flatMap(r=>{const c=content(r.content,"ja");return c?[{id:r.id,title:c.title,published:r.published}]:[];});
}
export async function setGrant(email:string,id:string,action:"grant"|"revoke",expires:Date|null){
 const norm=normalizedEmail(email); if(!norm||!UUID.test(id))return false;
 const v=digest("viewer",norm);
 if(action==="revoke"){
   return (await prisma.$executeRaw`UPDATE investor_private.premium_grant SET revoked_at=now()
   WHERE viewer_hash=${v} AND item_id=${id}::uuid AND revoked_at IS NULL`)===1;
 }
 if(!expires||!Number.isFinite(+expires)||+expires<=Date.now()||+expires>Date.now()+90*86400000)return false;
 return (await prisma.$executeRaw`INSERT INTO investor_private.premium_grant (viewer_hash,item_id,expires_at)
  SELECT ${v},id,${expires} FROM investor_private.premium_item WHERE id=${id}::uuid AND published
  ON CONFLICT(viewer_hash,item_id) DO UPDATE SET expires_at=excluded.expires_at,revoked_at=NULL,granted_at=now()`)===1;
}