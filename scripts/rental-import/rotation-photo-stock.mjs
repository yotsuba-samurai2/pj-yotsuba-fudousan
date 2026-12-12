// Local-only preparation from the existing approved stock. No requests, uploads or writes
// to the stock. A shortlist is not permission to publish or evidence of proximity.
import { createHash } from "node:crypto";
import { readFile, mkdir, realpath, writeFile } from "node:fs/promises";
import { basename, extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const token=/^[a-zA-Z0-9_-]{1,100}$/;
const sha=(bytes)=>createHash("sha256").update(bytes).digest("hex");
const normalize=(v)=>String(v??"").normalize("NFKC").trim().replace(/駅$/,"");
const isHttps=(v)=>{try{const u=new URL(v);return u.protocol==="https:"&&!u.username&&!u.password;}catch{return false;}};
function purpose(facility) {
  if (/スーパー|マルエツ|サミット|ライフ|まいばす|コンビニ|商店|supermarket/i.test(facility)) return 0;
  if (/駅|station|医院|病院|クリニック|hospital|薬局/i.test(facility)) return 1;
  if (/公園|park|garden|学校|school|保育|図書館/i.test(facility)) return 2;
  return 3;
}
export function shortlistPhotos(rows,station) {
  const key=normalize(station);
  if(!key) throw new Error("駅名を指定してください。");
  const seen=new Set();
  return rows.filter(r=>{
    if(normalize(r.station)!==key || !token.test(r.photo_id??"") || seen.has(r.photo_id)
      || !r.facility || !r.author || !r.license || !isHttps(r.source_url) || !isHttps(r.license_url)
      || !/^CC(?:0|(?:[ -]BY(?:[ -]SA)?)[ -]+[234]\.\d(?: jp)?)$/.test(r.license)
      || !r.status?.startsWith("candidate_") || r.photo_content_review_status!=="confirmed_by_user" || r.incidental_content_review_status!=="approved_by_user"
      || !/^[a-f0-9]{64}$/i.test(r.sha256??"")) return false;
    seen.add(r.photo_id); return true;
  }).sort((a,b)=>purpose(a.facility)-purpose(b.facility) || String(b.shot_date??"").localeCompare(String(a.shot_date??"")) || a.photo_id.localeCompare(b.photo_id));
}
function sourceShort(v) { return v.replace(/^https:\/\//,""); }
export function photoManifest(rows,proof) {
  if(!Array.isArray(proof) || !proof.length) throw new Error("同じ住戸に割り当てる周辺写真の確認記録を指定してください。");
  const byId=new Map(rows.map(r=>[r.photo_id,r]));
  const ids=new Set();
  return proof.map(p=>{
    const r=byId.get(p?.photoId);
    if(!r || ids.has(p.photoId)) throw new Error("候補外または重複する周辺写真IDがあります。");
    ids.add(p.photoId);
    if(p.currentFacilityConfirmed!==true || !Number.isInteger(p.walkingDistanceM) || p.walkingDistanceM<=0 || p.walkingDistanceM>3000 || !isHttps(p.distanceEvidence))
      throw new Error(`${p.photoId}: 物件からの道路距離と施設の現況を確認してください。`);
    const credit=[r.facility,r.author,r.license,sourceShort(r.license_url),sourceShort(r.source_url)].join("、");
    // Do not silently truncate required credit. The applicable medium must support attribution.
    const district=/^(?:文京区|北区)$/.test(r.author) && /openphoto/.test(r.photo_id);
    const districtText=`${r.facility}、${r.author}、クリエイティブ・コモンズ・ライセンス表示 4.0 国際（creativecommons.org/licenses/by/4.0/deed.ja）`;
    const atbbCaption=district?districtText:credit;
    return {photoId:r.photo_id,facility:r.facility,category:"周辺環境",distanceM:p.walkingDistanceM,distanceEvidence:p.distanceEvidence,
      author:r.author,license:r.license,licenseUrl:r.license_url,sourceUrl:r.source_url,caption:credit,
      atbbCaption:[...atbbCaption].length<=100 ? atbbCaption : null,shotDate:r.shot_date||null};
  });
}
async function main(args) {
  const o=Object.fromEntries(args.map(x=>{const at=x.indexOf("="); return [x.slice(0,at),x.slice(at+1)];}));
  if(!o["--stock"] || !o["--station"]) throw new Error("使い方: --stock=/path/stock_ok.json --station=茗荷谷 [--proof=/path/proof.json --root=/path/assets --out=/new/private/dir]");
  const rows=shortlistPhotos(JSON.parse(await readFile(o["--stock"],"utf8")),o["--station"]);
  if(!o["--proof"]) {
    console.log(JSON.stringify({station:o["--station"],use:"候補のみ、まだ掲載しない",photos:rows.map(r=>({photoId:r.photo_id,facility:r.facility,author:r.author,license:r.license,sourceUrl:r.source_url,shotDate:r.shot_date||null}))},null,2));
    return;
  }
  if(!o["--out"] || !o["--root"]) throw new Error("--root と未作成の --out を指定してください。");
  const selected=photoManifest(rows,JSON.parse(await readFile(o["--proof"],"utf8")));
  const stockRoot=await realpath(o["--root"]);
  const ready=[], skipped=[];
  for(const m of selected) {
    if(!m.atbbCaption) { skipped.push({photoId:m.photoId,reason:"ATBBの欄で必要なクレジットを表示できない"}); continue; }
    const stock=rows.find(r=>r.photo_id===m.photoId);
    const real=await realpath(stock.path);
    const sub=relative(stockRoot,real);
    const ext=extname(real).toLowerCase();
    if(!sub || sub.startsWith("..") || sub.split("/")[0]!==m.photoId || ![".jpg",".jpeg",".png",".webp"].includes(ext)) throw new Error("写真の保存場所が台帳と一致しません。");
    const bytes=await readFile(real);
    if(sha(bytes)!==stock.sha256.toLowerCase()) throw new Error(`${m.photoId}: 台帳と画像が一致しません。`);
    ready.push({file:basename(m.photoId+ext),bytes,item:m});
  }
  await mkdir(o["--out"],{recursive:false});
  for(const r of ready) await writeFile(join(o["--out"],r.file),r.bytes,{flag:"wx"});
  console.log(JSON.stringify({photos:ready.map(r=>({...r.item,file:r.file})),skipped},null,2));
}
if(process.argv[1] && fileURLToPath(import.meta.url)===process.argv[1]) main(process.argv.slice(2)).catch(e=>{console.error(e.message);process.exitCode=1;});
