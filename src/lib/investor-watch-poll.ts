import { pollingMs } from "./investor-watch-shared";

/** Only one read in flight. No background-tab polling; refresh on returning.
 * Cleanup aborts previous filters/cursors so late results cannot replace them. */
export function startWatchPoll(read: (signal: AbortSignal) => Promise<void>, live: boolean, source: {
  visible: () => boolean; observe: (fn: () => void) => () => void;
}) {
  const controller = new AbortController();
  let busy = false;
  async function tick() {
    if (controller.signal.aborted || !source.visible() || busy) return;
    busy = true;
    try { await read(controller.signal); } finally { busy = false; }
  }
  void tick();
  const timer = live ? setInterval(() => void tick(), pollingMs) : undefined;
  const detach = live ? source.observe(() => void tick()) : undefined;
  return () => { controller.abort(); clearInterval(timer); detach?.(); };
}
