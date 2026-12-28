"use client";

import { MessageCircle } from "lucide-react";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { gaEvent } from "@/lib/gtag";
import type { ownerSituations } from "@/lib/owner-rent-review";

type Props = {
  intent: (typeof ownerSituations)[number]["intent"];
  contact: string;
  line: string;
};

export function OwnerActions({ intent, contact, line }: Props) {
  return (
    <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      <LocaleLink
        href={`/contact?intent=${intent}#contact-form`}
        onClick={() => gaEvent("cta_contact_click", { location: "cta_band" })}
        className="inline-flex min-h-12 items-center justify-center rounded-lg bg-primary-dark px-5 py-3 text-center text-sm font-semibold text-white hover:brightness-90"
      >
        {contact}
      </LocaleLink>
      <LocaleLink
        href="/line"
        onClick={() => gaEvent("cta_line_click", { location: "cta_band" })}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-primary-dark px-4 py-3 text-center text-sm font-medium text-primary-dark hover:bg-primary-tint"
      >
        <MessageCircle size={18} aria-hidden className="shrink-0" />
        {line}
      </LocaleLink>
    </div>
  );
}
