import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";

const id = z.string().regex(/^[A-Za-z0-9_-]{6,80}$/);
export const isInvestorId = (value: unknown): value is string => id.safeParse(value).success;
const customerName = z.string().trim().min(1).max(100);
const emailAddress = z.email().max(254);
const hash = z.string().regex(/^[a-f0-9]{64}$/);
export const COOKIE = "yotsuba_investor";
export const SESSION_SECONDS = 8 * 60 * 60;
export const PRIVATE_DOCUMENT_PRICE_LIMIT = 5_000_000_000;
export const investorBudgets = ["low", "mid", "high"] as const;
export type InvestorBudget = (typeof investorBudgets)[number];
export function investorBudget(value: unknown): InvestorBudget | undefined {
  return investorBudgets.find(band => band === value);
}
export function investorPriceBand(priceYen: number): InvestorBudget {
  return priceYen < 300_000_000 ? "low" : priceYen < 2_000_000_000 ? "mid" : "high";
}
const localized = z.string().trim().min(1).max(500);
const text = z.object({ ja: localized, en: localized, zh: localized, "zh-tw": localized });
const mediaKind = z.enum(["photo", "cg", "floorplan", "siteplan", "map", "rentRoll"]);
export type InvestorMediaKind = z.infer<typeof mediaKind>;
export const investorKinds = ["building", "business", "land", "residence"] as const;
export type InvestorKind = (typeof investorKinds)[number];
export const investorKindFilters = ["investment", "residence", "land"] as const;
export type InvestorKindFilter = (typeof investorKindFilters)[number];
export function investorKind(value: unknown): InvestorKindFilter | undefined {
  if (value === "building" || value === "business") return "investment";
  return investorKindFilters.find(kind => kind === value);
}
export function investorKindGroup(kind: InvestorKind): InvestorKindFilter {
  return kind === "building" || kind === "business" ? "investment" : kind;
}

export const investorRegions = ["central", "tokyo", "outside"] as const;
export type InvestorRegion = (typeof investorRegions)[number];
export function investorRegion(value: unknown): InvestorRegion | undefined {
  return investorRegions.find(region => region === value);
}

const publicItem = z.object({
  id, title: text, summary: text.extend({ en: z.string().trim().min(1).max(50_000) }),
  // Only owner-supplied, member-facing copy; no fallback into another language.
  editorComment: z.partialRecord(text.keyof(), z.string().trim().max(500)).optional(),
  area: text.optional(),
  region: z.enum(investorRegions).optional(),
  floorM2: z.number().positive().finite().optional(),
  landM2: z.number().positive().finite().optional(),
  occupancy: text.optional(),
  grossYield: z.object({ percent: z.number().positive().max(100), basis: z.enum(["current","projected","source"]) }).strict().optional(),
  showExactPrice: z.boolean().optional(),
  priceDisplay: text.optional(),
  builtYear: z.number().int().min(1800).max(2200).optional(),
  buildingCoverage: z.number().min(0).max(100).optional(),
  floorAreaRatio: z.number().min(0).max(5000).optional(),
  requiresNameUp: z.boolean().optional(),
  requiresNda: z.boolean().optional(),
  materials: z.object({drawing:id.optional(), rentRoll:id.optional(), map:id.optional()}).optional(),
  illustrationNo: z.number().int().min(1).max(20).optional(),
  photos: z.array(z.object({
    id,
    kind: mediaKind.optional(),
    storageKey: z.string().max(260).regex(/^member-gallery\/[A-Za-z0-9_-]{1,100}\.(?:jpg|jpeg|png|webp)$/),
    approved: z.boolean(),
    redactionChecked: z.boolean(),
    caption: text.optional(),
  })).max(80).optional(),
  thumbnail: z.object({
    kind: mediaKind.optional(),
    storageKey: z.string().max(260).regex(/^member-thumbnails\/[A-Za-z0-9_-]{1,100}\.(?:jpg|jpeg|png|webp)$/),
    approved: z.boolean(),
    redactionChecked: z.boolean().optional(),
  }).optional(),
  kind: z.enum(investorKinds),
  priceYen: z.number().int().positive().nullable(),
  audience: z.array(id).min(1).max(100).optional(),
  videoUrl: z.url().refine(value => /^https:\/\/youtu\.be\/[A-Za-z0-9_-]{11}$/.test(value)).optional(),
  approvedForQr: z.literal(true),
  closed: z.boolean().optional(),
}).refine(item => !item.videoUrl || !!item.audience?.length);
const document = z.object({
  id, title: text,
  folder: z.object({ id, title: text }).optional(),
  storageKey: z.string().max(260).regex(/^(?:[A-Za-z0-9_-]{1,80}\/){1,4}[A-Za-z0-9_-]{1,100}\.(?:pdf|jpg|jpeg|png|webp)$/),
  priceYen: z.number().int().positive().lt(PRIVATE_DOCUMENT_PRICE_LIMIT),
  disclosureApproved: z.literal(true),
  release: z.object({
    nameUp: z.enum(["not-required", "pending", "done"]),
    agreement: z.enum(["not-required", "pending", "done"]),
  }),
  expiresAt: z.iso.datetime().optional(),
  closed: z.boolean().optional(),
});
const grant = z.object({
  id, email: emailAddress, name: customerName.optional(),
  inviteHash: hash,
  expiresAt: z.iso.datetime(),
  documents: z.array(document).max(100),
});
export type Grant = z.infer<typeof grant>;

