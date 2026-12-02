import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { TOKEN, UUID, content, digest, type Lang, normalizedEmail } from "./policy";

type DB = Prisma.TransactionClient;
export async function quota(db:DB,key:string,limit:number) {
  const r=await db.$queryRaw<{hits:number}[]>`INSERT INTO investor_private.premium_throttle AS q(key_hash,since,hits)
    VALUES(${digest("throttle",key)},now(),1) ON CONFLICT(key_hash) DO UPDATE
    SET since=CASE WHEN q.since<=now()-interval '15 minutes' THEN now() ELSE q.since END,
        hits=CASE WHEN q.since<=now()-interval '15 minutes' THEN 1 ELSE least(q.hits+1,501) END
    RETURNING hits`;
  return (r[0]?.hits ?? 501)<=limit;
}
export async function makeChallenge(email:string,ip:string,secret:string,browser:string) {
 const v=digest("viewer",email);
 return prisma.$transaction(async tx=>{
   // Bound global and per-network work before creating a per-recipient key.
   if(!await quota(tx,"global",500) || !await quota(tx,"ip:"+ip,30))return false;
   if(!await quota(tx,"recipient:"+v,3))return false;
   await tx.$executeRaw`DELETE FROM investor_private.premium_challenge WHERE expires_at<=now()`;
   await tx.$executeRaw`DELETE FROM investor_private.premium_session WHERE expires_at<=now()`;
   await tx.$executeRaw`DELETE FROM investor_private.premium_throttle WHERE since<now()-interval '24 hours'`;
   const rows=await tx.$queryRaw<{ok:number}[]>`INSERT INTO investor_private.premium_challenge
     (token_hash,viewer_hash,device_hash,expires_at) SELECT ${digest("challenge",secret)},${v},
     ${digest("device",browser)},now()+interval '10 minutes'
     WHERE EXISTS(SELECT 1 FROM investor_private.premium_grant g JOIN investor_private.premium_item i ON i.id=g.item_id
       WHERE g.viewer_hash=${v} AND g.expires_at>now() AND g.revoked_at IS NULL AND i.published)
     RETURNING 1 AS ok`;
   return rows.length===1;
 });
}
export async function redeem(raw:string,device:string,session:string) {
 if(!TOKEN.test(raw)||!TOKEN.test(device)||!TOKEN.test(session))return false;
 const rows=await prisma.$queryRaw<{ok:number}[]>`WITH used AS (
   DELETE FROM investor_private.premium_challenge WHERE token_hash=${digest("challenge",raw)}
   AND device_hash=${digest("device",device)} AND expires_at>now() RETURNING viewer_hash)
   INSERT INTO investor_private.premium_session (token_hash,viewer_hash,expires_at)
   SELECT ${digest("session",session)},u.viewer_hash,now()+interval '4 hours' FROM used u WHERE EXISTS
    (SELECT 1 FROM investor_private.premium_grant g JOIN investor_private.premium_item i ON i.id=g.item_id
     WHERE g.viewer_hash=u.viewer_hash AND g.expires_at>now() AND g.revoked_at IS NULL AND i.published)
    RETURNING 1 AS ok`;
 return rows.length===1;
}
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