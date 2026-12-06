import { NextRequest, NextResponse } from "next/server";
import { authorizeInvestorOverviewActor, reserveInvestorAttempt } from "@/lib/investor-audit";
import { OVERVIEW_COOKIE, commonAttemptScope, investorEmailDigest } from "@/lib/investor-lounge";
import { ANNEX_COOKIE, issueAnnexCookie, readAnnexCookie, ANNEX_COOKIE_SECONDS } from "./annex-cookie";
import { fetchInvestorFile } from "@/lib/investor-pdf";
import { investorMaterialsPath } from "@/lib/investor-path";
import { ORIGIN, SESSION, TOKEN, UUID, language, privateCookie, privateSessionSeconds, normalizedEmail, readBody, safeMime, sameOrigin } from "@/lib/private-club/policy";
import { recordAnnexView } from "@/lib/private-club/admin-store";
import { asset, assets, cards, photoRef } from "@/lib/private-club/store";
import { annexLogin, denied, detail, headers, listing, login, opening, standaloneAnnex, unavailable, url } from "@/lib/private-club/view";


type Context={params:Promise<{portal?:string;parts?:string[]}>};
export function createPrivateRoomHandlers(segment:"private-room"|"annex", standalone=false){
 const newBase="/club-annex";
 const sessionCookie=standalone?ANNEX_COOKIE:SESSION;
async function resolve(req:NextRequest,ctx:Context){
 const {portal,parts=[]}=await ctx.params;
 if(standalone){
  if(req.nextUrl.origin!==ORIGIN)return null;
  const auth=readAnnexCookie(req.cookies.get(ANNEX_COOKIE)?.value);
  return {entry:newBase,base:newBase,parts,member:auth?.member??null,proof:auth?.proof??""};
 }
 const entry=investorMaterialsPath();
 if(req.nextUrl.origin!==ORIGIN||!entry||entry!=="/"+portal)return null;
 const base=entry+"/"+segment;
 const actor=await authorizeInvestorOverviewActor(req.cookies.get(OVERVIEW_COOKIE)?.value);
 return {entry,base,parts,member:/^overview-[a-f0-9]{64}$/.test(actor??"")?actor!.slice(9):null,proof:req.cookies.get(SESSION)?.value??""};
}
async function GET(req:NextRequest,ctx:Context){
 const l=language(req.nextUrl.searchParams.get("lang"));
 try{
  const state=await resolve(req,ctx); if(!state)return denied(l);
  const {entry,base,parts,member,proof:raw}=state;
  if(parts[0]==="open"&&parts.length===1)return opening(l,base); // Cross-site clicks initially omit Strict cookies; redemption is same-origin.
  if(!parts.length){
   const front=()=>standalone?standaloneAnnex(l,base):segment==="annex"
    ?annexLogin(l,entry,base,Boolean(member),req.nextUrl.searchParams.get("status")):login(l,entry);
   if(req.nextUrl.searchParams.get("entry")==="1"||!member||!TOKEN.test(raw))return front();
   const rows=await cards(raw,member,l,undefined,segment==="annex");
   if(!rows.length)return front();
   if(segment==="annex"&&req.method==="GET")await recordAnnexView(member,raw);
   return listing(l,base,rows);
  }
  if(!member||!TOKEN.test(raw)||parts.length!==2||!UUID.test(parts[1]))return denied(l);
  if(parts[0]==="item"){
   const annex=segment==="annex", [c]=await cards(raw,member,l,parts[1],annex);
   if(!c)return denied(l);
   if(annex&&req.method==="GET")await recordAnnexView(member,raw,parts[1]);
   return detail(l,base,c,await assets(raw,member,parts[1],annex));
  }
  if(parts[0]==="asset"){
   let photo=await asset(raw,member,parts[1],segment==="annex");
   if(!photo&&segment==="annex"){
     const key=await photoRef(raw,member,parts[1]);
     if(!key||!/^member-gallery\/[A-Za-z0-9_-]{1,100}[.](jpg|jpeg|png|webp)$/.test(key))return denied(l);
     const file=await fetchInvestorFile(key);
     if(!file)return denied(l);
     const size=Number(file.response.headers.get("content-length"));
     if(!["image/jpeg","image/png","image/webp"].includes(file.type)||size>2_000_000){
       await file.response.body?.cancel(); return denied(l);
     }
     const body=await file.response.arrayBuffer();
     if(body.byteLength!==size)return denied(l);
     photo={mime:file.type,body:new Uint8Array(body)};
   }
   if(!photo||!["image/jpeg","image/png","image/webp"].includes(photo.mime)||!safeMime(photo.mime,photo.body))return denied(l);
   return new NextResponse(new Uint8Array(photo.body),{headers:{...headers,"Content-Type":photo.mime,
    "Content-Security-Policy":"sandbox; default-src 'none'; frame-ancestors 'none'; base-uri 'none'",
    "Content-Disposition":"inline"}});
  }
  return denied(l);
 }catch{return unavailable(l);}
}
async function HEAD(req:NextRequest,ctx:Context){const r=await GET(req,ctx);return new NextResponse(null,{status:r.status,headers:r.headers});}
async function POST(req:NextRequest,ctx:Context){
 if(!sameOrigin(req.headers.get("origin")))return denied("ja");
 const f=await readBody(req);if(!f)return denied("ja");
 const l=language(f.get("lang"));
 try{
  const state=await resolve(req,ctx);if(!state||state.parts.length!==1)return denied(l);
  const {base,parts,member}=state;
  const r=new NextResponse(null,{status:303,headers:{...headers,Location:ORIGIN+url(base,"",l)}});
  if(parts[0]==="logout"){r.cookies.set(sessionCookie,"",{...privateCookie,maxAge:0});return r;}
  const proof=f.get("proof")??"";
  if(standalone){
    if(!TOKEN.test(proof))return standaloneAnnex(l,base,undefined,true);
    if(parts[0]==="redeem")return standaloneAnnex(l,base,proof);
    if(parts[0]!=="sign-in")return denied(l);
    const email=normalizedEmail(f.get("email")??"");
    const ip=req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim()||"unknown";
    const scope=commonAttemptScope("annex-only:"+ip);
    if(!scope||!(await reserveInvestorAttempt(scope)))return standaloneAnnex(l,base,proof,true);
    const memberId=email?investorEmailDigest(email):null;
    if(!memberId||!(await cards(proof,memberId,l,undefined,true)).length)return standaloneAnnex(l,base,proof,true);
    const cookie=issueAnnexCookie(memberId,proof);
    if(!cookie)return unavailable(l);
    r.cookies.set(ANNEX_COOKIE,cookie,{...privateCookie,maxAge:ANNEX_COOKIE_SECONDS});
    return r;
  }
  if(parts[0]!=="redeem"||!TOKEN.test(proof))return denied(l,state.entry);
  if(segment==="annex")return annexLogin(l,state.entry,base,false,null,proof);
  if(!member||!(await cards(proof,member,l)).length)return denied(l,state.entry);
  r.cookies.set(SESSION,proof,{...privateCookie,maxAge:privateSessionSeconds});return r;
 }catch{return unavailable(l);}
}

return {GET,HEAD,POST};
}
