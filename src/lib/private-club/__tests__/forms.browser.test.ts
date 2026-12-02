import { expect, it } from "vitest";
import { denied, detail, listing, login, opening } from "../view";
const base="/folia-aurea-123/private-room";
it("does not render an email form; opens the private link via same-origin POST",async()=>{
 for(const lang of ["ja","en","zh","zh-tw"] as const) {
   const entry=login(lang);
   expect(entry.headers.get("Referrer-Policy")).toBe("no-referrer");
   expect(await entry.text()).not.toContain("<form");
 }
 const gate=opening("ja",base);
 expect(gate.headers.get("Referrer-Policy")).toBe("same-origin");
 expect(gate.headers.get("Content-Security-Policy")).toContain("script-src 'sha256-");
 expect(await gate.text()).toContain(base+"/redeem");
 expect(listing("ja",base,[]).headers.get("Referrer-Policy")).toBe("same-origin");
 for(const page of [denied("ja"),detail("ja",base,{title:"Fixture",summary:"",detail:"",price:"5500000000"},[])])
   expect(page.headers.get("Referrer-Policy")).toBe("no-referrer");
});
