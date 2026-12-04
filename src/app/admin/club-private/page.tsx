"use client";
import { useEffect, useState, type FormEvent } from "react";
import { getAccessToken } from "@/lib/admin-api";
import { getSupabaseClient } from "@/lib/supabase/client";
type Item={id:string;title:string;published:boolean};
type Result={url:string;expires:string};
export default function PrivateGrantConsole(){
 const [rows,setRows]=useState<Item[]>([]),[message,setMessage]=useState("確認中…"),[pending,setPending]=useState(false);
 const [result,setResult]=useState<Result|null>(null);
 useEffect(()=>{
  let disposed=false,generation=0;
  async function load(){const n=++generation;setRows([]);setResult(null);try{
   const token=await getAccessToken();if(!token)throw Error();
   const r=await fetch("/api/admin/club-private",{cache:"no-store",headers:{Authorization:"Bearer "+token}});
   if(!r.ok)throw Error();
   const data=await r.json() as {items:Item[]};
   if(!disposed&&n===generation){setRows(data.items);setMessage(data.items.length?"":"登録済み物件はありません。");}
  }catch{if(!disposed&&n===generation)setMessage("浦松さんの管理アカウントでログインしてください。");}}
  const sub=getSupabaseClient().auth.onAuthStateChange(()=>{if(!disposed)void Promise.resolve().then(load);});
  void load();return()=>{disposed=true;sub.data.subscription.unsubscribe();};
 },[]);
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(pending)return;
  const f=new FormData(e.currentTarget),action=String(f.get("action")),items=f.getAll("item").map(String),email=String(f.get("email"));
  const validity=String(f.get("validity")??"weekly");
  if(action==="issue"&&!items.length){setMessage("ご案内する物件を選択してください。");return;}
  const title=rows.filter(x=>items.includes(x.id)).map(x=>x.title).join("、");
  if(!window.confirm(email+"\n"+(action==="issue"?title+"\n"+(validity==="monthly"?"30日間":"7日間")+"の専用リンクを発行します。以前のリンクは無効になります。":"専用リンクを無効にします。")))return;
  setResult(null);setPending(true);
  try{
   const token=await getAccessToken();if(!token)throw Error();
   const body=new URLSearchParams({email,action,validity,lang:String(f.get("lang")??"ja")});
   for(const id of items)body.append("item",id);
   const r=await fetch("/api/admin/club-private",{method:"POST",cache:"no-store",headers:{Authorization:"Bearer "+token},body});
   const v=await r.json();
   if(v.code==="not_registered"){setMessage("先に通常の四葉倶楽部にこのメールアドレスを登録してください。");return;}
   if(!r.ok)throw Error();
   if(action==="issue"){setResult({url:v.url,expires:v.expires});setMessage("専用リンクを発行しました。メールは送信していません。");}
   else setMessage("専用リンクを停止しました。");
  }catch{setMessage("変更を確認できませんでした。対象の登録と物件の掲載状況をご確認ください。");}
  finally{setPending(false);}
 }
 return <section className="mx-auto max-w-2xl space-y-4 p-6"><h1 className="text-2xl font-bold">四葉倶楽部｜個別展示室</h1>
 <p>売主側の開示条件に従い、通常の四葉倶楽部に登録済みの方に、選んだ物件だけをご案内します。再発行すると、その方の旧URLは無効になります。</p>
 <p>発行したリンクはこの画面にのみ表示します。メールは自動送信されません。</p>
 <p role="status">{message}</p>{rows.length>0&&<form className="grid gap-4" onSubmit={submit}>
 <label>登録メールアドレス<input name="email" type="email" required maxLength={254} className="w-full rounded border p-2"/></label>
 <label>操作<select name="action" className="w-full rounded border p-2"><option value="issue">専用リンクを発行</option><option value="revoke">この方のリンクを停止</option></select></label>
 <label>有効期間<select name="validity" className="w-full rounded border p-2"><option value="weekly">7日間</option><option value="monthly">30日間（月次更新用）</option></select></label>
 <label>入口の言語<select name="lang" className="w-full rounded border p-2"><option value="ja">日本語</option><option value="en">English</option><option value="zh">简体中文</option><option value="zh-tw">繁體中文</option></select></label>
 <fieldset className="grid gap-2"><legend>ご案内する物件（複数選択可。停止時は選択不要）</legend>{rows.filter(r=>r.published).map(r=><label key={r.id}><input type="checkbox" name="item" value={r.id}/> {r.title}</label>)}</fieldset>
 <button disabled={pending} className="rounded border p-2">{pending?"処理中…":"内容を確認"}</button></form>}
 {result&&<section className="space-y-2 rounded border p-3"><label>お客様に渡す専用リンク<input readOnly value={result.url} onFocus={e=>e.currentTarget.select()} className="w-full rounded border p-2"/></label><p>有効期限：{new Date(result.expires).toLocaleString("ja-JP",{timeZone:"Asia/Tokyo"})}（日本時間）</p><button type="button" className="rounded border p-2" onClick={async()=>{try{await navigator.clipboard.writeText(result.url);setMessage("専用リンクをコピーしました。");}catch{setMessage("リンク欄を選択し、手動でコピーしてください。");}}}>専用リンクをコピー</button></section>}
 </section>;
}
