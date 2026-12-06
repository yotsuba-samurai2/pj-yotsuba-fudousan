"use client";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { getAccessToken } from "@/lib/admin-api";
import { getSupabaseClient } from "@/lib/supabase/client";

type Item={id:string;title:string;published:boolean;ownerOnly?:boolean};
type Result={url:string;starts:string;expires:string};
type LinkRow={id:string;email:string;items:string[];starts:string;expires:string;state:"stopped"|"expired"|"scheduled"|"active"};
type HistoryRow={id:string;member:string;event:"page_view"|"item_view";item:string|null;time:string};
type Snapshot={items:Item[];candidates:string[];main?:{current:string|null;next:string|null};links:LinkRow[];history:HistoryRow[];next:string|null};
const statusText={active:"有効",scheduled:"予約済",expired:"期限切れ",stopped:"停止"};
const jst=(s:string)=>new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",dateStyle:"medium",timeStyle:"short",hourCycle:"h23"}).format(new Date(s));
const box="w-full rounded border p-2 text-sm";
const section="space-y-4 rounded-lg border border-border bg-surface p-4 sm:p-6";

export default function AnnexAdmin(){
 const [snapshot,setSnapshot]=useState<Snapshot|null>(null),[feedback,setFeedback]=useState("確認中…");
 const [busy,setBusy]=useState(false),[email,setEmail]=useState(""),[result,setResult]=useState<Result|null>(null);
 const current=useRef(0), sending=useRef(false),authVersion=useRef(0),latestFilter=useRef("");
 const load=useCallback(async(query="",append=false)=>{
  const generation=++current.current;
  try{
   const token=await getAccessToken();if(!token)throw Error();
   const r=await fetch("/api/admin/club-private"+(query?"?"+query:""),{cache:"no-store",headers:{Authorization:"Bearer "+token}});
   if(!r.ok)throw Error();
   const v=await r.json() as Snapshot;
   if(generation!==current.current)return;
   setSnapshot(prev=>({...v,history:append&&prev?[...prev.history,...v.history.filter(row=>!prev.history.some(x=>x.id===row.id))]:v.history}));
   setFeedback(prev=>prev==="確認中…"?"":prev);
  }catch{if(generation===current.current){setSnapshot(null);setResult(null);setFeedback("別館管理を表示できません。管理アカウントでログインして再読み込みしてください。");}}
 },[]);
 useEffect(()=>{
  let alive=true;
  const sub=getSupabaseClient().auth.onAuthStateChange(event=>{
   if(event!=="SIGNED_IN"&&event!=="SIGNED_OUT"&&event!=="USER_UPDATED")return;
   ++authVersion.current;++current.current;setResult(null);setSnapshot(null);setEmail("");
   void Promise.resolve().then(()=>{if(alive)void load();});
  });
  void load();return()=>{alive=false;++current.current;++authVersion.current;sub.data.subscription.unsubscribe();};
 },[load]);
 const titleOf=(id:string)=>snapshot?.items.find(x=>x.id===id)?.title??"掲載終了・物件不明";
 async function request(email:string,action:"issue"|"revoke",month="current",lang="ja",items:string[]=[]){
  if(sending.current)return;
  const titles=items.map(titleOf).join("、");
  if(action==="issue"&&!items.length){setFeedback("ご案内する物件を選択してください。");return;}
  const question=action==="revoke"?"この方の別館の有効・予約済みリンクをすべて停止します。本館には影響しません。":
    (month==="next"?"翌月分を予約します。今月分は維持します。":"今月末までのリンクを発行します。同月に発行済みのリンクは無効になります。")+"\n対象物件："+titles;
  if(!window.confirm(email+"\n"+question))return;
  sending.current=true;setBusy(true);setResult(null);const version=authVersion.current;
  try{
   const token=await getAccessToken();if(!token)throw Error();
   const body=new URLSearchParams({email,action,month,lang});
   for(const it of items)body.append("item",it);
   const r=await fetch("/api/admin/club-private",{method:"POST",cache:"no-store",headers:{Authorization:"Bearer "+token},body});
   const v=await r.json();
   if(version!==authVersion.current)return;
   if(v.code==="not_registered"){setFeedback("先に本館へこのメールアドレスを登録してください。");return;}
   if(!r.ok)throw Error();
   if(action==="issue"){setResult({url:v.url,starts:v.starts,expires:v.expires});setFeedback("専用リンクを発行しました。メールは送信していません。");}
   else setFeedback("別館へのリンクを停止しました。本館の登録はそのままです。");
   await load(latestFilter.current);
  }catch{if(version===authVersion.current)setFeedback("処理結果を確認できませんでした。一覧を確認してからやり直してください。");}
  finally{sending.current=false;setBusy(false);}
 }
 function issue(e:FormEvent<HTMLFormElement>){
  e.preventDefault();const f=new FormData(e.currentTarget);
  void request(email,"issue",String(f.get("month")),String(f.get("lang")),f.getAll("item").map(String));
 }
 function filter(e:FormEvent<HTMLFormElement>){
  e.preventDefault();const q=new URLSearchParams();
  for(const [key,value] of new FormData(e.currentTarget))if(String(value).trim())q.set(key,String(value).trim());
  latestFilter.current=q.toString();void load(latestFilter.current);
 }
 const next=()=>{if(!snapshot?.next)return;const q=new URLSearchParams(latestFilter.current);q.set("before",snapshot.next);void load(q.toString(),true);};
 return <div className="mx-auto max-w-6xl space-y-5 p-3 sm:p-6">
  <header className="rounded-xl bg-[#461e2b] p-5 text-white"><p className="text-sm text-amber-100">所有者専用</p><h1 className="text-2xl font-bold">四葉倶楽部・別館管理</h1>
  <p className="mt-2 text-sm">共通の登録メールを使い、別館の閲覧履歴と専用リンクを別々に管理します。</p></header>
  <nav aria-label="別館管理ページ内" className="flex flex-wrap gap-4 text-sm underline"><a href="#annex-members">登録メール・発行</a><a href="#annex-history">別館の閲覧履歴</a></nav>
  <p role="status" className="text-sm">{feedback}</p>
  {snapshot&&<>
   <section className={section}><h2 className="text-lg font-semibold">本館の月替わりURL</h2>
    <p className="text-sm">新しいURLは日本時間の毎月1日 0:00から有効になります。ご案内は手動で行います。</p>
    {snapshot.main?.current&&<label>今月の本館URL<input readOnly value={snapshot.main.current} onFocus={e=>e.currentTarget.select()} className={box}/></label>}
    {snapshot.main?.next&&<label>翌月の本館URL<input readOnly value={snapshot.main.next} onFocus={e=>e.currentTarget.select()} className={box}/></label>}
   </section>
   <section id="annex-members" className={section}><h2 className="text-lg font-semibold">登録メール・専用リンク</h2>
    <p className="text-sm">本館の登録済みメールのみ利用できます。候補に表示されない登録済みアドレスは手入力できます。リンクは手動でお渡しし、メールは自動送信されません。</p>
    <form className="grid gap-4" onSubmit={issue}>
     <label>登録メールアドレス<input type="email" value={email} onChange={e=>{setResult(null);setEmail(e.target.value);}} list="annex-candidates" required maxLength={254} className={box}/></label>
     <datalist id="annex-candidates">{snapshot.candidates.map(e=><option key={e} value={e}/>)}</datalist>
     <div className="grid gap-4 sm:grid-cols-2">
      <label>有効期間（日本時間）<select name="month" className={box}><option value="current">今月分（今月末まで）</option><option value="next">翌月分（翌月1日0:00から）</option></select></label>
      <label>入口の言語<select name="lang" className={box}><option value="ja">日本語</option><option value="en">English</option><option value="zh">简体中文</option><option value="zh-tw">繁體中文</option></select></label>
     </div>
     <fieldset className="grid gap-2 sm:grid-cols-2"><legend className="mb-2">ご案内する物件（複数選択可）</legend>
      <button type="button" className="rounded border p-1 text-sm"
       onClick={e=>e.currentTarget.closest("fieldset")?.querySelectorAll<HTMLInputElement>('input[name="item"]:not([data-owner-only])').forEach(i=>{i.checked=true;})}>すべて選択（浦松さん限定を除く）</button>
      {snapshot.items.filter(r=>r.published).map(r=><label key={r.id}><input type="checkbox" name="item" value={r.id} data-owner-only={r.ownerOnly?true:undefined}/> {r.title}{r.ownerOnly?"（浦松さんのみ）":""}</label>)}
     </fieldset>
     <button disabled={busy} className="rounded bg-[#461e2b] p-2 font-medium text-white disabled:opacity-50">{busy?"処理中…":"内容を確認して発行"}</button>
    </form>
    {result&&<section className="space-y-2 rounded border p-3"><label>発行した専用リンク（この画面にのみ表示）<input readOnly value={result.url} onFocus={e=>e.currentTarget.select()} className={box}/></label>
    <p className="text-sm">有効期間：{jst(result.starts)} 〜 {jst(result.expires)} の直前（日本時間）</p>
    <button type="button" className="rounded border p-2" onClick={async()=>{try{await navigator.clipboard.writeText(result.url);setFeedback("専用リンクをコピーしました。");}catch{setFeedback("リンク欄を選択し、手動でコピーしてください。");}}}>専用リンクをコピー</button></section>}
    <h3 className="font-semibold">発行・予約済みの一覧</h3>
    {!snapshot.links.length?<p className="text-sm">暦月方式の発行記録はありません。</p>:
    <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-left text-sm"><thead><tr><th>登録メール／招待ID</th><th>状態</th><th>期限（日本時間）</th><th>対象物件</th><th>操作</th></tr></thead>
    <tbody>{snapshot.links.map(r=><tr key={r.id+":"+r.starts} className="border-t"><td className="p-2">{r.email}<br/><span className="text-xs">{r.id}</span></td><td>{statusText[r.state]}</td><td>{jst(r.expires)} の直前</td><td>{r.items.map(titleOf).join("、")}</td><td>
    {(r.state==="active"||r.state==="scheduled")&&<button type="button" disabled={busy} className="rounded border p-1" onClick={()=>void request(r.email,"revoke")}>別館のみ停止</button>}
    </td></tr>)}</tbody></table></div>}
   </section>
   <section id="annex-history" className={section}><h2 className="text-lg font-semibold">別館の閲覧履歴</h2>
    <p className="text-sm">認証済みの別館閲覧を90日分表示します。本館の閲覧と所有者ご自身の操作は含めません。別館と判別できない過去の記録は取り込みません。</p>
    <form onSubmit={filter} className="grid gap-3 sm:grid-cols-2">
     <label>開始日（日本）<input type="date" name="from" className={box}/></label><label>終了日（日本）<input type="date" name="to" className={box}/></label>
     <label>招待ID<input name="member" maxLength={12} pattern="[a-f0-9]{12}" className={box}/></label>
     <label>対象物件<select name="item" className={box}><option value="">すべて</option>{snapshot.items.map(i=><option value={i.id} key={i.id}>{i.title}</option>)}</select></label>
     <button className="rounded border p-2">履歴を検索</button>
    </form>
    {snapshot.history.length?<div className="overflow-x-auto"><table className="w-full min-w-[520px] text-left text-sm"><thead><tr><th>日時（日本時間）</th><th>招待ID</th><th>操作</th><th>物件</th></tr></thead>
    <tbody>{snapshot.history.map(r=><tr key={r.id} className="border-t"><td className="p-2">{jst(r.time)}</td><td>{r.member}</td><td>{r.event==="item_view"?"物件詳細":"別館一覧"}</td><td>{r.item?titleOf(r.item):"ー"}</td></tr>)}</tbody></table></div>:<p className="text-sm">条件に合う別館の閲覧記録はありません。</p>}
    {snapshot.next&&<button type="button" className="rounded border p-2" onClick={next}>過去の記録をさらに表示</button>}
   </section>
  </>}
 </div>;
}
