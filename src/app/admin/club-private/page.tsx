"use client";
import { useEffect, useState, type FormEvent } from "react";
import { getAccessToken } from "@/lib/admin-api";
import { getSupabaseClient } from "@/lib/supabase/client";
type Item={id:string;title:string;published:boolean};
export default function PrivateGrantConsole(){
 const [rows,setRows]=useState<Item[]>([]),[message,setMessage]=useState("確認中…"),[pending,setPending]=useState(false);
 useEffect(()=>{
  let disposed=false,generation=0;
  async function load(){const n=++generation;setRows([]);try{
   const token=await getAccessToken();if(!token)throw Error();
   const r=await fetch("/api/admin/club-private",{cache:"no-store",headers:{Authorization:"Bearer "+token}});
   if(!r.ok)throw Error();
   const data=await r.json() as {items:Item[]};
   if(!disposed&&n===generation){setRows(data.items);setMessage(data.items.length?"":"登録済み物件はありません。");}
  }catch{if(!disposed&&n===generation)setMessage("浦松さんの確認済み管理アカウントでログインしてください。");}}
  const sub=getSupabaseClient().auth.onAuthStateChange(()=>{if(!disposed)void Promise.resolve().then(load);});
  void load();return()=>{disposed=true;sub.data.subscription.unsubscribe();};
 },[]);
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();if(pending)return;
  const f=new FormData(e.currentTarget),action=String(f.get("action")),item=String(f.get("item")),email=String(f.get("email"));
  const exp=String(f.get("expiry")??"");
  if(action==="grant"&&!exp){setMessage("閲覧期限を指定してください。");return;}
  const title=rows.find(x=>x.id===item)?.title??"";
  if(!window.confirm(`${email}\n${title}\n${action==="grant"?exp+"（日本時間）まで承認":"閲覧を停止"}しますか？`))return;
  setPending(true);try{const token=await getAccessToken();if(!token)throw Error();
   const r=await fetch("/api/admin/club-private",{method:"POST",cache:"no-store",headers:{Authorization:"Bearer "+token},
    body:new URLSearchParams({email,item,action,expires:action==="grant"?new Date(exp+":59+09:00").toISOString():""})});
   if(!r.ok)throw Error();setMessage(action==="grant"?"この物件の閲覧を承認しました。案内メールは送信していません。":"この物件の閲覧を停止しました。");
  }catch{setMessage("変更を確認できません。既存の承認と期限をご確認ください（新規設定は90日以内）。");}
  finally{setPending(false);}
 }
 return <section className="mx-auto max-w-2xl space-y-4 p-6"><h1 className="text-2xl font-bold">四葉倶楽部｜高額物件の個別開示</h1>
 <p>個別開示室の新規ログインは停止中です。通常会員のアクセスには影響しません。売主側の開示条件を確認し、メールアドレスと物件を一組ずつ承認します。</p>
 <p role="status">{message}</p>{rows.length>0&&<form className="grid gap-4" onSubmit={submit}>
 <label>物件 <select className="w-full rounded border p-2" name="item" required defaultValue=""><option value="" disabled>対象の物件を選択</option>
 {rows.map(r=><option key={r.id} value={r.id}>{r.title}{!r.published?"（未掲載）":""}</option>)}</select></label>
 <label>閲覧する方のメールアドレス<input name="email" type="email" required maxLength={254} className="w-full rounded border p-2"/></label>
 <label>操作<select name="action" className="w-full rounded border p-2"><option value="grant">承認または期限を更新</option><option value="revoke">この物件の閲覧を停止</option></select></label>
 <label>閲覧期限（日本時間・90日以内／停止時は不要）<input name="expiry" type="datetime-local" className="w-full rounded border p-2"/></label>
 <button disabled={pending} className="rounded border p-2">{pending?"処理中…":"内容を確認"}</button></form>}</section>;
}
