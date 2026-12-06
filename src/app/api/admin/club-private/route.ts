import { NextRequest, NextResponse } from "next/server";
import { AuthError, verifyInquiryOwner } from "@/lib/api-auth";
import { investorOverviewRegistered } from "@/lib/investor-audit";
import { watchedInvites } from "@/lib/investor-invite-control";
import { investorEmailDigest } from "@/lib/investor-lounge";
import { investorMaterialsPath } from "@/lib/investor-path";
import { ORIGIN, fresh, language, normalizedEmail, readBody, sameOrigin } from "@/lib/private-club/policy";
import { ownerItems } from "@/lib/private-club/store";
import { annexAdminSnapshot, issueCalendarLink, stopAnnexLinks } from "@/lib/private-club/admin-store";
import { annexHistoryFilter, calendarWindow } from "@/lib/private-club/calendar";
import { headers } from "@/lib/private-club/view";
export const dynamic="force-dynamic";
function json(value:unknown,status=200){return NextResponse.json(value,{headers,status});}
const fail=(e:unknown)=>json({ok:false},e instanceof AuthError?e.status:503);
export async function GET(req:NextRequest){
 try{
  await verifyInquiryOwner(req);
  let filter;
  try{filter=annexHistoryFilter(req.nextUrl.searchParams);}catch{return json({ok:false},400);}
  const [items,snapshot,known]=await Promise.all([ownerItems(),annexAdminSnapshot(filter),watchedInvites()]);
  const candidates=[...new Set([...known.filter(x=>x.state==="active").map(x=>x.email),...snapshot.links.map(x=>x.email)]
   .filter((x):x is string=>!!x))];
  const now=new Date();
  const mainLink=(t:Date)=>{const path=investorMaterialsPath(undefined,t);return path?ORIGIN+path:null;};
  const currentMain=mainLink(now), nextMain=mainLink(calendarWindow(now,"next").starts);
  return json({items,...snapshot,candidates,main:{current:currentMain,next:nextMain!==currentMain?nextMain:null}});
 }catch(e){return fail(e);}
}
export async function POST(req:NextRequest){try{
 if(!sameOrigin(req.headers.get("origin")))return json({ok:false},403);
 await verifyInquiryOwner(req);
 const f=await readBody(req);if(!f)return json({ok:false},400);
 const email=normalizedEmail(f.get("email")??""), action=f.get("action");
 const m=email?investorEmailDigest(email):null;
 if(!email||!m)return json({ok:false},400);
 if(action==="revoke"){const ok=await stopAnnexLinks(m);return json({ok},ok?200:409);}
 const entry=investorMaterialsPath(), month=f.get("month");
 if(action!=="issue"||!entry||(month!=="current"&&month!=="next"))return json({ok:false},400);
 if(!await investorOverviewRegistered(email))return json({ok:false,code:"not_registered"},409);
 const proof=fresh(), dates=await issueCalendarLink(email,m,f.getAll("item"),proof,month);
 if(!dates)return json({ok:false},409);
 return json({ok:true,url:ORIGIN+"/club-annex/open?lang="+language(f.get("lang"))+"#"+proof,
   starts:dates.starts.toISOString(),expires:dates.expires.toISOString()});
}catch(e){return fail(e);}}
