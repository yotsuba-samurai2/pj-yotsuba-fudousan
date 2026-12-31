import type { LangCode } from "@/config/languages";
import type { InheritanceRequest } from "./inheritance-intake";

type Draft = {
  name: string;
  email: string;
  phone: string;
  source: string;
  message: string;
  replyLocale?: LangCode;
  request: InheritanceRequest;
};

// Browser memory only. No storage, URL parameters, history state or analytics.
// A mounted inheritance form opts in. Only an explicit same-form language switch
// may carry a draft across the locale segment remount.
let current: (() => Draft) | undefined;
let transfer: { destination: string; draft: Draft } | undefined;
let timer: ReturnType<typeof setTimeout> | undefined;

export function registerInheritanceDraft(read: () => Draft) {
  current = read;
  return () => { if (current === read) current = undefined; };
}

export function switchInheritanceLanguage(destination: string) {
  clearTimeout(timer);
  transfer = current ? { destination, draft: current() } : undefined;
  if (transfer) timer = setTimeout(() => { transfer = undefined; }, 15_000);
}

export function takeInheritanceDraft(path: string) {
  const draft = transfer?.destination === path ? transfer.draft : undefined;
  transfer = undefined;
  clearTimeout(timer);
  return draft;
}
