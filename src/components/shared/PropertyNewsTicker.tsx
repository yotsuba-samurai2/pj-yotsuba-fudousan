"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { LangCode } from "@/config/languages";
import type { PropertyNewsItem } from "@/lib/property-news-server";
const COPY: Record<LangCode, { heading: string; new: string; price: string; pause: string; play: string; reduced: string; empty: string }> = {
  ja: { heading: "四葉の新着・価格改定物件速報", new: "新着", price: "価格改定", pause: "停止", play: "再生", reduced: "動きを抑える設定が有効です", empty: "直近の新着・価格改定物件はありません" },
  en: { heading: "Yotsuba: new listings and price updates", new: "New", price: "Price update", pause: "Pause", play: "Play", reduced: "Reduced motion is enabled", empty: "No recent new listings or price updates" },
  "zh-tw": { heading: "四葉最新物件・價格調整快訊", new: "新上架", price: "價格調整", pause: "暫停", play: "播放", reduced: "已啟用減少動態效果", empty: "近期沒有新上架或價格調整的物件" },
  zh: { heading: "四叶最新房源・价格调整快讯", new: "新上架", price: "价格调整", pause: "暂停", play: "播放", reduced: "已启用减少动态效果", empty: "近期没有新上架或价格调整的房源" },
};
export function PropertyNewsTicker({ locale }: { locale: LangCode }) {
  const c = COPY[locale];
  const [items, setItems] = useState<PropertyNewsItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const strip = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    let active = true;
    let controller: AbortController | undefined;
    const refresh = async () => {
      if (document.hidden) return;
      controller?.abort();
      controller = new AbortController();
      try {
        const response = await fetch(`/api/property-news?locale=${locale}`, { cache: "no-store", signal: controller.signal });
        if (!response.ok) throw new Error("news unavailable");
        const next: PropertyNewsItem[] = await response.json();
      if (active) { setItems(Array.isArray(next) ? next : []); setLoaded(true); }
      } catch (err) {
      if (active && !(err instanceof DOMException && err.name === "AbortError")) { setItems([]); setLoaded(false); }
      }
    };
    void refresh();
    const timer = window.setInterval(refresh, 60000);
    document.addEventListener("visibilitychange", refresh);
    return () => { active = false; controller?.abort(); window.clearInterval(timer); document.removeEventListener("visibilitychange", refresh); };
  }, [locale]);
  useEffect(() => {
    const el = strip.current;
    if (!el || paused || hovered || focused || reduced || items.length === 0) return;
    let frame = 0;
    let last = 0;
    let position = el.scrollLeft;
    const step = (time: number) => {
      if (!document.hidden && last) {
        const max = el.scrollWidth - el.clientWidth;
        if (max > 0) {
          position += Math.min(time - last, 100) * 0.035;
          if (position >= max) position = 0;
          el.scrollLeft = position;
        }
      }
      last = time;
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [paused, hovered, focused, reduced, items]);
  return (
    <section aria-labelledby="property-news-heading" className="my-6 overflow-hidden rounded-xl border border-border bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-primary px-4 py-3 text-white">
        <h2 id="property-news-heading" className="font-serif text-base font-bold">{c.heading}</h2>
        {items.length > 0 && (reduced ? <span className="text-xs">{c.reduced}</span> : <button type="button" className="rounded border border-white px-3 py-1 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" onClick={() => setPaused(p => !p)}>{paused ? c.play : c.pause}</button>)}
      </div>
      {!loaded ? null : items.length === 0 ? <p className="px-4 py-4 text-sm text-text-muted">{c.empty}</p> : (
        <ul ref={strip} tabIndex={0} className="flex list-none gap-0 overflow-x-auto p-0 focus-visible:outline-2 focus-visible:outline-primary" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={(e) => { setFocused(true); const el = strip.current; if (el && e.target instanceof HTMLAnchorElement) el.scrollLeft += e.target.getBoundingClientRect().left - el.getBoundingClientRect().left - 4; }} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }} onPointerDown={() => setPaused(true)} onWheel={() => setPaused(true)}>
          {items.map(item => <li key={item.href} className="shrink-0 border-r border-border"><Link href={item.href} prefetch={false} className="flex h-full min-h-14 max-w-[calc(100vw-3rem)] items-center gap-2 whitespace-normal px-4 py-2 text-sm text-ink underline-offset-2 hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:bg-green-100 focus-visible:outline-primary"><strong className="shrink-0 rounded bg-primary px-2 py-1 text-xs text-white">{c[item.kind]}</strong><span className="min-w-0 break-words">{item.title} ・ {item.type} ・ {item.area} ・ {item.price}</span></Link></li>)}
        </ul>
      )}
    </section>
  );
}
