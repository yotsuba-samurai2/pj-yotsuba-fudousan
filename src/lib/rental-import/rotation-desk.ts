import type { AdminProperty } from "../property-shared";
import { propertyMaintenanceQueue } from "../property-sync/maintenance-queue";
import { buildRecheckQueue } from "./recheck-queue";

const DAY = 86_400_000;
const MAX_ROWS = 500;
const MAX_LENGTH = 250_000;
const HEADER = ["物件番号", "建物名", "所在地", "号室", "更新期限", "送信状態", "一般公開"];
const enumValue = <T extends string>(value: string, allowed: readonly T[]) => allowed.find(item=>item===value);
const obj = (v: unknown): Record<string, unknown> => v && typeof v==="object" && !Array.isArray(v) ? v as Record<string,unknown> : {};
const str = (v: unknown) => typeof v==="string" ? v.trim() : "";
const norm = (v:string) => v.normalize("NFKC").trim().toLowerCase().replace(/\s+/g,"");
const unitNorm = (v:string) => norm(v).replace(/号室$/,"").replace(/^0+(?=\d+$)/,"");
const addressNorm = (v:string) => norm(v).replace(/[‐‑‒–—−]/g,"-").replace(/(\d+)丁目(?=\d)/g,"$1-").replace(/(\d+)番(?:地)?(?=\d)/g,"$1-").replace(/(\d+)号$/,"$1").replace(/(\d+)番地?$/,"$1");
const buildingNorm = (v:string) => norm(v);
export function rotationIdentity(building:string,address:string,unit:string):string|null {
  const b=buildingNorm(building), a=addressNorm(address), u=unitNorm(unit);
  // No broadening to building-only, approximate address or another floor/unit.
  if (!b || /^(?:不明|未確認|非公開|-)$/.test(b) || /(?:非公開|不明|未確認|付近|周辺)/.test(a) || !/[市区町村]/.test(a) || !/\d+-\d+/.test(a) || !/^[a-z]*\d+[a-z]?$/.test(u)) return null;
  return JSON.stringify([b,a,u]);
}

export type AtbbRow = {
  id:string; building:string; address:string; unit:string;
  expiry:"期限切れ"|"期限内"|"不明";
  transmission:"送信済み"|"未送信"|"送信対象外"|"不明";
  publicView:"公開中"|"公開停止"|"不明";
};
export type Snapshot = {checkedAt:string; rows:AtbbRow[]};
export const ATBB_EXAMPLE = HEADER.join("\t")+"\n12345678\tテストハイツ\t東京都文京区大塚1-2-3\t0201\t期限切れ\t送信済み\t不明";
export function parseAtbbSnapshot(text:string, checkedAt:Date):Snapshot {
  if (text.length > MAX_LENGTH) throw new Error("ATBB一覧は25万文字以内で取り込んでください。");
  const lines=text.replace(/^\uFEFF/,"").split(/\r?\n/).filter(l=>l.trim());
  if (lines[0]?.split("\t").map(x=>x.trim()).join("\t")!==HEADER.join("\t")) throw new Error("見出しを含め、例の7列をタブ区切りで貼り付けてください。");
  if (lines.length<2 || lines.length>MAX_ROWS+1) throw new Error("一覧は1〜500行で取り込んでください。");
  const ids=new Set<string>();
  const rows=lines.slice(1).map((line,i)=>{
    const [id0,building,address,unit,e,t,p,...extra]=line.split("\t").map(x=>x.trim());
    const id=id0?.normalize("NFKC");
    const expiry=enumValue(e,["期限切れ","期限内","不明"] as const);
    const transmission=enumValue(t,["送信済み","未送信","送信対象外","不明"] as const);
    const publicView=enumValue(p,["公開中","公開停止","不明"] as const);
    if (!/^[\dA-Za-z-]{4,40}$/.test(id??"") || !building || !address || !unit || [building,address,unit].some(v=>v.length>200) || !expiry || !transmission || !publicView || extra.length)
      throw new Error(`${i+2}行目の形式が不正です。未確認欄は「不明」と入力してください。`);
    if(ids.has(id)) throw new Error(`${i+2}行目の物件番号が重複しています。`);
    ids.add(id);
    return {id,building,address,unit,expiry,transmission,publicView};
  });
  if(!Number.isFinite(checkedAt.getTime())) throw new Error("ATBBの確認日時が不正です。");
  return {checkedAt:checkedAt.toISOString(),rows};
}

export type DeskRow = {
  key:string; title:string; property?:AdminProperty; atbb?:AtbbRow; sourceUrl?:string;
  match:"matched"|"yotsuba"|"atbb"|"ambiguous"; reasons:string[]; priority:number; revision:string;
};
type Prepared = {p:AdminProperty; key:string|null; link?:string; flags:string[]};
export type WorkMark = "確認中"|"今日は保留"|"現状を読戻し済み";
export type Checkpoint = {version:1; snapshot:Snapshot|null; candidates?:Candidate[]; progress:Record<string,{mark:WorkMark; revision:string}>};

