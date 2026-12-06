import { GET as standaloneHome } from "@/app/club-annex/route";
import { POST as standalonePost, GET as standaloneGet } from "@/app/club-annex/[...parts]/route";
import { ANNEX_COOKIE } from "../annex-cookie";
import {beforeAll,afterAll,describe,it,expect} from "vitest";
import {NextRequest} from "next/server";
import {GET,POST} from "@/app/toushi/[portal]/private-room/[[...parts]]/route";
import {GET as oldGet,POST as oldPost} from "@/app/club-private/[[...parts]]/route";
import {OVERVIEW_COOKIE, investorEmailDigest, issueMemberOverview} from "@/lib/investor-lounge";
import {prisma} from "@/lib/prisma";
import {SESSION,ORIGIN,fresh} from "../policy";
import {issueLink,revokeLink,photoRef} from "../store";
import { GET as annexGet, POST as annexPost } from "@/app/toushi/[portal]/annex/[[...parts]]/route";
import { annexAdminSnapshot, issueCalendarLink, stopAnnexLinks } from "../admin-store";
import { POST as memberSession } from "@/app/toushi/[portal]/session/route";
import { annexHistoryFilter } from "../calendar";

const enabled=process.env.RUN_PRIVATE_CLUB_LOCAL_TEST==="1";
let holder:string,other:string;
const testBase="/folia-aurea-123/private-room";
const ids=["20000000-0000-4000-8000-000000000001","20000000-0000-4000-8000-000000000002"];
const assetids=["30000000-0000-4000-8000-000000000001","30000000-0000-4000-8000-000000000002"];
const ctx=(parts:string[])=>({params:Promise.resolve({parts,portal:"folia-aurea-123"})});
const req=(parts:string[],cookie="",form?:Record<string,string>,origin=ORIGIN)=>new NextRequest(ORIGIN+testBase+"/"+parts.join("/"),{method:form?"POST":"GET",headers:{Cookie:cookie,Origin:origin},body:form?new URLSearchParams(form):undefined});
const read=(p:string[],cookie="")=>GET(req(p,cookie),ctx(p));
const post=(p:string[],cookie:string,form:Record<string,string>,origin=ORIGIN)=>POST(req(p,cookie,form,origin),ctx(p));
describe.skipIf(!enabled)("isolated real PostgreSQL, synthetic data, real routes",()=>{
 beforeAll(async()=>{
  // Never run integration tests against an internet/production database.
  const u=new URL(process.env.DATABASE_URL??"");if(u.hostname!=="localhost"||u.pathname!=="/premium_fixture"||!u.searchParams.get("host")?.startsWith("/private/tmp/luck428-premium-localtest-"))throw Error("Requires disposable local fixture");
  process.env.INVESTOR_PATH_LABEL="123";
  process.env.INVESTOR_SESSION_KEY="c".repeat(64);
  process.env.INVESTOR_GRANTS="";
  holder=investorEmailDigest("owner-fixture@example.test")!;
  other=investorEmailDigest("other-fixture@example.test")!;
  await prisma.$executeRaw`INSERT INTO public.investor_overview_members(email_digest,enabled) VALUES (${holder},true),(${other},true)`;
  for(let n=0;n<2;n++){
   const c=JSON.stringify({ja:{title:"fixture "+n,summary:"test",detail:"local test"}});
   await prisma.$executeRaw`INSERT INTO investor_private.premium_item(id,price_jpy,content,published) VALUES(${ids[n]}::uuid,5500000000,${c}::jsonb,true)`;
   await prisma.$executeRaw`INSERT INTO investor_private.premium_asset(id,item_id,title,mime,body)
      VALUES(${assetids[n]}::uuid,${ids[n]}::uuid,'fixture','application/pdf',${Buffer.from("%PDF-1.4 fixture"+n)})`;
  }
 });
 afterAll(async()=>{await prisma.$disconnect();});
 it("requires the ordinary email session plus the live link and denies asset delivery even to a valid grantee",async()=>{
  const token=fresh(),owner=OVERVIEW_COOKIE+"="+issueMemberOverview(holder),otherCookie=OVERVIEW_COOKIE+"="+issueMemberOverview(other);
  const expiry=await issueLink(holder,[ids[0]],token);expect(expiry).toBeTruthy();
  expect(Math.abs(+expiry!-Date.now()-168*3600000)).toBeLessThan(10000);
  expect((await read([])).status).toBe(200);
  expect(await (await read(["open"])).text()).toContain(testBase+"/redeem");
  expect((await post(["redeem"],OVERVIEW_COOKIE+"=not-real",{proof:token})).status).toBe(404);
  for(const p of [["item",ids[0]],["asset",assetids[0]]])expect((await read(p,SESSION+"="+token)).status).toBe(404);
  expect((await post(["redeem"],otherCookie,{proof:token})).status).toBe(404);
  expect((await post(["redeem"],owner,{proof:token},"https://example.test")).status).toBe(404);
  const gate=await post(["redeem"],owner,{proof:token});expect(gate.status).toBe(303);
  expect(gate.cookies.get(SESSION)?.value).toBe(token);
  const cookie=owner+"; "+SESSION+"="+token;
  const alternate=otherCookie+"; "+SESSION+"="+token;
  const listed=await (await read([],cookie)).text();expect(listed).toContain("fixture 0");expect(listed).not.toContain("fixture 1");
  expect((await read(["item",ids[0]],cookie)).status).toBe(200);expect((await read(["item",ids[1]],cookie)).status).toBe(404);
  const file=await read(["asset",assetids[0]],cookie);expect(file.status).toBe(404);expect(file.headers.get("Cache-Control")).toContain("no-store");
  expect((await read(["asset",assetids[0]],alternate)).status).toBe(404);
  expect((await read(["asset",assetids[1]],cookie)).status).toBe(404);
  expect(await revokeLink(holder)).toBe(true);expect((await read(["asset",assetids[0]],cookie)).status).toBe(404);
  expect(await issueLink(holder,[ids[0],ids[1]],fresh())).toBeTruthy();expect((await read(["item",ids[0]],cookie)).status).toBe(404);
  const t2=fresh();expect(await issueLink(holder,[ids[0],ids[1]],t2)).toBeTruthy();
  expect((await read(["asset",assetids[1]],owner+"; "+SESSION+"="+t2)).status).toBe(404);
  await prisma.$executeRaw`UPDATE investor_private.premium_link SET expires_at=now()-interval '1 second' WHERE member_digest=${holder}`;
  expect((await read(["item",ids[0]],owner+"; "+SESSION+"="+t2)).status).toBe(404);
  expect(await issueLink(other,[ids[1]],fresh())).toBeTruthy();
  await prisma.$executeRaw`UPDATE public.investor_overview_members SET enabled=false WHERE email_digest=${holder}`;
  expect((await post(["redeem"],owner,{proof:t2})).status).toBe(404);
 });
 it("issues and displays the permitted reference band without an invented exact price",async()=>{
  const bandId="20000000-0000-4000-8000-000000000003";
  const c=JSON.stringify({ja:{title:"Band fixture",summary:"",detail:""}});
  await prisma.$executeRaw`INSERT INTO investor_private.premium_item(id,price_jpy,price_band,content,published)
    VALUES(${bandId}::uuid,NULL,'upper_two_hundred_oku',${c}::jsonb,true)`;
  const token=fresh();expect(await issueLink(other,[bandId],token)).toBeTruthy();
  const cookie=OVERVIEW_COOKIE+"="+issueMemberOverview(other)+"; "+SESSION+"="+token;
  const body=await (await read(["item",bandId],cookie)).text();
  expect(body).toContain("参考価格：200億円台後半");
  expect(body).not.toContain("250億円");
 });
 it("keeps monthly renewal scoped to the approved recipient and expires the replaced URL",async()=>{
  const previous=fresh(), renewal=fresh();
  const owner=OVERVIEW_COOKIE+"="+issueMemberOverview(other);
  expect(await issueLink(other,[ids[1]],previous,"monthly")).toBeTruthy();
  const expiry=await issueLink(other,[ids[1]],renewal,"monthly");
  expect(expiry).toBeTruthy();
  expect(Math.abs(+expiry!-Date.now()-30*24*3600000)).toBeLessThan(10000);
  expect((await read(["item",ids[1]],owner+"; "+SESSION+"="+previous)).status).toBe(404);
  expect((await read(["item",ids[1]],owner+"; "+SESSION+"="+renewal)).status).toBe(200);
  expect((await read(["item",ids[0]],owner+"; "+SESSION+"="+renewal)).status).toBe(404);
 });
 it("retires the old standalone email endpoints",async()=>{
  for(const endpoint of ["request","confirm","redeem"]){
   expect(oldPost().status).toBe(404);expect((await oldGet(req([endpoint]),ctx([endpoint]))).status).toBe(404);
  }
 });
 it("separates authorized annex history, current and reserved links, expiry and stop",async()=>{
  const email="other-fixture@example.test", visitor=OVERVIEW_COOKIE+"="+issueMemberOverview(other);
  process.env.INVESTOR_AUDIT_OWNER_EMAILS="owner-fixture@example.test,owner2@example.test,owner3@example.test";
  const curr=fresh(), next=fresh(), rotated=fresh();
  const call=(parts:string[],cookie="",form?:Record<string,string>)=>{
    const r=new NextRequest(ORIGIN+"/folia-aurea-123/annex/"+parts.join("/"),
      {method:form?"POST":"GET",headers:{Cookie:cookie,Origin:ORIGIN},body:form?new URLSearchParams(form):undefined});
    return form?annexPost(r,ctx(parts)):annexGet(r,ctx(parts));
  };
  expect(await issueCalendarLink(email,other,[ids[0]],curr,"current")).toBeTruthy();
  expect(await issueCalendarLink(email,other,[ids[1]],next,"next")).toBeTruthy();
  expect(await (await call(["redeem"],visitor,{proof:curr})).text()).toContain('type="email"');
  const signIn=(proof:string,email:string)=>memberSession(new NextRequest(ORIGIN+"/folia-aurea-123/session",
    {method:"POST",headers:{Origin:ORIGIN,Cookie:visitor},body:new URLSearchParams({intent:"members",destination:"annex",annex_invite:proof,email})}),ctx([]));
  expect((await signIn(next,email)).headers.get("set-cookie")).toBeNull();
  expect((await signIn(curr,"wrong-fixture@example.test")).headers.get("set-cookie")).toBeNull();
  expect((await signIn("",email)).headers.get("set-cookie")).toBeNull();
  const signed=await signIn(curr,email);
  expect(signed.status).toBe(303);
  expect(signed.cookies.get(SESSION)?.value).toBe(curr);
  expect((await call(["item",ids[0]],SESSION+"="+curr)).status).toBe(404);
  expect((await call(["item",ids[0]],visitor+"; "+SESSION+"="+curr)).status).toBe(200);
  expect((await call(["item",ids[1]],visitor+"; "+SESSION+"="+curr)).status).toBe(404);
  // A valid calendar grant works only in the Annex, never the legacy room.
  expect((await read(["item",ids[0]],visitor+"; "+SESSION+"="+curr)).status).toBe(404);
  const snap=await annexAdminSnapshot(annexHistoryFilter(new URLSearchParams()));
  expect(snap.history.map(x=>x.item)).toEqual([ids[0]]);
  expect(snap.links.map(x=>x.state)).toEqual(["scheduled","active"]);
  expect(JSON.stringify(snap.history)).not.toContain(email);
  expect(JSON.stringify(snap)).not.toContain(curr);
  expect(await issueCalendarLink(email,other,[ids[0]],rotated,"current")).toBeTruthy();
  expect((await call(["item",ids[0]],visitor+"; "+SESSION+"="+curr)).status).toBe(404);
  expect((await call(["item",ids[0]],visitor+"; "+SESSION+"="+rotated)).status).toBe(200);
  expect(await stopAnnexLinks(other)).toBe(true);
  expect((await call(["item",ids[0]],visitor+"; "+SESSION+"="+rotated)).status).toBe(404);
  expect((await call([],visitor)).status).toBe(200); // Ordinary member login is not stopped.
 });
 it("protects a 30億円 Annex listing and photo against non-owner grants",async()=>{
  const item="90000000-0000-4000-8000-000000000001", pic="90000000-0000-4000-8000-000000000002";
  const c=JSON.stringify({ja:{title:"Owner fixture",summary:"",detail:""}});
  await prisma.$executeRaw`INSERT INTO investor_private.premium_item(id,price_jpy,content,published,owner_only)
      VALUES(${item}::uuid,3000000000,${c}::jsonb,true,true)`;
  await prisma.$executeRaw`INSERT INTO investor_private.premium_photo_ref(id,item_id,title,storage_key)
      VALUES(${pic}::uuid,${item}::uuid,'Fixture photo','member-gallery/synthetic.webp')`;
  const secret=fresh();
  expect(await issueCalendarLink("other-fixture@example.test",other,[item],secret,"current")).toBeNull();
  expect(await issueCalendarLink("owner-fixture@example.test",holder,[item],secret,"current")).toBeTruthy();
  expect(await photoRef(secret,holder,pic)).toBe("member-gallery/synthetic.webp");
  expect(await photoRef(secret,other,pic)).toBeNull();
 });
 it("lets an Annex-only invite open just its scoped listings, without a Main registration",async()=>{
  const email="annex-only-fixture@example.test",m=investorEmailDigest(email)!, proof=fresh(), renewal=fresh();
  const post=(part:string,form:Record<string,string>)=>standalonePost(new NextRequest(ORIGIN+"/club-annex/"+part,{method:"POST",
    headers:{Origin:ORIGIN,"x-vercel-forwarded-for":"192.0.2.10"},body:new URLSearchParams(form)}),ctx([part]));
  const mainRecords=async()=>await prisma.$queryRaw<{n:number}[]>`SELECT count(*)::int AS n FROM investor_overview_members WHERE email_digest=${m}`;
  expect((await mainRecords())[0].n).toBe(0);
  expect(await issueCalendarLink(email,m,[ids[0]],proof,"current")).toBeTruthy();
  expect((await post("sign-in",{email:"wrong-fixture@example.test",proof})).cookies.get(ANNEX_COOKIE)).toBeUndefined();
  const r=await post("sign-in",{email,proof});
  expect(r.status).toBe(303);
  const cookie=ANNEX_COOKIE+"="+r.cookies.get(ANNEX_COOKIE)?.value;
  expect(r.cookies.get(OVERVIEW_COOKIE)).toBeUndefined();
  expect((await mainRecords())[0].n).toBe(0);
  const home=()=>standaloneHome(new NextRequest(ORIGIN+"/club-annex",{headers:{Cookie:cookie}}));
  const view=await (await home()).text();
  expect(view).toContain("fixture 0");expect(view).not.toContain("fixture 1");
  expect((await standaloneGet(new NextRequest(ORIGIN+"/club-annex/item/"+ids[1],{headers:{Cookie:cookie}}),ctx(["item",ids[1]]))).status).toBe(404);
  expect(await issueCalendarLink(email,m,[ids[0]],renewal,"current")).toBeTruthy();
  expect(await (await home()).text()).not.toContain("fixture 0");
  expect(await stopAnnexLinks(m)).toBe(true);
 });
 it("has no table-level read privileges for client roles",async()=>{
 const result=await prisma.$queryRaw<{n:number}[]>`SELECT count(*)::int AS n FROM pg_tables WHERE schemaname='investor_private' AND tablename LIKE 'premium_%'
 AND (NOT rowsecurity OR has_table_privilege('anon','investor_private.'||tablename,'SELECT') OR has_table_privilege('authenticated','investor_private.'||tablename,'SELECT'))`;
 expect(result[0].n).toBe(0);
 });
});