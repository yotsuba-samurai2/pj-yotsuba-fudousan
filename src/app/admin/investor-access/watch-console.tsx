"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { getAccessToken } from "@/lib/admin-api";
import { getSupabaseClient } from "@/lib/supabase/client";
import { startWatchPoll } from "@/lib/investor-watch-poll";
import { emptyFilters, parseWatchFilter, pollingMs, watchEvents, watchPageSize, watchThreshold,
  type FilterFields, type InviteAction, type InviteState, type InviteWatch, type WatchSnapshot } from "@/lib/investor-watch-shared";

const panel = "space-y-3 rounded-lg border bg-white p-4 sm:p-5";
const button = "rounded border px-3 py-2 text-sm font-medium disabled:opacity-50";
const input = "w-full rounded border p-2";
const dt = new Intl.DateTimeFormat("ja-JP", { dateStyle:"short",timeStyle:"medium",timeZone:"Asia/Tokyo" });
const when = (s: string | null) => s ? dt.format(new Date(s)) : "記録なし";
const states: Record<InviteState,string> = { pending:"未確認", active:"有効", revoked:"停止済み", expired:"期限切れ", changed:"招待内容の変更で失効", removed:"名簿から削除・失効" };
const toQuery = (f: FilterFields) => new URLSearchParams(Object.entries(f).filter(([,v])=>v));
type Selection = { id: string; action: InviteAction; tag: string };

