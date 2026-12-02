import { expect, it } from "vitest";
import { denied, detail, listing, login } from "../view";
it("does not render an email form, and retains same-origin POST only for logout", async () => {
 for(const lang of ["ja","en","zh","zh-tw"] as const) {
   const entry=login(lang);
   expect(entry.headers.get("Referrer-Policy")).toBe("no-referrer");
   const body=await entry.text();
   expect(body).not.toContain("<form");
   expect(body).not.toContain("/request");
   expect(body).not.toContain("/redeem");
 }
 expect(listing("ja",[]).headers.get("Referrer-Policy")).toBe("same-origin");
 for(const page of [denied("ja"),detail("ja",{title:"Fixture",summary:"",detail:"",price:"5500000000"},[])])
   expect(page.headers.get("Referrer-Policy")).toBe("no-referrer");
});
