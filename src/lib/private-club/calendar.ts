const jstOffset = 9 * 60 * 60 * 1000;
export function calendarWindow(now: Date, month: "current" | "next") {
  if (!Number.isFinite(now.getTime())) throw new RangeError("Invalid date");
  const jst = new Date(now.getTime() + jstOffset);
  const year = jst.getUTCFullYear(), index = jst.getUTCMonth() + (month === "next" ? 1 : 0);
  return {
    starts: new Date(Date.UTC(year, index, 1) - jstOffset),
    expires: new Date(Date.UTC(year, index + 1, 1) - jstOffset),
  };
}
export function annexHistoryFilter(params: URLSearchParams) {
  const s = (k: string) => params.get(k) || null;
  const date = (x: string | null) => {
    if (!x) return null;
    if (!/^20\d\d-\d\d-\d\d$/.test(x)) throw new RangeError("invalid day");
    const utc = new Date(x + "T00:00:00Z");
    if (!Number.isFinite(+utc) || utc.toISOString().slice(0, 10) !== x) throw new RangeError("invalid day");
    return +utc - jstOffset;
  };
  const start = date(s("from")), end = date(s("to"));
  const member = s("member"), item = s("item"), before = s("before");
  if ((start !== null && end !== null && end < start) ||
      (member && !/^[a-f0-9]{12}$/.test(member)) ||
      (item && !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(item)) ||
      (before && !/^[1-9][0-9]{0,17}$/.test(before))) throw new RangeError("invalid filter");
  return {from:start===null?null:new Date(start),until:end===null?null:new Date(end+24*3600*1000),member,item,before};
}