function readList<T>(json: string | undefined, schema: z.ZodType<T>, key: (item: T) => string) {
  try {
    const raw: unknown = JSON.parse(json || "[]");
    if (!Array.isArray(raw)) return [];
    const items = raw.flatMap((item) => {
      const result = schema.safeParse(item);
      return result.success ? [result.data] : [];
    });
    return new Set(items.map(key)).size === items.length ? items : [];
  } catch { return []; }
}

export type InvestorCatalogItem = z.infer<typeof publicItem>;
const catalogSnapshot = z.array(publicItem.strict());

function liveCatalog(items: InvestorCatalogItem[]) {
  return items.filter(entry => !entry.closed).sort((a, b) => (a.priceYen ?? Infinity) - (b.priceYen ?? Infinity));
}
export function publicItems(raw = process.env.INVESTOR_QR_ITEMS) {
  return liveCatalog(readList(raw, publicItem, (entry) => entry.id));
}
export function parseInvestorCatalogSnapshot(payload: unknown): InvestorCatalogItem[] | null {
  // Unlike the legacy env parser, a DB snapshot is all-or-nothing. In particular,
  // an unknown/misspelled access field must not turn a restricted listing into a shared one.
  const parsed = catalogSnapshot.safeParse(payload);
  if (!parsed.success) return null;
  const ids = new Set<string>();
  for (const entry of parsed.data) {
    if (ids.has(entry.id)) return null;
    ids.add(entry.id);
    if (entry.photos && new Set(entry.photos.map(photo => photo.id)).size !== entry.photos.length) return null;
  }
  return liveCatalog(parsed.data);
}
export function scopeInvestorCatalog(items: InvestorCatalogItem[], memberId?: string | null) {
  return items.filter(item => !item.audience || (!!memberId && item.audience.includes(memberId)));
}
// A listing restricted to particular grants is omitted from both HTML and media lookups.
export function investorListingsForAudience(memberId?: string, raw?: string) {
  return scopeInvestorCatalog(publicItems(raw), memberId);
}
export function grants(raw = process.env.INVESTOR_GRANTS) {
  const list = readList(raw, grant, (entry) => entry.id);
  return new Set(list.map(e => e.inviteHash)).size === list.length
    ? list.filter((entry) => new Set(entry.documents.map((doc) => doc.id)).size === entry.documents.length)
    : [];
}
export const hashCode = (code: string) => createHash("sha256").update(code).digest("hex");
const equal = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
// An existing deadline remains part of the grant signature. The explicit
// production cutover only changes enforcement for then-current and new grants.
export function investorInviteEnd(entry: Grant) {
  const expiry = Date.parse(entry.expiresAt);
  const configured = process.env.INVESTOR_INVITES_NO_EXPIRY_AFTER;
  const cutover = configured && z.iso.datetime().safeParse(configured).success ? Date.parse(configured) : NaN;
  return expiry > cutover ? Infinity : expiry;
}
export function activeInvestorGrant(entry: Grant, now = Date.now()) {
  return investorInviteEnd(entry) > now;
}
function signature(payload: string, entry: Grant, key: string) {
  return createHmac("sha256", key).update(`${payload}.${entry.inviteHash}.${entry.email.toLowerCase()}.${entry.expiresAt}`).digest("hex");
}
const keyIsValid = (key?: string): key is string => !!key && /^[a-f0-9]{64}$/.test(key);
export function normalizeEmail(value: string) {
  if (value.length > 254) return "";
  const canonical = value.trim().toLowerCase();
  return emailAddress.safeParse(canonical).success ? canonical : "";
}
export function findInvite(invite: string, entries = grants(), now = Date.now()) {
  if (!/^[A-Za-z0-9_-]{43}$/.test(invite)) return null;
  const digest = hashCode(invite);
  return entries.find((entry) => activeInvestorGrant(entry, now) && equal(digest, entry.inviteHash)) ?? null;
}
export function signIn(entry: Grant, address: string, key = process.env.INVESTOR_SESSION_KEY, now = Date.now()) {
  if (!keyIsValid(key) || !activeInvestorGrant(entry, now)) return null;
  const submitted = normalizeEmail(address);
  if (!submitted || !equal(hashCode(submitted), hashCode(entry.email.toLowerCase()))) return null;
  const end = Math.min(now + SESSION_SECONDS * 1_000, investorInviteEnd(entry));
  const payload = `${entry.id}.${end}`;
  return `${payload}.${signature(payload, entry, key)}`;
}
export function getMember(token?: string, entries = grants(), key = process.env.INVESTOR_SESSION_KEY, now = Date.now()) {
  if (!keyIsValid(key) || !token) return null;
  const match = /^([A-Za-z0-9_-]{6,80})\.(\d{13})\.([a-f0-9]{64})$/.exec(token);
  if (!match) return null;
  const [, memberId, expiry, sig] = match;
  if (Number(expiry) <= now) return null;
  const entry = entries.find((e) => e.id === memberId);
  return entry && activeInvestorGrant(entry, now) && equal(signature(`${memberId}.${expiry}`, entry, key), sig) ? entry : null;
}
export function activeDocuments(member: Grant | null, now = Date.now()) {
  return (member?.documents ?? []).filter(doc => doc.disclosureApproved && !doc.closed && doc.release.nameUp !== "pending" && doc.release.agreement !== "pending" &&
    doc.priceYen < PRIVATE_DOCUMENT_PRICE_LIMIT && (!doc.expiresAt || Date.parse(doc.expiresAt) > now));
}
export function getDocument(member: Grant | null, docId: string, now = Date.now()) {
  return activeDocuments(member, now).find(item => item.id === docId) ?? null;
}

