"use client";
import { useEffect, useState, type FormEvent } from "react";
import { getAccessToken } from "@/lib/admin-api";

type Entry = { id: string; member: string; name: string | null; event: string; document: string | null; time: string };
const labels: Record<string, string> = { sign_in: "ログイン", page_view: "専用ページ表示", folder_open: "フォルダを開いた", document_open: "資料を開いた" };
export default function InvestorAccessPage() {
  const [rows, setRows] = useState<Entry[] | null>(null);
  const [member, setMember] = useState("");
  const [error, setError] = useState(false);
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  async function saveMembership(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const enable = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") !== "disable";
    setSaving(true); setNote("");
    try {
      const token = await getAccessToken();
      const response = await fetch("/api/admin/investor-members", { method:"POST", cache:"no-store", headers:{
        "Content-Type":"application/json", Authorization:`Bearer ${token}`,
      }, body: JSON.stringify({email, enabled:enable}) });
      if (!response.ok) throw new Error();
      setNote(enable ? "登録しました。概要ページを閲覧できます。" : "次回の概要ログインを停止しました。");
      setEmail("");
    } catch { setNote("変更できませんでした。メールアドレスと管理権限をご確認ください。"); }
    finally { setSaving(false); }
  }
  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      const token = await getAccessToken();
      const response = await fetch("/api/admin/investor-access", { cache: "no-store", headers: {Authorization: `Bearer ${token}`}, signal: controller.signal });
      if (!response.ok) throw new Error();
      setRows(await response.json());
    })().catch(() => { if (!controller.signal.aborted) setError(true); });
    return () => controller.abort();
  }, []);
  const members = new Map(rows?.map(row => [row.member, row.name ?? row.member]));
  return <div className="space-y-4">
    <h1 className="text-2xl font-bold">投資家ページの閲覧履歴</h1>
    <p className="text-sm text-gray-600">直近90日・最大500件。個別ファイルの配信を開始した時点を記録します。読了や端末への保存は分かりません。</p>
    <form onSubmit={saveMembership} className="grid gap-3 rounded border bg-white p-4">
      <h2 className="text-lg font-bold">概要ページの閲覧者を登録</h2>
      <label className="grid gap-1">メールアドレス<input className="rounded border p-2" type="email" required maxLength={254} value={email} onChange={event=>setEmail(event.target.value)}/></label>
      <div className="flex flex-wrap gap-3">
        <button disabled={saving} value="enable" className="rounded border px-4 py-2">登録する</button>
        <button disabled={saving} value="disable" className="rounded border px-4 py-2">登録を停止する</button>
      </div>
      {note && <p role="status">{note}</p>}
    </form>
    {error ? <p role="alert">履歴を取得できませんでした。権限と設定をご確認ください。</p> : !rows ? <p>読み込み中…</p> :
    <>
      <label className="inline-flex flex-wrap items-center gap-2">お客様<select className="rounded border p-2" value={member} onChange={e => setMember(e.target.value)}><option value="">すべて</option>{[...members].map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select></label>
      <div className="overflow-x-auto rounded border bg-white">
        <table className="min-w-full text-left text-sm">
          <thead><tr>{["日時（日本時間）","お客様","操作","フォルダ・資料番号"].map(label => <th scope="col" className="p-3" key={label}>{label}</th>)}</tr></thead>
          <tbody>{rows.filter(row => !member || member === row.member).map(row => <tr className="border-t" key={row.id}>
            <td className="whitespace-nowrap p-3">{new Date(row.time).toLocaleString("ja-JP",{timeZone:"Asia/Tokyo"})}</td>
            <td className="p-3">{row.name ?? row.member}</td><td className="p-3">{labels[row.event] ?? row.event}</td><td className="p-3">{row.document ?? "なし"}</td>
          </tr>)}{!rows.length && <tr><td colSpan={4} className="p-3">記録はありません。</td></tr>}</tbody>
        </table>
      </div>
    </>}
  </div>;
}
