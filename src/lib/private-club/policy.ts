import { createHash, randomBytes } from "node:crypto";
export const BASE = "/club-private";
export const ORIGIN = "https://luck428.com";
export const SESSION = "__Host-yotsuba-private-invitation";
export const privateCookie = {httpOnly:true,secure:true,sameSite:"strict" as const,path:"/"};
export const privateSessionSeconds = 168 * 3600;
export const MIN_PRICE = BigInt(3_000_000_000);
export const annexSessionSeconds = 31*24*3600;
export const TOKEN = /^[A-Za-z0-9_-]{43}$/, UUID = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
export const languages = ["ja","en","zh","zh-tw"] as const;
export type Lang = typeof languages[number];
export function language(value: string|null):Lang {return languages.find(x=>x===value) ?? "ja";}
export const fresh = () => randomBytes(32).toString("base64url");
export const digest = (purpose:string,value:string) => createHash("sha256").update("premium-"+purpose+":v1:"+value).digest("hex");
export function normalizedEmail(value:string) {
  const email=value.trim().toLowerCase();
  return email.length<=254 && /^[^\s@<>()",;:]+@[a-z0-9.-]+\.[a-z]{2,63}$/i.test(email) ? email : null;
}
export type Copy = {title:string; summary:string; detail:string; priceLabel?:string};
export function content(raw:unknown,lang:Lang): Copy | null {
  if(!raw || typeof raw!=="object" || Array.isArray(raw)) return null;
  const record=raw as Record<string,unknown>;
  const c=record[lang] ?? record.ja;
  if(!c || typeof c!=="object" || Array.isArray(c))return null;
  const v=c as Record<string,unknown>;
  if(typeof v.title!=="string" || !v.title.trim() || v.title.length>200 ||
     typeof v.summary!=="string" || v.summary.length>1400 || typeof v.detail!=="string" || v.detail.length>10000)return null;
  const priceLabel = typeof v.priceLabel === "string" && v.priceLabel.trim() && v.priceLabel.length <= 120 ? v.priceLabel : undefined;
  return {title:v.title,summary:v.summary,detail:v.detail,...(priceLabel?{priceLabel}:{})};
}
export function sameOrigin(origin:string|null) {return origin===ORIGIN;}
export async function readBody(req:Request,max=1500) {
  if(!req.headers.get("content-type")?.toLowerCase().startsWith("application/x-www-form-urlencoded"))return null;
  const stream=req.body?.getReader(); if(!stream)return null;
  const decoder=new TextDecoder(); let size=0,data="";
  while(true){const {value,done}=await stream.read();if(done)break;
    size+=value.byteLength; if(size>max){await stream.cancel();return null;}data+=decoder.decode(value,{stream:true});}
  return new URLSearchParams(data+decoder.decode());
}
export const escape=(s:string)=>s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
export function safeMime(mime:string,buf:Uint8Array){
 const b=Buffer.from(buf);
 if(mime==="application/pdf")return b.subarray(0,5).toString("ascii")==="%PDF-";
 if(mime==="image/png")return b.subarray(0,8).toString("hex")==="89504e470d0a1a0a";
 if(mime==="image/jpeg")return b.length>3 && b[0]===255 && b[1]===216 && b[2]===255;
 return mime==="image/webp" && b.subarray(0,4).toString("ascii")==="RIFF" && b.subarray(8,12).toString("ascii")==="WEBP";
}