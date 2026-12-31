"use client";

import { useState, type ReactNode } from "react";
import { Copy } from "lucide-react";
import type { LangCode } from "@/config/languages";
import { observeGuide } from "@/components/shared/GuideLink";

const labels = {
  ja: ["例文を編集・コピー", "コピーする", "コピーしました", "下の内容を選択してコピーしてください"],
  "zh-tw": ["編輯或複製詢問範例", "複製訊息", "已複製", "請選取下方內容並複製"],
  zh: ["编辑或复制咨询示例", "复制消息", "已复制", "请选择下方内容并复制"],
  en: ["Edit or copy a sample message", "Copy message", "Copied", "Select and copy the text below."],
};

// Reuse the existing compact mobile toolbar while the reader is in this section.
export function ReadingArea({ children }: { children: ReactNode }) {
  return <div ref={observeGuide}>{children}</div>;
}

export function CopyButton({ locale, label, text }: { locale: LangCode; label: string; text: string }) {
  const [lastCopy, setLastCopy] = useState<{ text: string; result: "ok" | "manual" }>();
  const result = lastCopy?.text === text ? lastCopy.result : undefined;
  const c = labels[locale];
  return <div className="text-sm">
    <button type="button" className="inline-flex min-h-11 items-center gap-2 text-left font-semibold text-primary underline underline-offset-4"
      onClick={async () => {
        try { await navigator.clipboard.writeText(text); setLastCopy({ text, result: "ok" }); }
        catch { setLastCopy({ text, result: "manual" }); }
      }}>
      <Copy size={16} aria-hidden="true" />{label}
    </button>
    <span role="status" className="ml-2">{result === "ok" ? c[2] : result === "manual" ? c[3] : ""}</span>
    {result === "manual" && <textarea aria-label={label} readOnly value={text} onFocus={e => e.target.select()} className="w-full border p-2" />}
  </div>;
}

const scopeLabels = {
  ja: ["日本の銀行手続き（任意）", "自分で進めたい", "依頼したい", "まだ決めていない"],
  "zh-tw": ["日本銀行的手續（選填）", "想自己辦理", "想委託辦理", "還沒決定"],
  en: ["Bank procedures in Japan (optional)", "I’ll handle them", "I’d like help", "Undecided"],
  zh: ["日本银行的手续（选填）", "想自己办理", "想委托办理", "还没决定"],
};

export function SampleMessage({ locale, text, choices, initialChoice = 1 }: {
  locale: LangCode; text: string; choices?: { self: string; undecided: string }; initialChoice?: 0 | 1 | 2;
}) {
  // Keep edits to each example separate. Only the copy button reads the text.
  const [choice, setChoice] = useState<number>(initialChoice);
  const [edits, setEdits] = useState<Record<number, string>>({});
  const message = edits[choice] ?? (choices ? [choices.self, text, choices.undecided][choice] : text);
  const c = labels[locale];
  const [question, ...options] = scopeLabels[locale];
  return <details className="mt-2 text-sm">
    <summary className="cursor-pointer py-3 font-semibold text-primary underline underline-offset-4">{c[0]}</summary>
    {choices && <label className="mb-3 block">{question}
      <select value={choice} onChange={event => setChoice(Number(event.target.value))}
        className="mt-1 block min-h-11 w-full rounded-lg border border-border bg-white px-2 text-base">
        {options.map((label, index) => <option key={label} value={index}>{label}</option>)}
      </select>
    </label>}
    <textarea className="w-full rounded-lg border border-border bg-white p-3 text-base" rows={4}
      aria-label={c[0]} value={message} onChange={event => setEdits({ ...edits, [choice]: event.target.value })} />
    <CopyButton locale={locale} text={message} label={c[1]} />
  </details>;
}
