"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { getBukkenList } from "@/lib/admin-api";
import { getSupabaseClient } from "@/lib/supabase/client";
import type { AdminProperty } from "@/lib/property-shared";
import { ATBB_EXAMPLE, buildRotationDesk, collectItandiCandidates, existingCandidates, parseAtbbSnapshot, readRotationCheckpoint, snapshotFresh, type CandidateMark, type Checkpoint, type DeskRow, type WorkMark } from "@/lib/rental-import/rotation-desk";

const inputClass="rounded border border-border px-3 py-2";
const buttonClass=inputClass+" text-sm disabled:opacity-40";
const fmt=(value:string)=>new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",dateStyle:"short",timeStyle:"short"}).format(new Date(value));
const jstNow=()=>new Date(Date.now()+9*3600000).toISOString().slice(0,16);
const siteStatus={published:"公開設定",draft:"下書き",closed:"募集終了"};
const candidateMarks:CandidateMark[]=["未確認","登録前チェックへ","後で確認","対象外"];
const marks:WorkMark[]=["確認中","今日は保留","現状を読戻し済み"];
const matchLabels={matched:"同一住戸",ambiguous:"複数候補",atbb:"ATBB入力のみ",yotsuba:"四葉で確認"};

export default function RotationDesk() {
  const [operator,setOperator]=useState<string|null|undefined>(undefined);
  useEffect(()=>{
    const {data:{subscription}}=getSupabaseClient().auth.onAuthStateChange((_event,session)=>setOperator(session?.user.id??null));
    return ()=>subscription.unsubscribe();
  },[]);
  if(operator===undefined) return <p role="status" className="p-6">管理画面のログインを確認しています。</p>;
  if(operator===null) return <Link className="block p-6 underline" href="/admin/login">管理画面にログインしてください</Link>;
  return <Desk key={operator} operator={operator}/>;
}

