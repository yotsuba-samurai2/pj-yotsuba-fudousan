"use client";

import { useEffect, useRef } from "react";
import { revealSceneOnce } from "./scene-playback";

/** Decorative response only. Native scrolling and links keep their events. */
function connectPhotoTouch(light: HTMLElement) {
  const frame = light.parentElement!;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const controller = new AbortController();
  const options = { passive: true, signal: controller.signal };
  connectMemory(frame, controller.signal);
  // Still photographs keep the deliberate reveal without drift or reflected light.
  if (frame.hasAttribute("data-column-illustration") && !frame.hasAttribute("data-light")) {
    return () => controller.abort();
  }
  let raf = 0;
  let timer = 0;
  let pressed: number | null = null;
  let x = 0;
  let y = 0;

  function clear() {
    window.clearTimeout(timer);
    cancelAnimationFrame(raf);
    raf = 0;
    pressed = null;
    delete frame.dataset.lightState;
  }

  function paint() {
    raf = 0;
    const box = frame.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const u = Math.max(0, Math.min(1, (x - box.left) / box.width));
    const v = Math.max(0, Math.min(1, (y - box.top) / box.height));
    frame.style.setProperty("--light-x", u * 100 + "%");
    frame.style.setProperty("--light-y", v * 100 + "%");
    frame.style.setProperty("--drift-x", (.5 - u) * 1.2 + "%");
    frame.style.setProperty("--drift-y", (.5 - v) * 1.2 + "%");
    frame.dataset.lightState = pressed === null ? "near" : "touch";
  }

  function point(event: PointerEvent) {
    if (reduced.matches || !event.isPrimary || event.buttons > 1) return;
    if (event.pointerType !== "mouse" && event.type === "pointermove" && pressed === null) return;
    if (event.target instanceof Element && event.target.closest("a,button,input,select,textarea,summary")) {
      clear();
      return;
    }
    window.clearTimeout(timer);
    if (event.type === "pointerdown") pressed = event.pointerId;
    x = event.clientX;
    y = event.clientY;
    if (!raf) raf = requestAnimationFrame(paint);
  }

  function release(event: PointerEvent) {
    if (event.pointerId !== pressed) return;
    // Even a very short tap should get a moment of light.
    if (raf) {
      cancelAnimationFrame(raf);
      paint();
    }
    pressed = null;
    if (event.pointerType === "mouse") frame.dataset.lightState = "near";
    else timer = window.setTimeout(clear, 300);
  }

  function leave(event: PointerEvent) {
    if (event.pointerType === "mouse" || pressed === event.pointerId) clear();
  }

  frame.addEventListener("pointerdown", point, options);
  frame.addEventListener("pointermove", point, options);
  frame.addEventListener("pointerup", release, options);
  frame.addEventListener("pointerleave", leave, options);
  frame.addEventListener("pointercancel", clear, options);
  reduced.addEventListener("change", clear, options);
  return () => {
    controller.abort();
    clear();
  };
}

// Touch browsers can defer :active until release. Give immediate feedback
// without intercepting the action or waiting before following the link.
function connectButtonPress() {
  const controller = new AbortController();
  const options = { capture: true, passive: true, signal: controller.signal };
  let control: HTMLElement | null = null;
  let timer = 0;
  function reset() {
    window.clearTimeout(timer);
    control?.removeAttribute("data-pressing");
    control = null;
  }
  function start(event: PointerEvent) {
    if (!event.isPrimary || event.pointerType === "mouse" || !(event.target instanceof Element)) return;
    reset();
    control = event.target.closest<HTMLElement>(
      '[data-photo-press] > :is(a,button), [data-contact-cta="sticky"] > :is(a,button), ' +
      'header [aria-controls="mobile-site-menu"], header .cta-gradient-outline',
    );
    if (control && !control.matches(":disabled, [aria-disabled=true]")) {
      control.dataset.pressing = "";
    }
  }
  function end(event: PointerEvent) {
    if (control && event.isPrimary) timer = window.setTimeout(reset, 85);
  }
  document.addEventListener("pointerdown", start, options);
  document.addEventListener("pointerup", end, options);
  document.addEventListener("pointercancel", reset, options);
  window.addEventListener("blur", reset, options);
  return () => {
    controller.abort();
    reset();
  };
}

