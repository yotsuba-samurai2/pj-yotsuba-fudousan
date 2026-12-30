export type NewsKind = "new" | "price";
export type NewsStamp = { kind: NewsKind; time: number };
const WINDOW_MS = 30 * 24 * 60 * 60 * 1000;
function legacyPublishDate(value?: string): number | null {
  if (!value || value.length !== 10) return null;
  const time = Date.parse(value + "T00:00:00.000Z");
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value ? time : null;
}
export function classifyPropertyNews(published: Date | null, revised: Date | null, legacyPublished: string | undefined, now = Date.now()): NewsStamp | null {
  const pub = published?.getTime() ?? legacyPublishDate(legacyPublished);
  const price = revised?.getTime() ?? null;
  const recent = (t: number | null): t is number => t !== null && Number.isFinite(t) && t <= now && t >= now - WINDOW_MS;
  if (recent(price) && (!recent(pub) || price >= pub)) return { kind: "price", time: price };
  if (recent(pub)) return { kind: "new", time: pub };
  return null;
}
