"use client";

import Link from "next/link";
import type { LangCode } from "@/config/languages";
import { gaEvent } from "@/lib/gtag";

const copy = {
  ja: { rental: "空き状況と初期費用を確認する", sale: "販売状況と購入費用を確認する", view: "内見を相談する" },
  en: { rental: "Ask about availability and move-in costs", sale: "Ask about availability and purchase costs", view: "Request a viewing" },
  "zh-tw": { rental: "詢問空房及入住初期費用", sale: "詢問銷售狀況及購屋費用", view: "預約看房" },
  zh: { rental: "咨询空房及入住初期费用", sale: "咨询销售情况及购房费用", view: "预约看房" },
};

export function ListingInquiryLinks({ id, rental, locale, href }: { id: string; rental: boolean; locale: LangCode; href: string }) {
  const labels = copy[locale];
  const track = (action: "inquiry" | "viewing") => gaEvent("property_contact_click", { property_id: id, action, locale });
  return <nav className="mt-4 flex flex-wrap items-center gap-3">
    <Link href={href} prefetch={false} onClick={() => track("inquiry")} className="inline-flex min-h-12 items-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white">
      {rental ? labels.rental : labels.sale}
    </Link>
    {rental && <a href="#viewing-request" onClick={() => track("viewing")} className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline">{labels.view}</a>}
  </nav>;
}