// Keep the event separate from the moving reflection. A drag, scroll,
// text selection or a click on a link must never turn the picture over.
function connectMemory(frame: HTMLElement, signal: AbortSignal) {
  const toggle = frame.querySelector<HTMLButtonElement>("[data-memory-toggle]");
  const layer = frame.querySelector<HTMLElement>("[data-memory]");
  if (!toggle || !layer) return;
  const effect = layer.dataset.memory;
  const locale = document.documentElement.lang.toLowerCase();
  const street = effect === "night" ? frame.querySelector<HTMLImageElement>(":scope > img") : null;
  const originalAlt = street?.alt ?? "";
  const nightAlt = locale.startsWith("en")
    ? "Lights in the windows above the quiet hillside street after the children have gone home"
    : /zh-(tw|hant|hk)/.test(locale)
      ? "孩子們回家後，安靜的坡道旁亮起了窗燈"
      : locale.startsWith("zh")
        ? "孩子们回家后，安静的坡道旁亮起了窗灯"
        : "子どもたちが帰ったあとの静かな坂道に、家々の窓の灯りがともる様子";
  const labels = locale.startsWith("en")
    ? ["Lights at dusk", "A family album", "After work", "Reveal the second photograph"]
    : /zh-(tw|hant|hk)/.test(locale)
      ? ["窗燈亮起的夜景", "家人相簿", "下班以後", "顯示另一張照片"]
      : locale.startsWith("zh")
        ? ["万家灯火的夜景", "家庭相册", "下班以后", "显示另一张照片"]
        : ["夜の灯りをともす", "家族のアルバムを重ねる", "仕事のあとの部屋を見る", "もう一枚の写真を見る"];
  const label = labels[effect === "night" ? 0 : effect === "album" ? 1 : effect === "room" ? 2 : 3];
  toggle.setAttribute("aria-label", label);
  toggle.title = label;
  toggle.hidden = false;
  let down: { x: number; y: number; id: number } | undefined;
  let requested = false;
  let pending: Promise<void> | undefined;

  function display(on: boolean) {
    frame.toggleAttribute("data-memory-open", on);
    if (street) street.alt = on ? nightAlt : originalAlt;
    toggle!.setAttribute("aria-pressed", String(on));
    toggle!.removeAttribute("aria-busy");
  }

  function load() {
    const source = layer!.dataset.memorySrc;
    if (source && !pending) {
      const image = new Image();
      image.src = source;
      pending = image.decode().then(() => {
        if (!signal.aborted) layer!.style.backgroundImage = "url(" + JSON.stringify(source) + ")";
      }).catch(error => {
        pending = undefined;
        throw error;
      });
    }
    return pending;
  }

  const stopAuto = layer.hasAttribute("data-auto-reveal")
    ? revealSceneOnce(frame, signal, load, () => {
        requested = true;
        frame.setAttribute("data-scene-fade", "");
        display(true);
      })
    : undefined;

  async function change(x: number, y: number) {
    stopAuto?.();
    frame.removeAttribute("data-scene-fade");
    requested = !requested;
    if (!requested) {
      display(false);
      return;
    }
    const rect = frame.getBoundingClientRect();
    frame.style.setProperty("--memory-x", (100 * (x - rect.left) / rect.width) + "%");
    frame.style.setProperty("--memory-y", (100 * (y - rect.top) / rect.height) + "%");
    toggle!.setAttribute("aria-busy", "true");
    try {
      await load();
      if (requested && !signal.aborted) display(true);
    } catch {
      requested = false;
      if (!signal.aborted) display(false);
    }
  }

  const options = { signal, passive: true };
  function cancel() { down = undefined; }
  frame.addEventListener("pointerdown", e => {
    if (!e.isPrimary || e.button !== 0 || !(e.target instanceof Element) ||
        e.target.closest("a,button,summary,input,select,textarea,[contenteditable]")) return cancel();
    down = { id: e.pointerId, x: e.clientX, y: e.clientY };
  }, options);
  frame.addEventListener("pointermove", e => {
    if (down && (down.id !== e.pointerId || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 10)) cancel();
  }, options);
  frame.addEventListener("pointercancel", cancel, options);
  frame.addEventListener("dragstart", cancel, options);
  frame.addEventListener("pointerleave", e => {
    if (e.pointerType === "mouse") cancel();
  }, options);
  frame.addEventListener("click", e => {
    if (!(e.target instanceof Element)) return;
    if (toggle.contains(e.target)) {
      const box = frame.getBoundingClientRect();
      void change(box.left + box.width / 2, box.top + box.height / 2);
    } else if (down && !e.target.closest("a,button,summary,input,select,textarea,[contenteditable]") &&
      Math.hypot(e.clientX - down.x, e.clientY - down.y) <= 10 && !window.getSelection()?.toString()) {
      void change(e.clientX, e.clientY);
    }
    cancel();
  }, options);
  toggle.addEventListener("keydown", e => {
    if (e.key === "Escape" && requested) {
      frame.removeAttribute("data-scene-fade");
      requested = false;
      display(false);
    }
  }, options);
  signal.addEventListener("abort", () => {
    requested = false;
    display(false);
    toggle.removeAttribute("aria-busy");
    frame.removeAttribute("data-scene-fade");
    toggle.hidden = true;
  }, { once: true });
}

export function PhotoTouch({ controls = false, autoReveal = false, reveal }: {
  controls?: boolean;
  autoReveal?: boolean;
  reveal: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const removeLight = connectPhotoTouch(ref.current);
    const removePress = controls ? connectButtonPress() : undefined;
    return () => {
      removeLight();
      removePress?.();
    };
  }, [controls, autoReveal, reveal]);
  return (
    <>
      <span
        aria-hidden="true"
        data-memory={reveal}
        data-auto-reveal={autoReveal ? "" : undefined}
        data-memory-src={"/images/yotsuba/" + (reveal === "night" ? "school-route-empty" : reveal) + ".webp"}
      />
      <span ref={ref} data-touch-light="" aria-hidden="true" />
      <button
        type="button"
        hidden
        data-memory-toggle=""
        aria-label="もう一枚の写真を見る"
        aria-pressed="false"
      >
        <svg aria-hidden="true" viewBox="0 0 32 32" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.3">
          <circle cx="12" cy="16" r="8.5" />
          <circle cx="20" cy="16" r="8.5" />
          <path d="M16 8.5a8.5 8.5 0 0 0 0 15 8.5 8.5 0 0 0 0-15Z" fill="currentColor" stroke="none" />
        </svg>
      </button>
    </>
  );
}
