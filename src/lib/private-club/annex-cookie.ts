import {createHmac,timingSafeEqual} from "node:crypto";
import {TOKEN} from "./policy";

export const ANNEX_COOKIE="__Host-yotsuba-annex-only";
export const ANNEX_COOKIE_SECONDS=2*60*60;
const memberPattern=/^[a-f0-9]{64}$/;
const usable=(k:string|undefined):k is string=>typeof k==="string"&&/^[a-f0-9]{64}$/.test(k);
const sign=(k:string,p:string)=>createHmac("sha256",k).update("annex-only-session:v1:"+p).digest("hex");
export function issueAnnexCookie(member:string,proof:string,key=process.env.INVESTOR_SESSION_KEY,now=Date.now()){
 if(!usable(key)||!memberPattern.test(member)||!TOKEN.test(proof)||!Number.isSafeInteger(now))return null;
 const p=(now+ANNEX_COOKIE_SECONDS*1000)+"."+member+"."+proof;
 return p+"."+sign(key,p);
}
export function readAnnexCookie(token?:string,key=process.env.INVESTOR_SESSION_KEY,now=Date.now()){
 if(!usable(key)||!token||!Number.isSafeInteger(now))return null;
 const m=/^(\d{13})\.([a-f0-9]{64})\.([A-Za-z0-9_-]{43})\.([a-f0-9]{64})$/.exec(token);
 if(!m||Number(m[1])<=now||Number(m[1])>now+ANNEX_COOKIE_SECONDS*1000)return null;
 const [,exp,member,proof,sig]=m;
 return timingSafeEqual(Buffer.from(sig,"hex"),Buffer.from(sign(key,exp+"."+member+"."+proof),"hex"))?{member,proof}:null;
}
