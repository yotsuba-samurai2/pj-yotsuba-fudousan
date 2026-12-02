import { after, NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { FROM_EMAIL } from "@/lib/contact-mail";
import { ORIGIN, SESSION, DEVICE, TOKEN, UUID, fresh, language, normalizedEmail, readBody, safeMime, sameOrigin } from "@/lib/private-club/policy";
import { asset, assets, cards, endSession, makeChallenge, redeem } from "@/lib/private-club/store";
import { confirmation, denied, detail, headers, listing, login, page, t, unavailable, url } from "@/lib/private-club/view";

export const dynamic="force-dynamic";
export const runtime="nodejs";
type Context={params:Promise<{parts?:string[]}>};
const options={httpOnly:true,secure:true,sameSite:"lax" as const,path:"/"};
const subjects={ja:"四葉倶楽部：ログインのご確認",en:"Yotsuba Club: confirm your sign-in",zh:"四叶俱乐部：确认登录","zh-tw":"四葉俱樂部：確認登入"};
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
  if(p.length===1&&p[0]==="confirm")return confirmation(l); // Never consume a GET, preview, or crawler request.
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
 if(!hostOK(req)||!sameOrigin(req.headers.get("origin"))||p.length!==1)return denied("ja");
 const f=await readBody(req);if(!f)return denied("ja");
 const l=language(f.get("lang"));const v=t(l);
 try{
  if(p[0]==="request"){
   const email=normalizedEmail(f.get("email")??"");
   const secret=fresh(),device=fresh();
   const r=page(l,`<p role="status">${v.sent}</p><a href="${url("",l)}">${v.again}</a>`,202);
   r.cookies.set(DEVICE,device,{...options,maxAge:600});
   // Do the same immediate work and emit the same response for all addresses.
   // Production routing provides x-vercel-forwarded-for; untrusted X-Forwarded-For is never used.
   const ip=(req.headers.get("x-vercel-forwarded-for")??"unknown").split(",")[0].trim().slice(0,64);
   if(email)after(async()=>{
    try{
     if(!process.env.RESEND_API_KEY||!await makeChallenge(email,ip,secret,device))return;
     const link=ORIGIN+url("confirm",l)+"#"+secret;
     const res=await new Resend(process.env.RESEND_API_KEY).emails.send({
       from:`四葉倶楽部 <${FROM_EMAIL}>`,to:email,subject:subjects[l],text:v.hint+"\n\n"+link+"\n\n10 min."});
     if(res.error)console.error("private_club_mail_unavailable");
    }catch{console.error("private_club_signin_unavailable");}
   });
   return r;
  }
  if(p[0]==="redeem"){
   const session=fresh();if(!await redeem(f.get("proof")??"",req.cookies.get(DEVICE)?.value??"",session))return denied(l);
   const r=redirect(l);r.cookies.set(SESSION,session,{...options,maxAge:4*3600});
   r.cookies.set(DEVICE,"",{...options,maxAge:0});return r;
  }
  if(p[0]==="logout"){
   await endSession(req.cookies.get(SESSION)?.value??"");const r=redirect(l);
   r.cookies.set(SESSION,"",{...options,maxAge:0});r.cookies.set(DEVICE,"",{...options,maxAge:0});return r;
  }
  return denied(l);
 }catch{return unavailable(l);}
}
