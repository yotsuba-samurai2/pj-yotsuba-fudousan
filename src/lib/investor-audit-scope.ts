import { activeInvestorGrant, grants, investorEmailDigest, normalizeEmail, type Grant } from "@/lib/investor-lounge";
import { opaqueId } from "@/lib/investor-watch-shared";

/** Server-side configuration only: never trust an email, cookie field, member
 * label, request query or client-supplied "owner" flag for audit exemption. */
export function investorAuditScope() {
  const aliases = (process.env.INVESTOR_AUDIT_OWNER_EMAILS ?? "").split(",").map(normalizeEmail);
  const owners = new Set(aliases);
  if (owners.size !== 3 || aliases.length !== 3 || owners.has("")) throw new Error("Owner audit scope is not configured");
  const current = new Set<string>();
  for (const alias of owners) {
    const digest = investorEmailDigest(alias);
    if (!digest) throw new Error("Owner audit scope is not configured");
    current.add("overview-"+digest);
  }
  const past = (process.env.INVESTOR_AUDIT_OWNER_PAST_IDS ?? "").split(",").map(s=>s.trim()).filter(Boolean);
  if (past.some(id=>!opaqueId.test(id))) throw new Error("Invalid retired owner IDs");
  const history = new Set(past);
  const isOwner = (g: Grant) => owners.has(normalizeEmail(g.email));
  const matched = new Set<string>();
  for (const g of grants()) {
    if (isOwner(g)) { current.add(g.id); if (activeInvestorGrant(g)) matched.add(normalizeEmail(g.email)); }
    else if (history.has(g.id) || current.has(g.id) || /^overview-[a-f0-9]{64}$/.test(g.id)) throw new Error("Previously excluded ID was reused");
  }
  return { current, ownerAliases: owners.size, matchedAliases: matched.size, history: [...new Set([...current,...history])], isOwner };
}
