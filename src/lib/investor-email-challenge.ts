import { createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { activeInvestorGrant, grants, investorEmailDigest, type Grant } from "@/lib/investor-lounge";

export const CHALLENGE_COOKIE = "yotsuba_investor_challenge";
export const CHALLENGE_SECONDS = 600;
export function emailLoginEnabled() {
  return process.env.INVESTOR_EMAIL_LOGIN === "enabled" && !!process.env.RESEND_API_KEY && !!key();
}

const idPattern = /^[A-Za-z0-9_-]{6,80}$/;
const digestPattern = /^[a-f0-9]{64}$/;
export const isEmailCode = (value: string) => /^\d{8}$/.test(value);
type Challenge = { nonce: string; memberId: string; digest: string; proof: string; expiry: number };
const matches = (a: string,b:string) => a.length === b.length && timingSafeEqual(Buffer.from(a),Buffer.from(b));
const key = () => /^[a-f0-9]{64}$/.test(process.env.INVESTOR_SESSION_KEY || "") ? process.env.INVESTOR_SESSION_KEY : undefined;
function mac(secret: string, domain: string, value: string) {
  return createHmac("sha256",secret).update(domain+":"+value).digest("hex");
}
export function activeGrantsForEmail(address: string, now = Date.now()) {
  return grants().filter(g=>g.email.toLowerCase() === address && activeInvestorGrant(g,now));
}
export function createChallenge(member: Grant | null, now = Date.now()) {
  const secret = key();
  if (!secret) throw new Error("Investor authentication unavailable");
  const nonce = randomBytes(16).toString("hex");
  const code = randomInt(0,100_000_000).toString().padStart(8,"0");
  const digest = member ? investorEmailDigest(member.email) : null;
  const memberId = digest && member ? member.id : randomBytes(16).toString("hex");
  const account = digest || randomBytes(32).toString("hex");
  const expiry = now + CHALLENGE_SECONDS * 1000;
  const payload = [nonce,memberId,account,mac(secret,"member-code",nonce+":"+code),expiry].join(".");
  return {cookie:payload+"."+mac(secret,"member-challenge",payload),code,nonce};
}
export function readChallenge(cookie: string | undefined, now = Date.now()): Challenge | null {
  const secret=key();
  if (!secret || !cookie || cookie.length>300) return null;
  const [nonce,memberId,digest,proof,expires,signature,...extra]=cookie.split(".");
  if (extra.length || !/^[a-f0-9]{32}$/.test(nonce) || !idPattern.test(memberId) ||
      !digestPattern.test(digest) || !digestPattern.test(proof) || !/^\d{13}$/.test(expires) ||
      !digestPattern.test(signature) || Number(expires)<=now) return null;
  const payload=[nonce,memberId,digest,proof,expires].join(".");
  if (!matches(mac(secret,"member-challenge",payload),signature)) return null;
  return {nonce,memberId,digest,proof,expiry:Number(expires)};
}
export function challengeGrant(c: Challenge, code: string, now = Date.now()) {
  const secret=key();
  if (!secret || c.expiry<=now || !isEmailCode(code) ||
      !matches(c.proof,mac(secret,"member-code",c.nonce+":"+code))) return null;
  const member=grants().find(g=>g.id===c.memberId && activeInvestorGrant(g,now));
  const digest=member && investorEmailDigest(member.email);
  return member && digest && matches(digest,c.digest) ? member : null;
}
