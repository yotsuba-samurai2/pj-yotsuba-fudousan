import {describe,it,expect} from "vitest";
import {calendarWindow,annexHistoryFilter} from "../calendar";
describe("Annex JST calendar administration",()=>{
 it("ends December and begins January at the exact same instant",()=>{
    const justBefore=new Date("2026-12-31T14:59:59.999Z"), exact=new Date("2026-12-31T15:00:00.000Z");
    const december=calendarWindow(justBefore,"current"), january=calendarWindow(justBefore,"next");
    expect(december.expires.toISOString()).toBe(exact.toISOString());
    expect(january).toEqual(calendarWindow(exact,"current"));
    expect(january.expires.toISOString()).toBe("2027-01-31T15:00:00.000Z");
 });
 it("supports leap-year February and monthly windows independent of issue date",()=>{
    const feb=calendarWindow(new Date("2028-02-25T05:00Z"),"current");
    expect(feb.starts.toISOString()).toBe("2028-01-31T15:00:00.000Z");
    expect(feb.expires.toISOString()).toBe("2028-02-29T15:00:00.000Z");
 });
 it("filters an inclusive local date using an exclusive next-day boundary",()=>{
    const f=annexHistoryFilter(new URLSearchParams("from=2026-12-06&to=2026-12-06&member=123456789abc"));
    expect(f.from?.toISOString()).toBe("2026-12-05T15:00:00.000Z");
    expect(f.until?.toISOString()).toBe("2026-12-06T15:00:00.000Z");
 });
 it("rejects impossible dates, oversized cursors and reversed ranges",()=>{
    for(const query of ["from=2026-02-30","before=-1","before=99999999999999999999","from=2026-12-06&to=2026-12-05","member=raw@example.test"]){
       expect(()=>annexHistoryFilter(new URLSearchParams(query))).toThrow();
    }
 });
});

import { afterEach, vi } from "vitest";
import { investorMaterialsPath } from "@/lib/investor-path";
afterEach(() => vi.unstubAllEnvs());
it("selects exactly the current month's Main URL at JST midnight, including across years", () => {
  vi.stubEnv("INVESTOR_PATH_LABEL", "123");
  vi.stubEnv("INVESTOR_MAIN_MONTHLY_PATHS", JSON.stringify({"2026-12":"123","2027-01":"a".repeat(32)}));
  expect(investorMaterialsPath(undefined,new Date("2026-12-31T14:59:59Z"))).toBe("/folia-aurea-123");
  expect(investorMaterialsPath(undefined,new Date("2026-12-31T15:00:00Z"))).toBe("/folia-aurea-"+"a".repeat(32));
  expect(investorMaterialsPath(undefined,new Date("2027-01-31T15:00:00Z"))).toBeNull();
});

it("derives a different Main URL each JST month without changing December", () => {
  vi.stubEnv("INVESTOR_MAIN_ROTATION_KEY","1".repeat(64));
  vi.stubEnv("INVESTOR_PATH_LABEL","123");
  const at=(v:string)=>investorMaterialsPath(undefined,new Date(v));
  expect(at("2026-12-31T14:59:59Z")).toBe("/folia-aurea-123");
  const jan=at("2026-12-31T15:00:00Z");
  expect(jan).toMatch(/^\/folia-aurea-[a-f0-9]{40}$/);
  expect(at("2027-01-31T14:59:59Z")).toBe(jan);
  expect(at("2027-01-31T15:00:00Z")).not.toBe(jan);
});