function sourceFor(p:AdminProperty) { return obj(obj(obj(p.internal).rentalImport).source); }
function index<T>(items: readonly T[], keyFor:(item:T)=>string|null) {
  const found=new Map<string,T[]>();
  for(const item of items) { const key=keyFor(item); if(key) found.set(key,[...(found.get(key)??[]),item]); }
  return found;
}
function atbbFlags(a:AtbbRow|undefined,fresh:boolean) {
  if(!a) return [];
  if(!fresh) return ["ATBB照合データを再取得"];
  return [
    ...(a.publicView==="公開停止" ? ["ATBBの公開停止理由を確認"] : []),
    ...(a.expiry==="期限切れ" ? ["ATBBの情報更新期限切れ"] : []),
    ...(a.transmission==="送信対象外" ? ["ATBBの送信対象外を確認"] : []),
    ...(a.publicView==="不明" ? ["ATBBの一般公開状態が未確認"] : []),
  ];
}
export function snapshotFresh(snapshot:Snapshot|null,now:Date) {
  if(!snapshot) return false;
  const age=now.getTime()-Date.parse(snapshot.checkedAt);
  return age>=0 && age<DAY;
}

export function buildRotationDesk(properties:AdminProperty[], snapshot:Snapshot|null, now:Date):DeskRow[] {
  const rentals=properties.filter(p=>p.dealType==="rental" && /^[a-z0-9][a-z0-9-]{0,159}$/.test(p.slug));
  const due=new Map(propertyMaintenanceQueue(rentals,now).map(x=>[x.id,x.reasons]));
  const label={availability_due:"四葉の募集確認期限",update_due:"四葉の情報更新予定日",stale:"四葉の更新から7日超"};
  const reviews=new Map(buildRecheckQueue(rentals.map(p=>({slug:p.slug,status:p.status,evidence:obj(p.internal).rentalImport,property:p})), now).map(r=>[r.slug,r]));
  const prepared:Prepared[]=rentals.map(p=>{
    const s=sourceFor(p);
    const key=addressNorm(str(s.address))===addressNorm(p.locationText) ? rotationIdentity(str(s.building),str(s.address),str(s.unit)) : null;
    const q=reviews.get(p.slug);
    const roomId=str(s.roomId);
    const link=key && s.provider==="itandi" && /^\d{1,20}$/.test(roomId) ? `https://itandibb.com/rent_rooms/${roomId}` : key ? q?.sourceUrl??undefined : undefined;
    const flags=(due.get(p.id)??[]).map(x=>label[x]);
    if (q?.promotionEnds.length) flags.unshift("四葉の特典期限："+q.promotionEnds.join("、"));
    return {p,key,link,flags};
  });
  const atbb=snapshot?.rows??[];
  const byY=index(prepared,x=>x.key);
  const byA=index(atbb,x=>rotationIdentity(x.building,x.address,x.unit));
  const matched=new Set<string>();
  const fresh=snapshotFresh(snapshot,now);
  const result:DeskRow[]=[];
  function make(y:Prepared|undefined,a:AtbbRow|undefined,match:DeskRow["match"]):DeskRow {
    const reasons=[...(y?.flags??[]),...atbbFlags(a,fresh)];
    if(match==="ambiguous") reasons.push("同一住戸の候補が複数。自動で結び付けません");
    else if (match==="atbb") reasons.push("四葉の自動照合で特定できません（未掲載とは限りません）");
    else if (match==="yotsuba") reasons.push(snapshot ? "ATBB入力分に一致なし（未掲載とは限りません）" : "ATBB未取得");
    if (y && !y.key) reasons.push("四葉側の建物・番地・号室の照合情報が不足");
    if (a && !rotationIdentity(a.building,a.address,a.unit)) reasons.push("ATBB側の建物・番地・号室の照合情報が不足");
    if (y && a && y.p.status==="closed" && a.publicView==="公開中" && fresh) reasons.unshift("四葉は募集終了・ATBBは公開中。媒体の状態差を確認");
    const priority=(fresh && a?.publicView==="公開停止") || (y?.p.status==="closed" && fresh && a?.publicView==="公開中") || y?.flags[0]?.startsWith("四葉の特典") ? 0
      : y?.flags.length || (fresh && (a?.expiry==="期限切れ" || a?.transmission==="送信対象外")) ? 1 : match!=="matched" || reasons.length ? 2 : 3;
    const key=y && a ? `pair:${y.p.slug}:${a.id}` : y ? `y:${y.p.slug}` : `a:${a!.id}`;
    // A checkpoint is invalidated by content/status changes, not by just reopening the page.
    const revision=JSON.stringify([y?.p.updatedAt??y?.p.infoUpdatedAt,y?.p.status,y?.p.title,y?.key,a?snapshot?.checkedAt:null,a?.expiry,a?.transmission,a?.publicView,fresh&&!!a,match,reasons]);
    return {key,title:y?.p.title??[a?.building,a?.unit].filter(Boolean).join(" "),property:y?.p,atbb:a,sourceUrl:y?.link,match,reasons,priority,revision};
  }
  for(const y of prepared) {
    const aa=y.key ? byA.get(y.key)??[] : [];
    const yy=y.key ? byY.get(y.key)??[] : [];
    if (aa.length===1 && yy.length===1) { matched.add(aa[0].id); result.push(make(y,aa[0],"matched")); }
    else if (y.p.status==="published") result.push(make(y,undefined,aa.length>0 || yy.length>1 ? "ambiguous" : "yotsuba"));
  }
  for(const a of atbb) if(!matched.has(a.id)) {
    const key=rotationIdentity(a.building,a.address,a.unit);
    result.push(make(undefined,a,key && ((byY.get(key)?.length??0)>0 || (byA.get(key)?.length??0)>1) ? "ambiguous" : "atbb"));
  }
  return result.sort((a,b)=>a.priority-b.priority
    || Number(!!b.property?.locationText.includes("文京区")||!!b.atbb?.address.includes("文京区"))-Number(!!a.property?.locationText.includes("文京区")||!!a.atbb?.address.includes("文京区"))
    || a.title.localeCompare(b.title,"ja") || a.key.localeCompare(b.key));
}
export function readRotationCheckpoint(raw:string,now:Date):Checkpoint {
  if(raw.length>750_000) throw new Error("再開ファイルが大きすぎます。");
  const data=obj(JSON.parse(raw));
  if(data.version!==1 || !("snapshot" in data)) throw new Error("対応する作業記録ではありません。");
  let snapshot:Snapshot|null=null;
  if(data.snapshot!==null) {
    const saved=obj(data.snapshot), checkedAt=new Date(str(saved.checkedAt));
    if(!Array.isArray(saved.rows) || saved.rows.length>MAX_ROWS || checkedAt>now) throw new Error("ATBB記録が不正です。");
    const lines=saved.rows.map(row=>{
      const r=obj(row);
      return [r.id,r.building,r.address,r.unit,r.expiry,r.transmission,r.publicView].map(v=>{
        const value=str(v);
        if(/[\r\n\t]/.test(value)) throw new Error("ATBB記録が不正です。");
        return value;
      }).join("\t");
    });
    snapshot=parseAtbbSnapshot([HEADER.join("\t"),...lines].join("\n"),checkedAt);
  }
  const progress:Checkpoint["progress"]=Object.create(null);
  for(const [key,value] of Object.entries(obj(data.progress)).slice(0,1500)) {
    if(!/^(?:pair|y|a):[\da-zA-Z:-]{1,208}$/.test(key)) continue;
    const f=obj(value), mark=enumValue(str(f.mark),["確認中","今日は保留","現状を読戻し済み"] as const);
    const revision=str(f.revision);
    if(mark && revision.length<=2200) progress[key]={mark,revision};
  }
  const candidates:Candidate[]=[], seen=new Set<string>();
  for(const item of Array.isArray(data.candidates) ? data.candidates.slice(0,MAX_ROWS) : []) {
    const c=obj(item), id=str(c.id), mark=enumValue(str(c.mark),["未確認","登録前チェックへ","後で確認","対象外"] as const);
    if(mark && /^\d{1,20}$/.test(id) && !seen.has(id)) { seen.add(id); candidates.push({id,mark}); }
  }
  return {version:1,snapshot,progress,candidates};
}

