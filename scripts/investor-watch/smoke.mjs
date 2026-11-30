/* Run only from a fresh worktree with local npm deps and PostgreSQL binaries.
 * Real account cookies, browser profiles, external sites and existing databases
 * are never used. All URLs are fresh loopback listeners; requests never redirect. */
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { createHash, createHmac, randomBytes } from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"../..");
process.chdir(root);
for (const f of [".env",".env.local",".env.development",".env.development.local"]) if (fs.existsSync(f)) throw Error("Use a clean, credential-free worktree.");
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),"club-watch-fixture-"));
const baseEnv={PATH:process.env.PATH,HOME:tmp,TMPDIR:tmp,LC_ALL:"C",LANG:"C",NEXT_TELEMETRY_DISABLED:"1"};
let pgUp=false, app, mock;
function run(bin,args,extra={}) {
  const r=spawnSync(bin,args,{encoding:"utf8",env:{...baseEnv,...extra},timeout:60_000});
  if (r.status!==0) throw Error(bin+" failed: "+(r.stderr||r.stdout||r.error?.message));
  return r.stdout.trim();
}
async function port() {
  const s=net.createServer();await new Promise((r,j)=>{s.on("error",j);s.listen(0,"127.0.0.1",r);});
  const n=s.address().port;await new Promise(r=>s.close(r));return n;
}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const pgPort=await port(), nextPort=await port();
const origin="http://127.0.0.1:"+nextPort, lounge="/folia-aurea-7770001";
const pgUser="watch_fixture", pword=randomBytes(20).toString("hex"), key="4".repeat(64);
const dbURL="postgresql://"+pgUser+":"+pword+"@127.0.0.1:"+pgPort+"/postgres";
const db=(q)=>run("psql",["-X","-At","-v","ON_ERROR_STOP=1","-h","127.0.0.1","-p",String(pgPort),"-U",pgUser,"-d","postgres","-c",q],{PGPASSWORD:pword});
const migrate=f=>run("psql",["-X","-v","ON_ERROR_STOP=1","-h","127.0.0.1","-p",String(pgPort),"-U",pgUser,"-d","postgres","-f",f],{PGPASSWORD:pword});
const label=v=>({ja:v,en:v,zh:v,"zh-tw":v});
const digest=v=>createHash("sha256").update(v).digest("hex");
const issued=(id,mark,email,expiresAt=new Date(Date.now()+86_400_000).toISOString())=>({id,name:"Fixture display name",email,expiresAt,inviteHash:digest(mark.repeat(43)),documents:[{
  id:"file-0001",folder:{id:"folder-001",title:label("SYNTHETIC_FOLDER")},title:label("SYNTHETIC_PRIVATE_PDF"),storageKey:"fixture/brochure.pdf",
  priceYen:12345,disclosureApproved:true,release:{nameUp:"done",agreement:"done"},
}]});
const roster=[issued("guest-0001","a","a@example.invalid"),issued("guest-0002","b","b@example.invalid"),
  issued("owner-0001","c","owner1@example.invalid"),issued("owner-0002","d","owner2@example.invalid"),
  issued("owner-0003","g","owner3@example.invalid"),issued("guest-ui01","f","ui-fixture@example.invalid"),issued("guest-expired","e","e@example.invalid","2001-01-01T00:00:00Z")];
const items=Array.from({length:5},(_,i)=>({id:"item-000"+i,title:label("SYNTHETIC_ITEM_"+i),summary:label("FIXTURE_SUMMARY"),
  audience:["guest-0001","owner-0001","owner-0002","owner-0003"],kind:"building",priceYen:12345,approvedForQr:true,
  requiresNameUp:i===0,requiresNda:i===0,...(i===0?{grossYield:{percent:5.79,basis:"projected"}}:{}),
  thumbnail:{kind:"photo",storageKey:"member-thumbnails/test.png",approved:true,redactionChecked:true},
  photos:[
    {id:"photo-0001",kind:"photo",storageKey:"member-gallery/test.png",approved:true,redactionChecked:true},
    {id:"map-0001",kind:"map",storageKey:"member-gallery/map.png",approved:true,redactionChecked:true},
    {id:"site-0001",kind:"siteplan",storageKey:"member-gallery/site.png",approved:true,redactionChecked:true},
    {id:"rent-0001",kind:"rentRoll",storageKey:"member-gallery/rent.png",approved:true,redactionChecked:false},
  ]}));
