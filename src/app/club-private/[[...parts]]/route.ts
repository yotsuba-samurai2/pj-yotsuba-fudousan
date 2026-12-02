import { NextRequest, NextResponse } from "next/server";
import { ORIGIN, SESSION, DEVICE, TOKEN, UUID, language, readBody, safeMime, sameOrigin } from "@/lib/private-club/policy";
import { asset, assets, cards, endSession } from "@/lib/private-club/store";
import { denied, detail, headers, listing, login, unavailable, url } from "@/lib/private-club/view";

export const dynamic="force-dynamic";
export const runtime="nodejs";
type Context={params:Promise<{parts?:string[]}>};
const options={httpOnly:true,secure:true,sameSite:"lax" as const,path:"/"};
function hostOK(req:NextRequest){return req.nextUrl.origin===ORIGIN;}
function redirect(l:ReturnType<typeof language>){return new NextResponse(null,{status:303,headers:{...headers,Location:ORIGIN+url("",l)}});}
export async function GET(req:NextRequest,ctx:Context){
 const l=language(req.nextUrl.searchParams.get("lang"));
 if(!hostOK(req))return denied(l);
 try{
  const p=(await ctx.params).parts??[], raw=req.cookies.get(SESSION)?.value??"";
  if(!p.length){if(!TOKEN.test(raw))return login(l);
   const rows=await cards(raw,l); if(rows.length)return listing(l,rows);
   const r=login(l);r.cookies.set(SESSION,"",{...options,maxAge:0});return r;
  }
  if(!TOKEN.test(raw)||p.length!==2||!UUID.test(p[1]))return denied(l);
  if(p[0]==="item"){const [c]=await cards(raw,l,p[1]);return c?detail(l,c,await assets(raw,p[1])):denied(l);}
  if(p[0]==="asset"){
   const a=await asset(raw,p[1]);
   if(!a||!safeMime(a.mime,a.body))return denied(l);
   return new NextResponse(new Uint8Array(a.body),{headers:{...headers,"Content-Type":a.mime,
     "Content-Security-Policy":"sandbox; default-src 'none'; frame-ancestors 'none'; base-uri 'none'",
     "Content-Disposition":a.mime==="application/pdf"?'attachment; filename="document.pdf"':"inline"}});
  }
  return denied(l);
 }catch{return unavailable(l);}
}
export async function HEAD(req:NextRequest,ctx:Context){const r=await GET(req,ctx);return new NextResponse(null,{status:r.status,headers:r.headers});}
export async function POST(req:NextRequest,ctx:Context){
 const p=(await ctx.params).parts??[];
 if(!hostOK(req)||!sameOrigin(req.headers.get("origin"))||p.length!==1||p[0]!=="logout")return denied("ja");
 const f=await readBody(req);if(!f)return denied("ja");
 const l=language(f.get("lang"));
 try{
   await endSession(req.cookies.get(SESSION)?.value??"");const r=redirect(l);
   r.cookies.set(SESSION,"",{...options,maxAge:0});r.cookies.set(DEVICE,"",{...options,maxAge:0});return r;
 }catch{return unavailable(l);}
}
