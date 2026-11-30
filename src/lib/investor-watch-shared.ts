/** UI contract only: do not import private grants, database clients or credentials here. */
export const watchEvents = {
  sign_in: "ログイン", page_view: "会員ページ表示", item_view: "物件詳細表示",
  folder_open: "フォルダ表示", document_open: "資料の配信開始",
} as const;
export type InvestorEvent = keyof typeof watchEvents;
export const watchPageSize = 50;
export const pollingMs = 15_000;
export const watchThreshold = 5;
export const opaqueId = /^[A-Za-z0-9_-]{6,80}$/;
export const emptyFilters = { from: "", to: "", event: "", member: "", property: "" };
export type FilterFields = typeof emptyFilters;
export type WatchFilter = { from?: Date; until?: Date; event?: InvestorEvent; member?: string; property?: string; before?: string };

// HTML date inputs refer to Japan calendar days; the inclusive end day becomes
// an exclusive UTC instant. Reject impossible dates rather than normalising.
function jstMidnight(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error("日付を確認してください。");
  const utc = Date.parse(value + "T00:00:00.000Z");
  if (!Number.isFinite(utc) || new Date(utc).toISOString().slice(0,10) !== value) throw new Error("存在しない日付です。");
  return utc - 9 * 3_600_000;
}
export function parseWatchFilter(params: URLSearchParams): WatchFilter {
  const valid = new Set([...Object.keys(emptyFilters), "before"]);
  for (const key of params.keys()) if (!valid.has(key) || params.getAll(key).length !== 1) throw new Error("条件が不正です。");
  const f: WatchFilter = {};
  const from = params.get("from"), to = params.get("to"), event = params.get("event");
  if (from) f.from = new Date(jstMidnight(from));
  if (to) f.until = new Date(jstMidnight(to) + 86_400_000);
  if (f.from && f.until && f.from >= f.until) throw new Error("終了日は開始日以降を選んでください。");
  if (event) {
    if (!Object.hasOwn(watchEvents, event)) throw new Error("操作の種類が不正です。");
    f.event = event as InvestorEvent;
  }
  for (const field of ["member", "property"] as const) {
    const value = params.get(field);
    if (value) {
      if (!opaqueId.test(value)) throw new Error("IDは半角英数字・ハイフン・アンダーバーの6～80文字です。");
      f[field] = value;
    }
  }
  const before = params.get("before");
  if (before) {
    if (!/^[1-9][0-9]{0,18}$/.test(before) || (before.length === 19 && before > "9223372036854775807")) throw new Error("ページ指定が不正です。");
    f.before = before;
  }
  return f;
}
export type Entry = { id: string; member: string; event: InvestorEvent; document: string | null; property: string | null; time: string };
export type InviteState = "pending" | "active" | "revoked" | "expired" | "changed" | "removed";
export type InviteMode = "prepare" | "required" | "invalid";
export type InviteAction = "confirm" | "revoke";
export type InviteWatch = { id: string; email: string | null; state: InviteState; expiresAt: string | null; revokedAt: string | null; lastSeen: string | null; omitted: boolean; actionTag: string | null };
export type WatchSnapshot = {
  rows: Entry[]; next: string | null; asOf: string; demoOverview: boolean;
  mode: InviteMode; ownerAliases: number; matchedAliases: number; invites: InviteWatch[]; activeCount: number;
  alerts: { member: string; properties: number; documents: number }[];
};