export function activeFolders(member: Grant | null, now = Date.now()) {
  const folders = new Map<string, {id: string; title: z.infer<typeof text>; files: ReturnType<typeof activeDocuments>}>();
  for (const file of activeDocuments(member, now)) {
    const folder = file.folder ?? { id: file.id, title: file.title };
    const existing = folders.get(folder.id);
    if (existing) existing.files.push(file);
    else folders.set(folder.id, { ...folder, files: [file] });
  }
  return [...folders.values()];
}


export const OVERVIEW_COOKIE = "yotsuba_investor_overview";
// A known email does not prove ownership. Keep the demonstration flow off public deployments.
export function allowsDemoOverview(environment = process.env.NODE_ENV) {
  return environment === "development" || environment === "test";
}
export function hasActiveOverviewGrant(digest: string, entries = grants(), key = process.env.INVESTOR_SESSION_KEY, now = Date.now()) {
  return entries.some(entry => activeInvestorGrant(entry, now) && equal(digest, investorEmailDigest(entry.email,key) ?? ""));
}
export function openMemberOverview(address: string, entries = grants(), key = process.env.INVESTOR_SESSION_KEY, now = Date.now()) {
  const digest = investorEmailDigest(address,key);
  return digest && hasActiveOverviewGrant(digest,entries,key,now) ? issueMemberOverview(digest,key,now) : null;
}
export function overviewSessionDigest(token?: string, key = process.env.INVESTOR_SESSION_KEY, now = Date.now()) {
  if (!keyIsValid(key) || !token) return null;
  const match = /^(\d{13})\.([a-f0-9]{64})\.([a-f0-9]{64})$/.exec(token);
  if (!match) return null;
  const [,expiry,digest,sig] = match;
  const sigExpected = createHmac("sha256",key).update("member-overview:" + expiry + "." + digest).digest("hex");
  return Number(expiry) > now && equal(sig,sigExpected) ? digest : null;
}
export function isMemberOverview(token?: string, key = process.env.INVESTOR_SESSION_KEY, now = Date.now()) {
  return overviewSessionDigest(token,key,now) !== null;
}
export function commonAttemptScope(identity: string, key = process.env.INVESTOR_SESSION_KEY) {
  if (!keyIsValid(key)) return null;
  const day = new Date().toISOString().slice(0,10);
  return "overview-" + createHmac("sha256",key).update(day + ":" + identity.slice(0,128)).digest("hex");
}