function Desk({operator}:{operator:string}) {
  const stateKey="yotsuba-rental-rotation-desk-v1:"+operator;
  const [storageWarning,setStorageWarning]=useState(false);
  const [hydrated,setHydrated]=useState(false);
  const [canonical,setCanonical]=useState<{properties:AdminProperty[];checkedAt:string}|null>(null);
  const [checkpoint,setCheckpoint]=useState<Checkpoint>({version:1,snapshot:null,progress:{}});
  const [candidateText,setCandidateText]=useState("");
  const [showAllCandidates,setShowAllCandidates]=useState(false);
  const [input,setInput]=useState("");
  const [atbbTime,setAtbbTime]=useState("");
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(false);
  const [filter,setFilter]=useState<"queue"|"all"|"matched"|"held">("queue");
  const [search,setSearch]=useState("");
  useEffect(()=>{
    // Restore observations only. The four-leaf inventory must be read again.
    try {
      const saved=window.sessionStorage.getItem(stateKey);
      if(saved) setCheckpoint(readRotationCheckpoint(saved,new Date()));
    } catch {setStorageWarning(true);}
    setHydrated(true);
  },[stateKey]);
  useEffect(()=>{
    if(!hydrated) return;
    try {
      const saved=JSON.stringify(checkpoint);
      if(saved.length>750_000) throw new Error("checkpoint too large");
      window.sessionStorage.setItem(stateKey,saved);
    } catch {setStorageWarning(true);}
  },[checkpoint,hydrated,stateKey]);
  const [now,setNow]=useState(()=>new Date());
  useEffect(()=>{
    const timer=window.setInterval(()=>setNow(new Date()),60_000);
    return ()=>window.clearInterval(timer);
  },[]);
  const busyRef=useRef(false);
  const knownRooms=useMemo(()=>existingCandidates(canonical?.properties??[]),[canonical]);
  const candidates=checkpoint.candidates??[];
  const nextCandidates=candidates.filter(c=>c.mark==="未確認" && !knownRooms.has(c.id));
  const rows=useMemo(()=>canonical ? buildRotationDesk(canonical.properties,checkpoint.snapshot,now) : [],[canonical,checkpoint.snapshot,now]);
  const workMark=(row:DeskRow)=>checkpoint.progress[row.key]?.revision===row.revision ? checkpoint.progress[row.key].mark : "";
  const shown=rows.filter(row=>{
    const q=search.normalize("NFKC").toLowerCase().trim();
    const searchable=[row.title,row.property?.locationText,row.atbb?.address,row.atbb?.id,row.atbb?.unit].filter(Boolean).join(" ").normalize("NFKC").toLowerCase();
    return (!q || searchable.includes(q)) && (filter==="all" || (filter==="matched" && row.match==="matched") || (filter==="held" && workMark(row)==="今日は保留") || (filter==="queue" && row.priority<3 && !["現状を読戻し済み","今日は保留"].includes(workMark(row))));
  });
  function startTime() { const time=new Date(); setNow(time); return time; }
  async function refresh() {
    if(busyRef.current) return;
    busyRef.current=true; setBusy(true); setMessage(""); setCanonical(null);
    try {
      const properties=await getBukkenList();
      if (!Array.isArray(properties) || properties.some(p=>!p || typeof p.id!=="string" || typeof p.slug!=="string" || typeof p.locationText!=="string" || typeof p.infoUpdatedAt!=="string"))
        throw new Error("四葉の一覧形式が不正です");
      setCanonical({properties,checkedAt:startTime().toISOString()});
    } catch {setMessage("四葉の一覧を取得できません。管理画面のログインと通信を確認してください。掲載終了や0件とは扱いません。");}
    finally {busyRef.current=false; setBusy(false);}
  }
  function loadAtbb() {
    const time=startTime();
    try {
      if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(atbbTime)) throw new Error("ATBB画面を実際に確認した日本時間を入力してください。");
      const when=new Date(atbbTime+":00+09:00");
      if(when>time) throw new Error("ATBBの確認日時を未来に設定できません。");
      const snapshot=parseAtbbSnapshot(input,when);
      setCheckpoint(old=>({...old,snapshot})); setInput(""); setMessage("");
    } catch(e) { setMessage(e instanceof Error?e.message:"ATBB一覧を取り込めません。"); }
  }
  function downloadCheckpoint() {
    const data=JSON.stringify(checkpoint);
    if(data.length>750_000) {setMessage("作業記録が大きすぎます。ATBB一覧の件数を絞ってください。");return;}
    const url=URL.createObjectURL(new Blob([data],{type:"application/json"}));
    const a=document.createElement("a"); a.href=url; a.download="yotsuba-rotation-checkpoint-"+jstNow().slice(0,10)+".json"; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  const fresh=snapshotFresh(checkpoint.snapshot,now);
  return <main className="mx-auto max-w-6xl space-y-5 p-4 sm:p-6">
    <nav className="flex flex-wrap gap-4 text-sm text-primary">
      <Link className="underline" href="/admin/bukken">物件管理</Link>
      <Link className="underline" href="/admin/bukken/import">四葉の登録前チェック・掲載確認</Link>
    </nav>
    <header>
      <h1 className="text-2xl font-semibold">賃貸の物件入れ替えデスク</h1>
      <p className="mt-2 text-sm text-text-muted">四葉とATBBの状態を住戸ごとに並べ、期限や不一致のあるものから点検します。ITANDI BBを主な確認元にします。ここから掲載・停止・再送は行いません。</p>
    </header>
    <section className="rounded-xl border border-border bg-surface p-4">
      <h2 className="font-semibold">ITANDI BBから次の候補を集める</h2>
      <p className="mt-1 text-sm text-text-muted">部屋詳細URLだけで候補に追加できます。賃料・報酬・間取りなどの入力も、追加の承認も不要です。正規画面で募集と媒体・素材ごとの掲載可否が一度で確認できれば、別媒体での再照会は不要です。広告不可は「対象外」、要確認・条件不明は「後で確認」にして、個別照会で止まらず次を進めます。</p>
      <label className="mt-2 block text-sm">ITANDI BB 部屋詳細URL（1行に1件）
        <textarea className={inputClass+" mt-1 w-full font-mono"} value={candidateText} onChange={e=>setCandidateText(e.target.value)} rows={2} maxLength={100000} />
      </label>
      <button type="button" className={buttonClass} disabled={!candidateText.trim()} onClick={()=>{
        try {const result=collectItandiCandidates(candidateText,candidates);setCheckpoint(old=>({...old,candidates:result})); setCandidateText("");setMessage("");}
        catch(e){setMessage(e instanceof Error?e.message:"取り込みできません。");}
      }}>候補にまとめて追加</button>
      {candidates.length>0 && <div className="mt-3 text-sm">
        <p>候補 {candidates.length}件 ／ 次に確認 {nextCandidates.length}件 ／ 登録前チェックへ {candidates.filter(c=>c.mark==="登録前チェックへ"&&!knownRooms.has(c.id)).length}件 ／ 後で確認 {candidates.filter(c=>c.mark==="後で確認").length}件。</p>
        {!canonical && <p className="text-text-muted">既存登録との重複は、四葉の最新一覧を読み込むまで未確認です。</p>}
        <label className="my-2 block"><input type="checkbox" checked={showAllCandidates} onChange={e=>setShowAllCandidates(e.target.checked)} /> 既存登録・振り分け済みも表示</label>
        <ul className="max-h-72 divide-y divide-border overflow-auto">{(showAllCandidates?candidates:nextCandidates).map(c=><li key={c.id} className="flex flex-wrap items-center gap-3 py-2">
          <a className="text-primary underline" href={`https://itandibb.com/rent_rooms/${c.id}`} target="_blank" rel="noopener noreferrer">ITANDI BB {c.id}</a>
          {knownRooms.has(c.id) ? <span>四葉に同じITANDI番号あり（{knownRooms.get(c.id)?.map(p=>p.title+"："+siteStatus[p.status]).join("、")}）。新規扱いせず確認。</span>
            : <select className={inputClass+" py-1"} aria-label={`ITANDI ${c.id} の確認状況`} value={c.mark} onChange={e=>{
                const mark=candidateMarks.find(m=>m===e.target.value);
                if(mark)setCheckpoint(old=>({...old,candidates:old.candidates?.map(a=>a.id===c.id?{...a,mark}:a)}));
              }}>{candidateMarks.map(m=><option key={m}>{m}</option>)}</select>}
        </li>)}</ul>
        {canonical && candidates.some(c=>c.mark==="登録前チェックへ" && !knownRooms.has(c.id)) && <Link className="mt-2 inline-block text-primary underline" href="/admin/bukken/import">登録前チェック画面を開く</Link>}
      </div>}
    </section>
    <section className="rounded-xl border border-border bg-surface p-4">
      <h2 className="font-semibold">1．四葉の管理一覧を取得</h2>
      <button type="button" onClick={refresh} disabled={busy} className={buttonClass+" mt-2"}>{busy?"取得中…":"四葉の最新状態を読み込む"}</button>
      {canonical && <p className="mt-2 text-sm">取得：{fmt(canonical.checkedAt)}（日本時間）／ 四葉の公開設定：{canonical.properties.filter(p=>p.status==="published" && p.dealType==="rental").length}室。管理画面の設定であり、一般公開の実表示は別確認です。</p>}
    </section>
    <section className="rounded-xl border border-border bg-surface p-4">
      <h2 className="font-semibold">2．ATBBの確認結果をまとめて取り込む</h2>
      <p className="mt-1 text-sm text-text-muted">ATBBの公式画面で確認した賃貸を、下の例の7列に揃えて貼り付けます。時計・送信・一般公開は各欄を分け、不明は「不明」と記録。入力分は枠数や全掲載件数ではありません。</p>
      <details className="mt-2 text-sm"><summary>列の順番と入力例（タブ区切り）</summary><pre className="mt-2 overflow-auto rounded bg-surface-dim p-2">{ATBB_EXAMPLE}</pre></details>
      <label className="mt-2 block text-sm">ATBBの実際の確認日時（日本時間）
        <input type="datetime-local" max={jstNow()} value={atbbTime} onChange={e=>setAtbbTime(e.target.value)} className={inputClass+" ml-2"} />
      </label>
      <label className="mt-2 block text-sm">ATBBの一覧（見出しを含む）
        <textarea className={inputClass+" mt-1 w-full font-mono"} value={input} onChange={e=>setInput(e.target.value)} maxLength={250000} rows={3} />
      </label>
      <button type="button" disabled={!input.trim() || !atbbTime} onClick={loadAtbb} className={buttonClass}>ATBB一覧を取り込む</button>
      {checkpoint.snapshot && <p role="status" className="mt-2 text-sm">{fmt(checkpoint.snapshot.checkedAt)}（日本時間）に確認した入力 {checkpoint.snapshot.rows.length}件。{fresh?"":"古いATBB記録です。現状として扱わず、公式画面で再確認してください。"}</p>}
    </section>
    <section className="rounded-xl border border-border bg-surface p-4">
      <h2 className="font-semibold">3．確認・保留を記録して続きから再開</h2>
      <p className="mt-1 text-sm text-text-muted">保留した住戸は別枠に移します。同じタブでは再読み込み後も作業記録を復元します。タブを閉じる前に保存した作業ファイルで他の端末にも引き継げますが、新しい四葉一覧との照合が必要です。状態が変わった住戸のチェックは自動で外れます。ファイルは社内のみで保管してください。</p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <button type="button" onClick={downloadCheckpoint} className={buttonClass}>作業記録をダウンロード</button>
        <label className="text-sm">作業記録を読み込む <input type="file" accept=".json,application/json" aria-label="前回の作業記録" onChange={async(e)=>{
          const element=e.currentTarget,file=element.files?.[0]; element.value="";
          if(!file)return;
          try {if(file.size>750_000) throw new Error("作業記録が大きすぎます。");setCheckpoint(readRotationCheckpoint(await file.text(),startTime()));setMessage("");}
          catch {setMessage("作業記録を読み込めませんでした。対応する入れ替えデスクのJSONを選んでください。");}
        }} /></label>
      </div>
    </section>
    {storageWarning && <p role="status" className="text-sm text-amber-800">このタブの自動保存が使えません。作業記録をダウンロードして保管してください。</p>}
    {message && <p role="alert" className="text-sm text-red-700">{message}</p>}
    {canonical && <section className="space-y-3">
      <h2 className="font-semibold">住戸別の照合結果</h2>
      <p className="text-sm">入力分の一致 {rows.filter(r=>r.match==="matched").length}室 ／ 確認優先 {rows.filter(r=>r.priority===0).length}室 ／ 今日は保留 {rows.filter(r=>workMark(r)==="今日は保留").length}室{!fresh && " ／ ATBBの現状は未確認"}</p>
      <div className="flex flex-wrap gap-2">
        <label className="text-sm">表示範囲 <select className={inputClass} value={filter} onChange={e=>{startTime();setFilter(e.target.value as typeof filter);}}><option value="queue">次に確認する</option><option value="all">すべて</option><option value="matched">同一住戸のみ</option><option value="held">保留だけ</option></select></label>
        <label className="text-sm">検索 <input className={inputClass} placeholder="建物名・所在地・ATBB物件番号" value={search} onChange={e=>{startTime();setSearch(e.target.value);}} /></label>
      </div>
      {!shown.length && <p className="text-sm text-text-muted">表示条件に合う住戸はありません。未取り込みの媒体は未確認です。</p>}
      <ul className="grid gap-3 lg:grid-cols-2">{shown.map(row=><li key={row.key} className="rounded-xl border border-border bg-surface p-4 text-sm">
        <p className="font-semibold">{row.title} <span className="font-normal text-text-muted">／ {matchLabels[row.match]}</span></p>
        {row.property && <p className="mt-1">四葉：{siteStatus[row.property.status]} ／ {row.property.locationText}</p>}
        {row.atbb && <p className="mt-1">ATBB {row.atbb.id}（{fresh?"入力した確認結果":"当時の記録"}）：{row.atbb.expiry} ／ {row.atbb.transmission} ／ 一般公開 {row.atbb.publicView}</p>}
        {row.reasons.length>0 && <p className="mt-2 text-text-muted">{row.reasons.join(" ／ ")}</p>}
        <div className="mt-2 flex flex-wrap gap-3 text-primary">
          {row.sourceUrl && <a href={row.sourceUrl} className="underline" target="_blank" rel="noopener noreferrer">仕入れ元の確認画面</a>}
          {row.property?.status==="published" && <Link href={`/bukken/${row.property.slug}`} className="underline" target="_blank" rel="noopener noreferrer">四葉の公開表示</Link>}
        </div>
        <label className="mt-2 block">作業状況 <select className={inputClass+" py-1"} value={workMark(row)} onChange={e=>{
          const mark=marks.find(m=>m===e.target.value);
          startTime();
          setCheckpoint(old=>{
            const progress={...old.progress}; delete progress[row.key];
            if(mark)progress[row.key]={mark,revision:row.revision};
            return {...old,progress};
          });
        }}><option value="">未確認</option>{marks.map(m=><option key={m}>{m}</option>)}</select></label>
      </li>)}</ul>
    </section>}
  </main>;
}
