import { NextRequest, NextResponse } from "next/server";
import { AuthError, verifyInquiryOwner } from "@/lib/api-auth";
import { investorOverviewRegistered } from "@/lib/investor-audit";
import { investorEmailDigest } from "@/lib/investor-lounge";
import { investorMaterialsPath } from "@/lib/investor-path";
import { ORIGIN, fresh, language, normalizedEmail, readBody, sameOrigin } from "@/lib/private-club/policy";
import { ownerItems, issueLink, revokeLink } from "@/lib/private-club/store";
import { headers } from "@/lib/private-club/view";
export const dynamic="force-dynamic";
function json(value:unknown,status=200){return NextResponse.json(value,{headers,status});}
const fail=(e:unknown)=>json({ok:false},e instanceof AuthError?e.status:503);
export async function GET(req:NextRequest){try{await verifyInquiryOwner(req);return json({items:await ownerItems()});}catch(e){return fail(e);}}
export async function POST(req:NextRequest){try{
 if(!sameOrigin(req.headers.get("origin")))return json({ok:false},403);
 await verifyInquiryOwner(req);
 const f=await readBody(req);if(!f)return json({ok:false},400);
 const email=normalizedEmail(f.get("email")??""), action=f.get("action");
 const m=email?investorEmailDigest(email):null;
 if(!email||!m)return json({ok:false},400);
 if(action==="revoke"){const ok=await revokeLink(m);return json({ok},ok?200:409);}
 const entry=investorMaterialsPath();
 if(action!=="issue"||!entry)return json({ok:false},400);
 if(!await investorOverviewRegistered(email))return json({ok:false,code:"not_registered"},409);
 const validity=f.get("validity")??"weekly";
 if(validity!=="weekly"&&validity!=="monthly")return json({ok:false},400);
 const proof=fresh(),expires=await issueLink(m,f.getAll("item"),proof,validity);
 if(!expires)return json({ok:false},409);
 return json({ok:true,url:ORIGIN+entry+"/annex/open?lang="+language(f.get("lang"))+"#"+proof,expires:expires.toISOString()});
}catch(e){return fail(e);}}