export function investorEmailDigest(address: string, key = process.env.INVESTOR_SESSION_KEY) {
  const email = normalizeEmail(address);
  return email && keyIsValid(key) ? createHmac("sha256",key).update("overview-directory:" + email).digest("hex") : null;
}
// One guest, on 2 December 2026 (JST). Outside this window both new
// sign-ins and existing guest sessions fail closed, even if the secret remains.
const guestStart = Date.parse("2026-12-02T00:00:00+09:00");
export const investorGuestEnd = Date.parse("2026-12-03T00:00:00+09:00");
export function investorGuestDigest(code?: string, now = Date.now(), secret = process.env.INVESTOR_LUNCH_GUEST_CODE, key = process.env.INVESTOR_SESSION_KEY) {
  if (now < guestStart || now >= investorGuestEnd || !keyIsValid(key) || !secret || !/^[0-9]{8}$/.test(secret)) return null;
  if (code !== undefined && (!/^[0-9]{8}$/.test(code) || !equal(code, secret))) return null;
  return createHmac("sha256", key).update("lunch-guest:2026-12-02:" + secret).digest("hex");
}

export function issueMemberOverview(digest: string, key = process.env.INVESTOR_SESSION_KEY, now = Date.now(), endsAt = Infinity) {
  if (!keyIsValid(key) || !hash.safeParse(digest).success || endsAt <= now) return null;
  const payload = String(Math.min(endsAt, now + 2 * 60 * 60 * 1_000)) + "." + digest;
  return payload + "." + createHmac("sha256", key).update("member-overview:" + payload).digest("hex");
}

/** Use a confirmed number; legacy summaries are eligible only when explicitly labelled gross. */
export function investorGrossYield(item: InvestorCatalogItem): InvestorCatalogItem["grossYield"] {
  if (item.grossYield) return item.grossYield;
  const legacy = item.summary.ja.match(/資料上の(?:月額賃料[0-9.]+万円、)?表面利回り([0-9]+(?:\.[0-9]{1,2})?)%/);
  const percent = legacy ? Number(legacy[1]) : 0;
  return percent > 0 && percent <= 100 ? {percent,basis:"source"} : undefined;
}
export function investorGallery(item: InvestorCatalogItem) {
  const photos = item.photos ?? [];
  if (new Set(photos.map(p => p.id)).size !== photos.length) return [];
  return photos.filter(p => p.approved && p.redactionChecked);
}
export function investorCover(item: InvestorCatalogItem) {
  const thumb = item.thumbnail;
  return thumb?.approved && thumb.redactionChecked ? thumb : investorGallery(item).find(p => p.kind !== "map" && p.kind !== "rentRoll") ?? null;
}
export function investorThumbnail(items: InvestorCatalogItem[], id: string, photoId?: string) {
  const item = items.find(entry => entry.id === id);
  if (!item) return null;
  if (photoId !== undefined) return investorGallery(item).find(p => p.id === photoId)?.storageKey ?? null;
  return investorCover(item)?.storageKey ?? null;
}
