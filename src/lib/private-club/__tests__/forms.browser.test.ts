import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { once } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { expect, it } from "vitest";
import { confirmation, denied, detail, listing, login } from "../view";

const chrome = process.env.PRIVATE_CLUB_TEST_CHROME;
const run = promisify(execFile);
const proof = "x".repeat(43);
const submit = `(()=>{const email=document.querySelector('[type=email]');
 if(email)email.value='fixture@example.test';
 const button=document.querySelector('form button');if(!button.disabled)button.click();})();`;
const testScriptHash = createHash("sha256").update(submit).digest("base64");

it("retains the browser Origin only on the pages with a same-origin form",()=>{
 const pages=[login("ja"),confirmation("en"),listing("zh",[])];
 for(const page of pages){
  expect(page.headers.get("Referrer-Policy")).toBe("same-origin");
  expect(page.headers.get("Content-Security-Policy")).toContain("form-action 'self'");
 }
 for(const page of [denied("ja"),detail("ja",{title:"Fixture",summary:"",detail:"",price:"5500000000"},[])]){
  expect(page.headers.get("Referrer-Policy")).toBe("no-referrer");
 }
});

it.skipIf(!chrome)("submits the real login, confirmation, and logout forms with the exact Chrome Origin",async()=>{
 const observed:Array<{path:string;origin?:string;referrer?:string;body:string}>=[];
 const server=createServer(async(req,res)=>{
  const path=req.url??"";
  if(req.method==="POST"){
   const chunks:Buffer[]=[];for await(const chunk of req)chunks.push(chunk);
   observed.push({path,origin:req.headers.origin,referrer:req.headers.referer,body:Buffer.concat(chunks).toString("utf8")});
   res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"}).end("<p>Submitted</p>");
   return;
  }
  const page=path==="/confirm"?confirmation("ja"):path==="/logout"?listing("ja",[]):login("ja");
  const csp=page.headers.get("Content-Security-Policy")!.replace("; img-src",` 'sha256-${testScriptHash}'; img-src`);
  const served=(await page.text()).replace("</body>",`<script>${submit}</script></body>`);
  res.writeHead(200,{"Content-Type":"text/html; charset=utf-8","Content-Security-Policy":csp,
   "Referrer-Policy":path==="/legacy"?"no-referrer":page.headers.get("Referrer-Policy")!}).end(served);
 });
 server.listen(0,"127.0.0.1");await once(server,"listening");
 const origin="http://127.0.0.1:"+(server.address() as AddressInfo).port;
 const profile=await mkdtemp(join(tmpdir(),"club-chrome-test-"));
 try{
  for(const path of ["/legacy","/login","/confirm#"+proof,"/logout"]){
   await run(chrome!,["--headless=new","--no-first-run","--no-default-browser-check","--disable-background-networking",
    "--disable-component-update","--disable-sync","--disable-extensions","--dump-dom","--virtual-time-budget=1800",
    "--user-data-dir="+profile,origin+path],{timeout:10000});
  }
  expect(observed.map(({path,origin})=>({path,origin}))).toEqual([
   {path:"/club-private/request",origin:"null"},
   {path:"/club-private/request",origin},
   {path:"/club-private/redeem",origin},
   {path:"/club-private/logout",origin},
  ]);
  expect(new URLSearchParams(observed[2].body).get("proof")).toBe(proof);
  expect(observed[2].referrer).not.toContain(proof);
 }finally{
  server.close();server.closeAllConnections();
  await rm(profile,{recursive:true,force:true});
 }
},45000);
