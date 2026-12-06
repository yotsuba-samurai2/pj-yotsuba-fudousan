// Never import this module into Client Components.
import { createHmac } from "node:crypto";
export const INVESTOR_INTERNAL_PATH = "/toushi/materials";
export const INVESTOR_ART = "/hero/yotsuba-club-entrance-rita.webp";
export const INVESTOR_ROBOTS = "noindex, nofollow, noarchive, nosnippet, noimageindex";
export function investorMaterialsPath(label?: string, now = new Date()) {
  const legacy = label ?? process.env.INVESTOR_PATH_LABEL;
  const monthly = label === undefined ? process.env.INVESTOR_MAIN_MONTHLY_PATHS : undefined;
  if (monthly === undefined) {
    const key=label===undefined?process.env.INVESTOR_MAIN_ROTATION_KEY:undefined;
    if (key!==undefined) {
      if (!/^[a-f0-9]{64}$/.test(key) || !Number.isFinite(+now)) return null;
      const m=new Date(+now+9*3600_000).toISOString().slice(0,7);
      if(m>="2027-01") return "/folia-aurea-"+createHmac("sha256",key).update("main-month-v1:"+m).digest("hex").slice(0,40);
    }
    return legacy && /^[0-9]{1,16}$/.test(legacy) ? "/folia-aurea-" + legacy : null;
  }
  try {
    const month = new Date(+now + 9*3600_000).toISOString().slice(0,7);
    const parsed: unknown = JSON.parse(monthly);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    const labels = Object.values(parsed);
    if (labels.length === 0 || labels.some(v=>typeof v !== "string" || !/^(?:[0-9]{1,16}|[a-f0-9]{32,64})$/.test(v)) ||
        new Set(labels).size !== labels.length) return null;
    const active = (parsed as Record<string,string>)[month];
    return active ? "/folia-aurea-" + active : null;  // Never revive an older URL at rollover.
  } catch { return null; }
}
export function isInvestorPortal(portal: string) {
  return investorMaterialsPath() === "/" + portal;
}