const envOnly = {...items[0],id:"legacy-fixture",title:label("LEGACY_ENV_ONLY"),audience:undefined};
const verifiedOwner=/export const INQUIRY_OWNER_EMAIL\s*=\s*"([^"]+)"/.exec(fs.readFileSync("src/lib/api-auth.ts","utf8"))?.[1];
assert.ok(verifiedOwner); // Existing guard constant, not a real login or provider request.
const ownerToken="authorized-local-fixture", otherToken="other-local-fixture", memberOnlyToken="member-only-local-fixture";
let fileCalls=0;
function mockAuth(req,res) {
  // No hosted origins or real Supabase accounts are accepted by this fixture.
  if (req.headers.origin===origin) {
    res.setHeader("Access-Control-Allow-Origin",origin);res.setHeader("Access-Control-Allow-Headers","authorization,apikey,content-type,x-client-info,x-supabase-api-version");
    res.setHeader("Access-Control-Allow-Methods","GET,POST,OPTIONS");
  }
  if(req.method==="OPTIONS"){res.writeHead(204);res.end();return;}
  if (req.url==="/auth/v1/user") {
    const bearer=req.headers.authorization?.replace("Bearer ","");
    if (![ownerToken,otherToken,memberOnlyToken].includes(bearer)) {res.writeHead(401);res.end("{}");return;}
    res.writeHead(200,{"Content-Type":"application/json"});
    res.end(JSON.stringify({id:"11111111-1111-4111-8111-111111111111",email:bearer===ownerToken?verifiedOwner:bearer===memberOnlyToken?"owner3@example.invalid":"guest-admin@example.invalid",email_confirmed_at:"2020-01-01T00:00:00Z"}));return;
  }
  if (req.url?.startsWith("/storage/v1/object/authenticated/investor-private-pdfs/") && req.headers.authorization==="Bearer fake-storage-service") {
    fileCalls++;
    const pdf=req.url.endsWith(".pdf"),data=pdf?Buffer.from("%PDF-1.4\nSYNTHETIC ONLY\n%%EOF"):
      Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jF4cAAAAASUVORK5CYII=","base64");
    res.writeHead(200,{"Content-Type":pdf?"application/pdf":"image/png","Content-Length":data.length});res.end(data);return;
  }
  res.writeHead(404);res.end();
}
const req=(where,opts={})=>{const u=new URL(where,origin);assert.equal(u.origin,origin);return fetch(u,{...opts,redirect:"manual",signal:AbortSignal.timeout(65_000)});};
const admin=(path,options={})=>req("/api/admin/"+path,{...options,headers:{Authorization:"Bearer "+ownerToken,...options.headers}});
const snapshot=async(q="")=>{const r=await admin("investor-access"+q);assert.equal(r.status,200);assert.match(r.headers.get("cache-control"),/no-store/);return r.json();};
const change=async(id,action)=>{const i=(await snapshot()).invites.find(i=>i.id===id);assert.ok(i?.actionTag);const r=await admin("investor-invites",{
  method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,action,actionTag:i.actionTag})});assert.equal(r.status,200);};