export default function InvestorWatchConsole() {
  const [draft,setDraft] = useState(emptyFilters), [applied,setApplied] = useState(emptyFilters);
  const [cursors,setCursors] = useState([""]), [enabled,setEnabled] = useState(true), [refresh,setRefresh] = useState(0);
  const [result,setResult] = useState<{key: string; value: WatchSnapshot; at: number} | null>(null);
  const [fault,setFault] = useState<{key: string; message: string} | null>(null);
  const [loading,setLoading] = useState(false), [clock,setClock] = useState(0);
  const [validation,setValidation] = useState(""), [selection,setSelection] = useState<Selection | null>(null);
  const [changing,setChanging] = useState(false), [actionNote,setActionNote] = useState("");
  const ownerId = useRef<string | undefined>(undefined);
  const principalVersion = useRef(0);
  const cursor = cursors[cursors.length - 1];
  const params = toQuery(applied);
  if (cursor) params.set("before",cursor);
  const key = params.toString(), live = enabled && !cursor;
  const model = result?.key === key ? result.value : null;
  const error = fault?.key === key ? fault.message : "";
  const stale = !!model && (!!error || (clock - (result?.at ?? 0) > 3*pollingMs));

  useEffect(() => {
    const timer = setInterval(()=>setClock(Date.now()),5_000);
    const sub = getSupabaseClient().auth.onAuthStateChange((_event,session) => {
      const next = session?.user.id;
      if (ownerId.current && next !== ownerId.current) {
        principalVersion.current++;
        setResult(null); setSelection(null); setActionNote(""); setRefresh(n => n+1);
      }
      ownerId.current = next;
    });
    return () => { clearInterval(timer); sub.data.subscription.unsubscribe(); };
  },[]);
  useEffect(() => startWatchPoll(async (signal) => {
    const sessionVersion = principalVersion.current;
    const current = () => !signal.aborted && sessionVersion === principalVersion.current;
    if (!current()) return;
    setLoading(true);
    try {
      const token = await getAccessToken();
      if (!current()) return;
      const response = token ? await fetch("/api/admin/investor-access" + (key ? "?" + key : ""), {
        cache:"no-store",headers:{Authorization:"Bearer " + token},signal:AbortSignal.any([signal,AbortSignal.timeout(12_000)]),
      }) : null;
      if (!current()) return;
      if (!response || response.status === 401 || response.status === 403) {
        setResult(null); setSelection(null); setActionNote("");
        throw new Error("本人確認済みの所有者アカウントでログインしてください。");
      }
      if (!response.ok) throw new Error("履歴を取得できません。最後に取得した内容は更新されていません。");
      const value: WatchSnapshot = await response.json();
      if (!current()) return;
      const at = Date.now();
      setResult({key,value,at}); setFault(null); setClock(at);
    } catch (e) {
      if (current()) setFault({key,message:e instanceof Error && e.message.startsWith("本人確認") ? e.message : "取得に失敗しました。前回取得分があればそのまま表示しています。"});
    } finally { if (current()) setLoading(false); }
  },live,{
    visible: () => !document.hidden,
    observe(fn) { document.addEventListener("visibilitychange",fn); return ()=>document.removeEventListener("visibilitychange",fn); },
  }),[key,live,refresh]);

  function apply(fields: FilterFields) {
    try { parseWatchFilter(toQuery(fields)); }
    catch (e) { setValidation(e instanceof Error ? e.message : "条件を確認してください。"); return; }
    setDraft(fields); setApplied(fields); setCursors([""]); setValidation(""); setRefresh(n=>n+1);
  }
  function choose(i: InviteWatch, action: InviteAction) {
    if (!i.actionTag) return;
    setSelection({ id:i.id, action, tag:i.actionTag }); setActionNote("");
  }
  async function finishChange() {
    if (!selection || !model || stale || changing) return;
    const row = model.invites.find(i=>i.id === selection.id && i.actionTag === selection.tag);
    if (!row || (selection.action === "confirm" && row.state !== "pending")) {
      setSelection(null); setActionNote("招待の状態が変わりました。最新の状態をご確認ください。"); return;
    }
    setChanging(true);
    try {
      const token = await getAccessToken();
      if (!token) throw new Error();
      const r = await fetch("/api/admin/investor-invites",{method:"POST",cache:"no-store",headers:{
        "Content-Type":"application/json",Authorization:"Bearer " + token,
      },body:JSON.stringify({id:row.id,action:selection.action,actionTag:selection.tag}),signal:AbortSignal.timeout(12_000)});
      if (!r.ok) throw new Error();
      setActionNote(row.id + (selection.action === "revoke" ? " を停止しました。次のアクセスから拒否します。" : " の利用を確認しました。"));
    } catch { setActionNote("変更結果を確認できません。最新の状態を確認してから再操作してください。"); }
    finally { setSelection(null); setChanging(false); setRefresh(n=>n+1); }
  }
  const selected = selection && model?.invites.find(i=>i.id === selection.id);
  const field = (k: keyof FilterFields, value: string) => setDraft({...draft,[k]:value});
  const pending = model?.invites.filter(i=>i.state === "pending").length ?? 0;
  if (!result) return <section className={panel+" m-4"} aria-label="所有者の確認">
    <h1 className="text-xl font-bold">四葉倶楽部のアクセス管理</h1>
    {error ? <><p role="alert">{error}</p><button className={button} onClick={()=>setRefresh(n=>n+1)}>再確認する</button></>
      : <p role="status">所有者の権限を確認しています…</p>}
  </section>;
  return <div className="mx-auto max-w-6xl space-y-4 px-3 py-4 pb-10 sm:px-6 sm:py-6">
    <header className="rounded-lg border-l-4 border-[#a88852] bg-[#431e29] px-5 py-4 text-white"><p className="text-xs font-semibold tracking-wider text-[#ead9b6]">四葉倶楽部 ／ 所有者専用</p><h1 className="mt-1 text-2xl font-bold">アクセス管理</h1>
      <p className="mt-1 text-sm">いつ、どの招待IDから、どの物件・資料にアクセスしたかを確認できます。所有者ご自身の閲覧は記録・表示しません。氏名や職業は表示・推定しません。</p></header>
    <nav className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium underline" aria-label="アクセス管理ページ内"><a href="#recent">直近のアクセス</a><a href="#history">履歴を検索</a><a href="#invites">招待の確認・停止</a></nav>
    <section className={panel} aria-label="更新状態">
      <div className="flex flex-wrap items-center justify-between gap-2"><span role="status" className="font-semibold">
        {error ? "更新失敗" : !live ? (cursor ? "過去ページを表示中・自動更新停止" : "自動更新停止中") : stale ? "更新が遅れています" : model ? "ライブ更新中（15秒ごと）" : "本人確認・読み込み中"}
      </span><div className="flex flex-wrap gap-2">
        <button className={button} onClick={()=>setEnabled(!enabled)} disabled={!!cursor}>{enabled ? "自動更新を止める" : "自動更新を再開"}</button>
        <button className={button} onClick={()=>setRefresh(n=>n+1)}>{loading ? "取得中…" : "今すぐ更新"}</button>
      </div></div>
      <p className="text-sm text-gray-600">最終取得（日本時間）：{model ? when(model.asOf) : "未取得"}。別タブや画面を閉じていても、サーバー側の記録は続きます。</p>
      {error && <p role="alert" className="text-red-800">{error}</p>}
      {stale && !error && <p className="text-amber-900">前回取得から45秒を超えました。変更する前に「今すぐ更新」で最新の状態をご確認ください。</p>}
    </section>

    {model && <>
      <section className={panel} aria-labelledby="recent"><h2 id="recent" className="text-lg font-bold">直近のアクセス</h2>
        <p>過去5分に記録があった識別子：<strong>{model.activeCount}件</strong>。現在の在席人数ではありません。</p>
        <p className="text-sm">過去10分に異なる物件詳細または資料をそれぞれ{watchThreshold}件以上開いた場合は「要確認」。件数だけで第三者利用とは判断せず、自動停止もしません。</p>
        {model.alerts.length ? <ul className="space-y-2">{model.alerts.map(a=><li key={a.member} className="rounded border border-amber-300 bg-amber-50 p-2">
          <strong>要確認</strong>　<code className="break-all">{a.member}</code>　物件{a.properties}件／資料{a.documents}件
          <button className={button+" ml-2"} onClick={()=>apply({...emptyFilters,member:a.member})}>この履歴に絞る</button>
          {model.invites.some(i=>i.id === a.member) && <a className="ml-3 underline" href={"#watch-invite-"+a.member}>この招待の状態を確認</a>}
        </li>)}</ul> : <p className="text-sm text-gray-600">{stale ? "前回取得時：" : ""}要確認に該当する記録はありません。</p>}
      </section>
    </>}

    <section className={panel} aria-labelledby="history"><h2 id="history" className="text-lg font-bold">閲覧履歴</h2>
      <p className="text-sm">直近90日の認証済みの操作を検索できます。未ログインの訪問や失敗した照合は含みません。資料は配信開始を記録し、読了・保存の有無は分かりません。物件IDの記録開始前の詳細閲覧は、旧「会員ページ表示」のままです。</p>
      <form className="space-y-2" onSubmit={e=>{ e.preventDefault(); apply(draft); }}>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          <label>開始日（日本）<input type="date" className={input} value={draft.from} onChange={e=>field("from",e.target.value)}/></label>
          <label>終了日（日本）<input type="date" className={input} value={draft.to} onChange={e=>field("to",e.target.value)}/></label>
          <label>操作<select aria-label="操作" className={input} value={draft.event} onChange={e=>field("event",e.target.value)}><option value="">すべて</option>
            {Object.entries(watchEvents).map(([v,label])=><option key={v} value={v}>{label}</option>)}</select></label>
          <label>招待・確認版ID<input className={input} autoComplete="off" maxLength={80} value={draft.member} onChange={e=>field("member",e.target.value)}/></label>
          <label>物件ID（詳細表示）<input className={input} autoComplete="off" maxLength={80} value={draft.property} onChange={e=>field("property",e.target.value)}/></label>
        </div>
        <div className="flex gap-2"><button className={button}>条件を適用</button><button type="button" className={button} onClick={()=>apply({...emptyFilters})}>条件を解除</button></div>
        {validation && <p role="alert">{validation}</p>}
      </form>
      {model && <><div className="overflow-x-auto"><table className="w-full text-left text-sm">
        <thead><tr>{["日時（日本時間）","招待・確認版ID","操作","物件・フォルダ・資料ID"].map(x=><th className="p-2" scope="col" key={x}>{x}</th>)}</tr></thead>
        <tbody>{model.rows.map(r=><tr className="border-t" key={r.id}><td className="whitespace-nowrap p-2">{when(r.time)}</td><td className="max-w-52 break-all p-2"><code>{r.member}</code></td><td className="p-2">{watchEvents[r.event]}</td><td className="max-w-52 break-all p-2">{r.property ?? r.document ?? "なし"}</td></tr>)}
          {!model.rows.length && <tr><td colSpan={4} className="p-3">この条件に一致する記録はありません。</td></tr>}</tbody></table></div>
        <div className="flex flex-wrap items-center gap-2"><span>{cursors.length}ページ目・{model.rows.length}件（1ページ{watchPageSize}件）</span>
          <button className={button} disabled={!cursor} onClick={()=>setCursors([""])}>先頭のページ</button>
          <button className={button} disabled={!cursor} onClick={()=>setCursors(c=>c.slice(0,-1))}>前へ</button>
          <button className={button} disabled={!model.next} onClick={()=>{ if (model.next) setCursors(c=>[...c,model.next!]); }}>過去の記録へ</button>
        </div></>}
    </section>

    {model && <section className={panel} aria-labelledby="invites"><h2 className="text-lg font-bold" id="invites">招待ごとの利用許可・停止</h2>
      <p className="text-sm">{model.mode === "required" ? "確認済みの招待だけが利用できます。未確認・停止済み・期限切れは開けません。"
        : model.mode === "prepare" ? "移行準備中：名簿にある未確認の招待もまだ利用できます。停止済みはこの段階でも利用できません。"
        : "招待設定の誤りによりアクセスを拒否しています。運用設定を確認してください。" }
        {model.mode === "prepare" && " 利用未確認：" + pending + "件。"}</p>
      <p className="text-sm">所有者の記録除外：設定{model.ownerAliases}アドレス／有効期限内の招待との一致{model.matchedAliases}アドレス。
        {model.matchedAliases < model.ownerAliases && " 一致しない分は社内台帳で確認し、切替を保留してください。"}</p>
      <p className="text-sm">登録メールアドレスはこの管理画面だけに表示し、閲覧履歴には保存しません。</p>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr>{["招待ID","登録メールアドレス","状態","最終アクセス（日本）","操作"].map(h=><th key={h} scope="col" className="p-2">{h}</th>)}</tr></thead>
        <tbody>{model.invites.map(i=><tr className="scroll-mt-4 border-t" id={"watch-invite-"+i.id} key={i.id}><td className="max-w-48 break-all p-2"><code>{i.id}</code></td><td className="max-w-64 break-all p-2">{i.email ?? "—"}</td><td className="p-2">{states[i.state]}{i.revokedAt && <small className="block">{when(i.revokedAt)}</small>}</td><td className="p-2">{i.omitted ? "所有者・記録対象外" : when(i.lastSeen)}</td>
          <td className="p-2"><div className="flex flex-wrap gap-1">
            {!i.omitted && <button className={button} onClick={()=>apply({...emptyFilters,member:i.id})}>履歴</button>}
            {i.actionTag && model.mode !== "invalid" && <>
              {i.state === "pending" && <button disabled={stale || changing} className={button} onClick={()=>choose(i,"confirm")}>利用を確認…</button>}
              <button disabled={stale || changing} className={button+" text-red-800"} onClick={()=>choose(i,"revoke")}>招待を停止…</button>
            </>}
          </div></td></tr>)}
          {!model.invites.length && <tr><td className="p-2" colSpan={5}>設定済みの招待はありません。</td></tr>}</tbody></table></div>
      {selection && selected && <div role="group" aria-label="招待の変更確認" className="space-y-2 rounded border-2 border-amber-600 bg-amber-50 p-3">
        <p><strong>対象の招待ID：<code className="break-all">{selected.id}</code></strong>（{states[selected.state]}）{selected.email && <><br/>登録メールアドレス：{selected.email}</>}</p>
        <p>{selection.action === "revoke" ? "この1件を停止します。ログイン中でも次のページ・画像・資料の取得から拒否します。表示済みの画面、保存済みの資料、共有済みの外部リンクは回収できません。停止は取り消せず、再開には新しいID・リンクが必要です。"
          : "表示された宛先を確認したこの1件に限り、現在の招待を有効とします。招待メールや資料は送信しません。"}</p>
        <button className={button} disabled={changing} onClick={()=>setSelection(null)}>キャンセル</button>{" "}
        <button className={button+" text-red-800"} disabled={stale || changing || selected.actionTag!==selection.tag} onClick={finishChange}>
          {changing ? "反映中…" : selection.action === "revoke" ? "この招待1件を停止する" : "この招待1件の利用を確定する"}</button>
      </div>}
      {actionNote && <p role="status">{actionNote}</p>}
    </section>}
    {model?.demoOverview && <DemoDirectory/>}
  </div>;
}

