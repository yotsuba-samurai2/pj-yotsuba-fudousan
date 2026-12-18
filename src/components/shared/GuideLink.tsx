"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import type { LangCode } from "@/config/languages";
import { gaEvent } from "@/lib/gtag";
import type { GuideAttribution } from "@/lib/shared/consultation-guide";
import type { BusinessKey } from "@/lib/shared/office-public";

type Props = {
  href: string;
  children: ReactNode;
  className: string;
  label?: string;
  event: GuideAttribution & { business: BusinessKey; language: LangCode; action: "service" | "contact" };
};

export function GuideLink({ href, children, className, label, event }: Props) {
  return (
    <Link href={href} prefetch={false} className={className} aria-label={label}
      onClick={() => gaEvent("consultation_guide_click", event)}>
      {children}
    </Link>
  );
}

// Keep the links server-rendered. The flag belongs to this mounted section only.
export function observeGuide(section: HTMLElement | null) {
  if (!section || typeof IntersectionObserver === "undefined") return;
  const observer = new IntersectionObserver(entries => {
    const latest = entries.at(-1);
    if (latest) section.toggleAttribute("data-guide-in-view", latest.isIntersecting);
  });
  observer.observe(section);
  return () => {
    observer.disconnect();
    section.removeAttribute("data-guide-in-view");
  };
}

export function GuideSection({ children }: { children: ReactNode }) {
  return (
    <section ref={observeGuide} id="consultation-guide" aria-labelledby="guide-heading" className="mt-10 scroll-mt-24">
      {children}
    </section>
  );
}

export function GuideTopicPanel({ event, children }: {
  event: GuideAttribution & { language: LangCode };
  children: ReactNode;
}) {
  return (
    <details className="group" onToggle={e => {
      if (e.currentTarget.open) gaEvent("consultation_guide_open", event);
    }}>
      {children}
    </details>
  );
}
