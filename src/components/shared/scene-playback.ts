const FIRST_HOLD_MS = 3500;

// Give the opening photo a full, uninterrupted look. Once a visitor
// takes control, no timer or pending image decode may change their choice.
export function revealSceneOnce(
  frame: HTMLElement,
  signal: AbortSignal,
  load: () => Promise<void> | undefined,
  reveal: () => void,
) {
  const motion = window.matchMedia("screen and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
  if (!motion.matches || !window.IntersectionObserver) return;

  const first = frame.querySelector<HTMLImageElement>(":scope > img");
  let visible = false;
  let stopped = false;
  let timer: number | undefined;
  let revision = 0;
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= 0.25;
    schedule();
  }, { threshold: 0.25 });

  function cancel() {
    revision++;
    window.clearTimeout(timer);
  }

  function stop() {
    stopped = true;
    cancel();
    observer.disconnect();
    document.removeEventListener("visibilitychange", schedule);
    first?.removeEventListener("load", schedule);
    motion.removeEventListener("change", stop);
    signal.removeEventListener("abort", stop);
  }

  function schedule() {
    cancel();
    if (stopped || !visible || document.hidden || !first?.complete || !first.naturalWidth) return;
    const ticket = revision;
    // Load in parallel with the hold, only after the first photo is visible.
    const ready = load()?.then(() => true, () => false);
    timer = window.setTimeout(async () => {
      const loaded = await ready;
      if (ticket !== revision || signal.aborted || document.hidden || !motion.matches) return;
      stop();
      if (loaded) reveal();
    }, FIRST_HOLD_MS);
  }

  observer.observe(frame);
  first?.addEventListener("load", schedule);
  document.addEventListener("visibilitychange", schedule);
  motion.addEventListener("change", stop);
  signal.addEventListener("abort", stop, { once: true });
  return stop;
}
