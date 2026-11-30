import { investorMaterialsPath } from "../src/lib/investor-path";
import { randomBytes } from "node:crypto";
import { readFileSync } from "node:fs";
import { z } from "zod";
import { grants, hashCode, isInvestorId, normalizeEmail } from "../src/lib/investor-lounge";

// Input via stdin with a locally protected file; do not put client data in CLI args.
const shape = z.object({
  id: z.string().regex(/^[A-Za-z0-9_-]{6,80}$/), name: z.string().trim().min(1).max(100).optional(), email: z.email(), expiresAt: z.iso.datetime().default("2099-12-31T00:00:00Z"), item: z.string().refine(isInvestorId).optional(),
});
try {
  const route = investorMaterialsPath();
  if (!route) throw new Error();
  const key = process.env.INVESTOR_SESSION_KEY;
  if (!key || !/^[a-f0-9]{64}$/.test(key)) throw new Error();
  const data = shape.parse(JSON.parse(readFileSync(0,"utf8")));
  if (Date.parse(data.expiresAt) <= Date.now()) throw new Error();
  const invite = randomBytes(32).toString("base64url");
  if (!normalizeEmail(data.email)) throw new Error();
  const members = grants(JSON.stringify([{id:data.id,name:data.name,email:data.email,inviteHash:hashCode(invite),expiresAt:data.expiresAt,documents:[]}]));
  if (members.length !== 1) throw new Error();
  process.stdout.write(JSON.stringify({ grant:members[0], invitationUrl:`https://luck428.com${route}${data.item ? "?item=" + encodeURIComponent(data.item) : ""}#invite=${invite}` }, null, 2) + "\n");
} catch {
  process.stderr.write("招待を発行できません。入力形式、メールアドレス、期限、サーバー鍵をご確認ください。\n");
  process.exitCode = 1;
}