export type CandidateMark = "未確認"|"登録前チェックへ"|"後で確認"|"対象外";
export type Candidate = { id:string; mark:CandidateMark };
export function collectItandiCandidates(text:string,existing:Candidate[]=[]):Candidate[] {
  if(text.length>100_000) throw new Error("候補の入力が長すぎます。");
  const ids=text.trim().split(/\s+/).filter(Boolean).map(item=>{
    const entry=item.match(/^https:\/\/itandibb\.com\/rent_rooms\/(\d{1,20})\/?$/);
    if(!entry) throw new Error("ITANDI BBの部屋詳細URLだけを、1行に1件ずつ貼り付けてください。");
    return entry[1];
  });
  const result=new Map(existing.map(c=>[c.id,c]));
  for(const id of ids) if(!result.has(id)) result.set(id,{id,mark:"未確認"});
  if(result.size>MAX_ROWS) throw new Error("候補は500件まで保存できます。");
  return [...result.values()];
}

// Same-provider IDs can avoid duplicate research but never prove a cross-media match.
export function existingCandidates(properties:AdminProperty[]) {
  const rooms=new Map<string,AdminProperty[]>();
  for (const p of properties) {
    const source=sourceFor(p), id=str(source.roomId);
    if (p.dealType==="rental" && source.provider==="itandi" && /^\d{1,20}$/.test(id)) rooms.set(id,[...(rooms.get(id)??[]),p]);
  }
  return rooms;
}