async function login(mark,mail,overview=false) {
  const r=await req(lounge+"/session",{method:"POST",headers:{Origin:origin},body:new URLSearchParams(overview?{intent:"members",email:mail}:{invite:mark.repeat(43),email:mail})});
  assert.equal(r.status,303);return {location:r.headers.get("location"),cookie:(r.headers.get("set-cookie")||"").split(";")[0]};
}
const page=async(cookie,query)=>{const r=await req(lounge+query,{headers:{Cookie:cookie}});assert.equal(r.status,200);return r.text();};
const file=(cookie,suffix)=>req(lounge+suffix,{headers:{Cookie:cookie}});
async function stopApp() {
  if (!app) return;
  const child=app;app=undefined;
  try {process.kill(-child.pid,"SIGTERM");} catch {}
  for (let i=0;i<40 && child.exitCode===null && child.signalCode===null;i++) await wait(100);
}
async function startApp(mode) {
  await stopApp();
  const logs=fs.openSync(path.join(tmp,"next.log"),"a");
  app=spawn(process.execPath,["node_modules/next/dist/bin/next","dev","--webpack","-p",String(nextPort),"-H","127.0.0.1"],{
    detached:true,stdio:["ignore",logs,logs],env:{...baseEnv,NODE_ENV:"development",DATABASE_URL:dbURL,DIRECT_URL:dbURL,
      INVESTOR_SESSION_KEY:key,INVESTOR_PATH_LABEL:"7770001",INVESTOR_ORIGIN:origin,INVESTOR_GRANTS:JSON.stringify(roster),
      INVESTOR_QR_ITEMS:JSON.stringify([envOnly]),INVESTOR_CATALOG_SOURCE:"database",INVESTOR_INVITE_CONTROL_MODE:mode,
      ADMIN_OPERATOR_EMAILS:verifiedOwner,INVESTOR_AUDIT_OWNER_EMAILS:"owner1@example.invalid,owner2@example.invalid,owner3@example.invalid",INVESTOR_AUDIT_OWNER_PAST_IDS:"past-owner",
      NEXT_PUBLIC_SUPABASE_URL:"http://127.0.0.1:"+mock.address().port,NEXT_PUBLIC_SUPABASE_ANON_KEY:"fake-anon",
      SUPABASE_SERVICE_ROLE_KEY:"fake-storage-service"}});
  fs.closeSync(logs);
  for (let i=0;i<50;i++) {
    try {const r=await req(lounge);if(r.ok){await r.text();return;}}catch {}
    if (app.exitCode!==null) break;await wait(300);
  }
  throw Error("Local Next did not start: "+fs.readFileSync(path.join(tmp,"next.log"),"utf8").slice(-1800));
}
try {
  const pgDir=path.join(tmp,"pg"); fs.writeFileSync(path.join(tmp,"pw"),pword+"\n",{mode:0o600});
  run("initdb",["-D",pgDir,"-U",pgUser,"-A","scram-sha-256","--pwfile="+path.join(tmp,"pw"),"--no-locale","--encoding=UTF8"]);
  run("pg_ctl",["-D",pgDir,"-l",path.join(tmp,"pg.log"),"-o","-h 127.0.0.1 -p "+pgPort+" -k "+tmp,"start"]);pgUp=true;
  db("CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role BYPASSRLS; ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role");
  migrate("prisma/migrations/20261129120000_investor_access_log/migration.sql");
  migrate("prisma/migrations/20261129130000_investor_catalog_snapshot/migration.sql");
  migrate("prisma/migrations/20261129210000_investor_access_watch/migration.sql");
  const fixtureHex=Buffer.from(JSON.stringify(items)).toString("hex");
  db(`UPDATE investor_private.catalog_snapshot SET payload=convert_from(decode('${fixtureHex}','hex'),'UTF8')::jsonb,revision=1 WHERE singleton;`);
  assert.equal(db("SELECT has_table_privilege('anon','investor_access_log','SELECT') OR has_table_privilege('authenticated','investor_invite_controls','UPDATE') OR has_table_privilege('anon','investor_access_log','TRUNCATE') OR has_table_privilege('service_role','investor_access_log','SELECT') OR has_table_privilege('service_role','investor_invite_controls','UPDATE')"),"f");
  const demoOwner="overview-"+createHmac("sha256",key).update("overview-directory:owner1@example.invalid").digest("hex");
  db(`INSERT INTO investor_access_log(member_id,event) VALUES ('owner-0001','sign_in'),('owner-0002','sign_in'),('past-owner','sign_in'),('${demoOwner}','sign_in');`);
  db("INSERT INTO investor_access_log(member_id,event,occurred_at) SELECT 'archive-fixture','page_view', NOW()-INTERVAL '20 days' FROM generate_series(1,512); INSERT INTO investor_access_log(member_id,event,occurred_at) VALUES ('archive-fixture','page_view', NOW()-INTERVAL '95 days')");
  mock=http.createServer(mockAuth);await new Promise(r=>mock.listen(0,"127.0.0.1",r));
  await startApp("prepare");
  const entrance=await page("","");
  const order=["私たちのモットーは利他です。","会員ログイン","不正利用防止のため","property-search-title","folia-discretion"].map(v=>entrance.indexOf(v));
  assert.ok(order.every((idx,i)=>idx>=0 && (!i || idx>order[i-1])));
  assert.doesNotMatch(entrance,/SYNTHETIC_ITEM_0|\/thumb\/item-0000/);
  let r=await req("/admin/investor-access");assert.match(r.headers.get("x-robots-tag"),/noindex/);assert.ok(!(await r.text()).includes("archive-fixture"));
  assert.equal((await req("/api/admin/investor-access")).status,401);
  assert.equal((await req("/api/admin/investor-access",{headers:{Authorization:"Bearer "+otherToken}})).status,403);
  assert.equal((await req("/api/admin/investor-invites",{method:"POST"})).status,401);
  assert.equal((await req("/api/admin/investor-invites",{method:"POST",headers:{Authorization:"Bearer "+otherToken}})).status,403);
  assert.equal((await admin("investor-access?event=invalid")).status,400);
  assert.equal((await admin("investor-invites",{method:"POST",headers:{"Content-Type":"application/json"},body:" ".repeat(520)})).status,413);
  let s=await snapshot();assert.equal(s.mode,"prepare");assert.equal(s.activeCount,0);assert.equal(s.ownerAliases,3);assert.equal(s.matchedAliases,3);
  assert.equal(s.invites.find(i=>i.id==="guest-expired").state,"expired");
  assert.ok(s.invites.find(i=>i.id==="owner-0001").omitted);
  assert.ok(!JSON.stringify(s).includes("Fixture display name"));
  assert.equal(s.invites.find(i=>i.id==="owner-0001").email,"owner1@example.invalid");
  assert.ok(!JSON.stringify(s.rows).includes("@example.invalid"));
  const b=await login("b","b@example.invalid");assert.match(b.location,/view=private/); // existing pending allowed in prepare
  for (const id of ["guest-0001","owner-0001","owner-0002","owner-0003"]) await change(id,"confirm");
  await startApp("required");
  assert.ok(!(await page(b.cookie,"?view=private")).includes("SYNTHETIC_FOLDER")); // formerly valid cookie, missing authorisation
  assert.match((await login("b","b@example.invalid")).location,/status=retry/);
  await change("guest-0002","confirm");assert.ok((await page(b.cookie,"?view=private")).includes("SYNTHETIC_FOLDER"));
  const a=await login("a","a@example.invalid");assert.match(a.location,/view=private/);
  const cards=await page(a.cookie,"?view=private");
  assert.match(cards,/SYNTHETIC_ITEM_0/);assert.doesNotMatch(cards,/LEGACY_ENV_ONLY/);
  assert.match(cards,/id="property-search-title"/);assert.match(cards,/YOTSUBA-REQUEST/);
  assert.match(cards,/表面利回り（満室想定）/);assert.match(cards,/5\.79(?:<!-- -->)?%/);
  assert.match(cards,/ネームアップ必須/);
  const material=await page(a.cookie,"?view=private&item=item-0000");
  assert.match(material,/表面利回り（満室想定）/);assert.match(material,/5\.79(?:<!-- -->)?%/);
  assert.match(material,/区画図・測量図/);assert.match(material,/material-map/);assert.match(material,/photo=map-0001/);
  assert.match(material,/ネームアップと秘密保持契約の締結後/);assert.doesNotMatch(material,/photo=rent-0001/);
  for (let i=0;i<5;i++) {const html=await page(a.cookie,"?view=private&item=item-000"+i);assert.ok(html.includes("SYNTHETIC_ITEM_"+i));assert.ok(!html.includes("/admin/investor-access"));}
  assert.ok(!(await page(b.cookie,"?view=private&item=item-0000")).includes("SYNTHETIC_ITEM_0"));
  assert.ok((await page(a.cookie,"?view=private&folder=folder-001")).includes("SYNTHETIC_PRIVATE_PDF"));
  assert.equal((await file(a.cookie,"/doc/file-0001")).status,200);
  assert.equal((await file(a.cookie,"/thumb/item-0000")).status,200);
  for(const asset of ["photo-0001","map-0001","site-0001"]) assert.equal((await file(a.cookie,"/thumb/item-0000?photo="+asset)).status,200);
  for(const [cookie,asset] of [[a.cookie,"rent-0001"],[b.cookie,"map-0001"],["","site-0001"]]) {
    assert.equal((await file(cookie,"/thumb/item-0000?photo="+asset)).status,404);
  }
  assert.equal((await file(b.cookie,"/thumb/item-0000")).status,404);
  const ownerCookies=[];
  const comboHtml=await page(a.cookie,"?view=private&folder=folder-001&item=item-0000");
  assert.ok(!comboHtml.includes("SYNTHETIC_FOLDER") && comboHtml.includes("SYNTHETIC_ITEM_0")); // main detail hides the folder
  for (const [m,e] of [["c","owner1@example.invalid"],["d","owner2@example.invalid"],["g","owner3@example.invalid"]]) {
    const o=await login(m,e);assert.match(o.location,/view=private/);ownerCookies.push(o.cookie);
    assert.ok((await page(o.cookie,"?view=private&item=item-0001")).includes("SYNTHETIC_ITEM_1"));
    assert.ok((await page(o.cookie,"?view=private&folder=folder-001")).includes("SYNTHETIC_PRIVATE_PDF"));
    assert.equal((await file(o.cookie,"/doc/file-0001")).status,200);
    const ov=await login(m,e,true);assert.match(ov.location,/view=members/);
    await page(ov.cookie,"?view=members");
  }
  assert.equal(db("SELECT count(*) FROM investor_access_log WHERE member_id IN ('owner-0001','owner-0002','owner-0003','past-owner') OR member_id LIKE 'overview-%'"),"4"); // originals only, still present
  assert.equal(db("SELECT count(*) FROM investor_access_log WHERE member_id='owner-0003'"),"0");
  assert.equal((await req("/api/admin/investor-access",{headers:{Cookie:ownerCookies[2]}})).status,401);
  for (const route of ["/api/admin/investor-access","/api/admin/columns"]) assert.equal((await req(route,{headers:{Authorization:"Bearer "+memberOnlyToken}})).status,403);
  assert.equal((await req("/api/admin/investor-invites",{method:"POST",headers:{Authorization:"Bearer "+memberOnlyToken}})).status,403);
  s=await snapshot(); assert.deepEqual(s.alerts,[{member:"guest-0001",properties:5,documents:1}]);assert.equal(s.activeCount,2);
  for (const id of ["owner-0001","owner-0002","owner-0003","past-owner",demoOwner]) assert.equal((await snapshot("?member="+id)).rows.length,0);
  const summary=(await snapshot("?member=guest-0001")).rows;
  for(const e of ["sign_in","item_view","folder_open","document_open"]) assert.ok(summary.some(r=>r.event===e));
  assert.deepEqual((await snapshot("?event=item_view&property=item-0002&member=guest-0001")).rows.map(r=>r.property),["item-0002"]);
  assert.equal((await snapshot("?event=folder_open&member=guest-0001")).rows.length,1); // combined item/folder query displayed only the item
  assert.equal((await snapshot("?event=item_view&property=item-0002&member=guest-0002")).rows.length,0);
  const ids=new Set();let before=null;do{
    const batch=await snapshot("?member=archive-fixture"+(before?"&before="+before:""));
    for (const entry of batch.rows) {assert.ok(!ids.has(entry.id));ids.add(entry.id);}
    before=batch.next;
  } while(before);assert.equal(ids.size,512); // older than 500 and 95d-old excluded, even when all 512 timestamps match
  const today=new Date(Date.now()+9*3_600_000).toISOString().slice(0,10);
  assert.equal((await snapshot("?from="+today+"&to="+today+"&member=archive-fixture")).rows.length,0);
  if(process.env.CLUB_WATCH_PLAYWRIGHT && process.env.CLUB_WATCH_TEST_SHELL) {
    await (await import("./ui.mjs")).checkWatchUi({origin,authOrigin:"http://127.0.0.1:"+mock.address().port,token:ownerToken,memberCookie:ownerCookies[2],lounge,
      id:"11111111-1111-4111-8111-111111111111",expiresAt:Math.floor(Date.now()/1000)+3600});
  }
  assert.equal((await admin("investor-invites",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:"guest-0001",action:"revoke",actionTag:"a".repeat(64)})})).status,400);
  assert.equal((await snapshot()).invites.find(i=>i.id==="guest-0001").state,"active");
  db("UPDATE investor_invite_controls SET revoked_at = CURRENT_TIMESTAMP WHERE member_id = 'guest-0001'");
  assert.equal((await snapshot()).invites.find(i=>i.id==="guest-0001").state,"revoked");
  assert.match((await login("a","a@example.invalid")).location,/status=retry/);
  const after=fileCalls;
  for(const q of ["?view=private","?view=private&item=item-0000","?view=private&folder=folder-001"]) assert.ok(!(await page(a.cookie,q)).includes("SYNTHETIC_FOLDER"));
  for(const f of ["/doc/file-0001","/thumb/item-0000","/thumb/item-0000?photo=photo-0001","/thumb/item-0000?photo=map-0001","/thumb/item-0000?photo=site-0001"]) assert.equal((await file(a.cookie,f)).status,404);
  assert.equal(fileCalls,after);assert.equal((await file(b.cookie,"/doc/file-0001")).status,200);
  for (let i=0;i<4;i++) assert.match((await login("c","owner1@example.invalid")).location,/view=private/);
  assert.match((await login("c","owner1@example.invalid")).location,/status=retry/); // owner still rate limited
  db("UPDATE investor_invite_controls SET revoked_at = CURRENT_TIMESTAMP WHERE member_id = 'owner-0002'");assert.equal((await file(ownerCookies[1],"/doc/file-0001")).status,404);
  db("ALTER TABLE investor_private.catalog_snapshot RENAME TO synthetic_catalog_offline");
  assert.doesNotMatch(await page(b.cookie,"?view=private"),/LEGACY_ENV_ONLY|SYNTHETIC_ITEM_0/);
  assert.equal((await file(ownerCookies[2],"/thumb/item-0000")).status,404);
  assert.equal((await file(b.cookie,"/doc/file-0001")).status,200); // DB catalog outage must not erase existing authorized assigned PDFs
  db("ALTER TABLE investor_invite_controls RENAME TO synthetic_controls_offline");
  assert.equal((await file(b.cookie,"/doc/file-0001")).status,404);assert.equal((await admin("investor-access")).status,503);
  console.log("PASS: owner-only HTTP/noindex, DB catalog/motto/CTA/materials/current yield behavior retained, staged authorisation, 3 owner omissions/legacy privacy + third member-only admin denial, 5 event types, burst review, 512-row keyed history, filters, stop on existing sessions/media/doc, rate limit, fail-closed database outage.");
} catch (error) {
  console.error("Synthetic run failed before cleanup:", error?.message ?? String(error));
  if (fs.existsSync(path.join(tmp,"next.log"))) console.error(fs.readFileSync(path.join(tmp,"next.log"),"utf8").split("\n").slice(-10).join("\n"));
  throw error;
} finally {
  await stopApp();if(mock)await new Promise(r=>mock.close(r));
  if(pgUp)run("pg_ctl",["-D",path.join(tmp,"pg"),"stop","-m","fast"]);
  try { fs.rmSync(tmp,{recursive:true,force:true,maxRetries:5,retryDelay:200}); } catch { console.warn("Could not remove part of the disposable fixture directory."); }
}
