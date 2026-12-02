import { execFile } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { expect, it } from "vitest";
import { opening } from "../view";

const chrome=process.env.PRIVATE_CLUB_TEST_CHROME;
it.skipIf(!chrome)("a cross-site click can redeem using the existing Strict and path-scoped ordinary session",async()=>{
 const base="/folia-aurea-123/private-room",proof="v".repeat(43);
 const observed:{getCookie?:string;postCookie?:string;origin?:string;referrer?:string;proof?:string}={};
 let site:string,other:string;
 const subject=createServer(async(req,res)=>{
  if(req.url==="/prime"){res.writeHead(302,{"Set-Cookie":"ordinary=fixture; HttpOnly; SameSite=Strict; Path=/folia-aurea-123",Location:other}).end();return;}
  if(req.method==="POST"&&req.url===base+"/redeem"){
   let payload="";for await(const chunk of req)payload+=chunk;
   Object.assign(observed,{postCookie:req.headers.cookie,origin:req.headers.origin,referrer:req.headers.referer,proof:new URLSearchParams(payload).get("proof")});
   res.writeHead(200,{"Content-Type":"text/html"}).end("<p>fixture finished</p>");return;
  }
  if(req.url!==base+"/open"){res.writeHead(404).end();return;}
  observed.getCookie=req.headers.cookie;
  const view=opening("ja",base);
  res.writeHead(200,Object.fromEntries(view.headers.entries())).end(await view.text());
 });
 const outsider=createServer((_req,res)=>res.writeHead(200,{"Content-Type":"text/html"}).end('<script>location.assign("'+site+base+'/open#'+proof+'")</script>'));
 subject.listen(0,"127.0.0.1");outsider.listen(0,"localhost");await Promise.all([once(subject,"listening"),once(outsider,"listening")]);
 site="http://127.0.0.1:"+(subject.address() as AddressInfo).port;
 other="http://localhost:"+(outsider.address() as AddressInfo).port;
 const profile=await mkdtemp(join(tmpdir(),"private-club-browser-fixture-"));
 try{
  await promisify(execFile)(chrome!,["--headless=new","--no-first-run","--no-default-browser-check","--disable-background-networking","--disable-component-update","--disable-sync","--disable-extensions","--dump-dom","--virtual-time-budget=3200","--user-data-dir="+profile,site+"/prime"],{timeout:12000});
  expect(observed.getCookie).toBeUndefined();
  expect(observed.postCookie).toBe("ordinary=fixture");
  expect(observed.origin).toBe(site);expect(observed.referrer).not.toContain(proof);
  expect(observed.proof).toBe(proof);
 }finally{
  subject.close();subject.closeAllConnections();outsider.close();outsider.closeAllConnections();
  await rm(profile,{recursive:true,force:true});
 }
},24000);

