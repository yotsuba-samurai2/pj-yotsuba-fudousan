import {beforeAll,afterAll,describe,it,expect} from "vitest";
import {NextRequest} from "next/server";
import {GET,POST} from "@/app/club-private/[[...parts]]/route";
import {prisma} from "@/lib/prisma";
import {SESSION,ORIGIN,digest,fresh} from "../policy";
import {setGrant} from "../store";

const enabled=process.env.RUN_PRIVATE_CLUB_LOCAL_TEST==="1";
const holder="approved@example.test",other="other@example.test";
const ids=["20000000-0000-4000-8000-000000000001","20000000-0000-4000-8000-000000000002"];
const assetids=["30000000-0000-4000-8000-000000000001","30000000-0000-4000-8000-000000000002"];
const ctx=(parts:string[])=>({params:Promise.resolve({parts})});
const req=(parts:string[],cookie="",form?:Record<string,string>,origin=ORIGIN)=>new NextRequest(ORIGIN+"/club-private/"+parts.join("/"),{method:form?"POST":"GET",headers:{Cookie:cookie,Origin:origin},body:form?new URLSearchParams(form):undefined});
const read=(p:string[],cookie="")=>GET(req(p,cookie),ctx(p));
const post=(p:string[],cookie:string,form:Record<string,string>,origin=ORIGIN)=>POST(req(p,cookie,form,origin),ctx(p));
describe.skipIf(!enabled)("isolated real PostgreSQL, synthetic data, real routes",()=>{
 beforeAll(async()=>{
  // Never run integration tests against an internet/production database.
  const u=new URL(process.env.DATABASE_URL??"");if(u.hostname!=="localhost"||u.pathname!=="/premium_fixture"||!u.searchParams.get("host")?.startsWith("/private/tmp/luck428-premium-localtest-"))throw Error("Requires disposable local fixture");
  for(let n=0;n<2;n++){
   const c=JSON.stringify({ja:{title:"fixture "+n,summary:"test",detail:"local test"}});
   await prisma.$executeRaw`INSERT INTO investor_private.premium_item(id,price_jpy,content,published) VALUES(${ids[n]}::uuid,5500000000,${c}::jsonb,true)`;
   await prisma.$executeRaw`INSERT INTO investor_private.premium_asset(id,item_id,title,mime,body)
      VALUES(${assetids[n]}::uuid,${ids[n]}::uuid,'fixture','application/pdf',${Buffer.from("%PDF-1.4 fixture"+n)})`;
  }
  expect(await setGrant(holder,ids[0],"grant",new Date(Date.now()+3600000))).toBe(true);
  expect(await setGrant(other,ids[1],"grant",new Date(Date.now()+3600000))).toBe(true);
 });
 afterAll(async()=>{await prisma.$disconnect();});
 it("rejects retired email routes and checks existing sessions and fresh grants for listing, detail and direct assets",async()=>{
 const landing=await read([]);expect(landing.status).toBe(200);expect(await landing.text()).not.toContain("fixture 0");
 for(const p of [["item",ids[0]],["asset",assetids[0]]])expect((await read(p,"ordinary_club=fake")).status).toBe(404);
 expect(await (await read([])).text()).not.toContain("<form");
 expect((await read(["confirm"])).status).toBe(404);
 for(const endpoint of ["request","redeem"]) {
   const response=await post([endpoint],"",{email:holder,proof:fresh()});
   expect(response.status).toBe(404);expect(response.cookies.get(SESSION)).toBeUndefined();
 }
 const token=fresh(),cookie=SESSION+"="+token;
 await prisma.$executeRaw`INSERT INTO investor_private.premium_session(token_hash,viewer_hash,expires_at)
 VALUES (${digest("session",token)},${digest("viewer",holder)},now()+interval '1 hour')`;
 const listed=await (await read([],cookie)).text();expect(listed).toContain("fixture 0");expect(listed).not.toContain("fixture 1");
 expect((await read(["item",ids[0]],cookie)).status).toBe(200);
 expect((await read(["item",ids[1]],cookie)).status).toBe(404);
 const file=await read(["asset",assetids[0]],cookie);expect(file.status).toBe(200);expect(file.headers.get("Cache-Control")).toContain("no-store");expect(await file.text()).toBe("%PDF-1.4 fixture0");
 expect((await read(["asset",assetids[1]],cookie)).status).toBe(404);
 expect(await setGrant(holder,ids[0],"revoke",null)).toBe(true);expect((await read(["asset",assetids[0]],cookie)).status).toBe(404);
 expect(await setGrant(holder,ids[0],"grant",new Date(Date.now()+3600000))).toBe(true);
 await prisma.$executeRaw`UPDATE investor_private.premium_grant SET expires_at=now()-interval '1 second' WHERE item_id=${ids[0]}::uuid`;
 expect((await read(["item",ids[0]],cookie)).status).toBe(404);expect((await read(["asset",assetids[0]],cookie)).status).toBe(404);
 expect(await setGrant(holder,ids[0],"grant",new Date(Date.now()+3600000))).toBe(true);
 await prisma.$executeRaw`UPDATE investor_private.premium_session SET expires_at=now()-interval '1 second' WHERE token_hash=${digest("session",token??"")}`;
 expect((await read(["asset",assetids[0]],cookie)).status).toBe(404);
 });
 it("has no table-level read privileges for client roles",async()=>{
 const result=await prisma.$queryRaw<{n:number}[]>`SELECT count(*)::int AS n FROM pg_tables WHERE schemaname='investor_private' AND tablename LIKE 'premium_%'
 AND (NOT rowsecurity OR has_table_privilege('anon','investor_private.'||tablename,'SELECT') OR has_table_privilege('authenticated','investor_private.'||tablename,'SELECT'))`;
 expect(result[0].n).toBe(0);
 });
});