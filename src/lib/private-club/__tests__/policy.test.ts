import {it,expect} from "vitest";
import {content,digest,escape,fresh,normalizedEmail,readBody,safeMime,sameOrigin,TOKEN} from "../policy";
import {headers,price} from "../view";
it("keeps separate random namespaces, rejects unknown origins and limits form sizes",async()=>{
 const raw=fresh();expect(TOKEN.test(raw)).toBe(true);expect(fresh()).not.toBe(raw);
 expect(digest("session",raw)).not.toBe(digest("challenge",raw));
 expect(sameOrigin(null)).toBe(false);expect(sameOrigin("https://example.org")).toBe(false);
 expect(normalizedEmail(" One@EXAMPLE.test ")).toBe("one@example.test");
 expect(normalizedEmail("a,b@example.test")).toBe(null);
 expect(await readBody(new Request("https://example.test",{method:"POST",body:new URLSearchParams({v:"x".repeat(1800)})}))).toBe(null);
});
it("limits visible fields, safely escapes names and forbids unsupported files",()=>{
 expect(content({ja:{title:"Title",summary:"",detail:"",broker:"not for clients"}},"zh")).toEqual({title:"Title",summary:"",detail:""});
 expect(escape("<&")).toBe("&lt;&amp;");
 expect(safeMime("image/svg+xml",Buffer.from("<svg/>"))).toBe(false);
 expect(safeMime("application/pdf",Buffer.from("<html>"))).toBe(false);
 expect(safeMime("application/pdf",Buffer.from("%PDF-1.4"))).toBe(true);
 expect(price(null,"ja","upper_two_hundred_oku")).toBe("参考価格：200億円台後半");
 expect(price("5500000000","ja")).toBe("55億円");expect(price("8036000000","zh")).toBe("80.36亿日元");
});
it("does not grant script execution or allow caching",()=>{
 expect(headers["Content-Security-Policy"]).toContain("script-src 'none'");
 expect(headers["Cache-Control"]).toContain("no-store");expect(headers["Referrer-Policy"]).toBe("no-referrer");
});