function DemoDirectory() {
  const [email,setEmail] = useState(""), [note,setNote] = useState(""), [saving,setSaving] = useState(false);
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const enabled = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") !== "disable";
    setSaving(true); setNote("");
    try {
      const token = await getAccessToken();
      if (!token) throw new Error();
      const r = await fetch("/api/admin/investor-members",{method:"POST",cache:"no-store",headers:{
        "Content-Type":"application/json",Authorization:"Bearer "+token,
      },body:JSON.stringify({email,enabled})});
      if (!r.ok) throw new Error();
      setNote(enabled ? "確認版の登録を受け付けました。本番の招待は発行しません。" : "確認版の概要閲覧を停止しました。本番の個別招待は別管理です。"); setEmail("");
    } catch { setNote("変更できませんでした。"); } finally { setSaving(false); }
  }
  return <details className={panel}><summary className="cursor-pointer">開発・確認版のみ：概要閲覧メール登録</summary>
    <form className="space-y-2" onSubmit={save}><label>架空の試験アドレス<input className={input} value={email} onChange={e=>setEmail(e.target.value)} type="email" required maxLength={254}/></label>
      <button className={button} value="enable" disabled={saving}>確認版に登録</button>{" "}<button className={button} value="disable" disabled={saving}>確認版を停止</button>
      {note && <p role="status">{note}</p>}</form></details>;
}
