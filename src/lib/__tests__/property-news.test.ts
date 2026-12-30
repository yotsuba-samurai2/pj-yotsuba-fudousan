import { describe, expect, it } from "vitest";
import { classifyPropertyNews } from "../property-news";
const now = Date.parse("2026-12-30T00:00:00Z");
describe("property news timestamps", () => {
  it("classifies a recent publication as new", () => {
    const published = new Date("2026-12-25T00:00:00Z");
    expect(classifyPropertyNews(published, null, undefined, now)).toEqual({ kind: "new", time: published.getTime() });
  });
  it("prefers a later genuine price change", () => {
    const published = new Date("2026-12-25T00:00:00Z");
    const revised = new Date("2026-12-29T00:00:00Z");
    expect(classifyPropertyNews(published, revised, undefined, now)).toEqual({ kind: "price", time: revised.getTime() });
  });
  it("does not treat future or expired events as news", () => {
    expect(classifyPropertyNews(new Date("2027-01-01T00:00:00Z"), null, undefined, now)).toBeNull();
    expect(classifyPropertyNews(new Date("2026-11-01T00:00:00Z"), new Date("2026-11-02T00:00:00Z"), undefined, now)).toBeNull();
  });
  it("accepts a valid recent legacy publication date but never infers a price change", () => {
    expect(classifyPropertyNews(null, null, "2026-12-20", now)?.kind).toBe("new");
    expect(classifyPropertyNews(null, null, "2026-02-30", now)).toBeNull();
  });
});
