import { NextRequest, NextResponse } from "next/server";
import { AuthError, verifyInquiryOwner } from "@/lib/api-auth";
import { UUID, normalizedEmail, readBody, sameOrigin } from "@/lib/private-club/policy";
import { ownerItems, setGrant } from "@/lib/private-club/store";
import { headers } from "@/lib/private-club/view";
export const dynamic="force-dynamic";
function json(value:unknown,status=200){return NextResponse.json(value,{headers,status});}
const fail=(e:unknown)=>json({ok:false},e instanceof AuthError?e.status:503);
export async function GET(req:NextRequest){try{await verifyInquiryOwner(req);return json({items:await ownerItems()});}catch(e){return fail(e);}}
export async function POST(req:NextRequest){try{
 if(!sameOrigin(req.headers.get("origin")))return json({ok:false},403);
 await verifyInquiryOwner(req);
 const f=await readBody(req);
 if(!f)return json({ok:false},400);
 const email=normalizedEmail(f.get("email")??""),id=f.get("item")??"",action=f.get("action");
 if(!email||!UUID.test(id)||(action!=="grant"&&action!=="revoke"))return json({ok:false},400);
 const date=f.get("expires")??"";
 if(action==="grant"&&!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(date))return json({ok:false},400);
 const ok=await setGrant(email,id,action,action==="grant"?new Date(date):null);
 return json({ok},ok?200:409);
}catch(e){return fail(e);}}
