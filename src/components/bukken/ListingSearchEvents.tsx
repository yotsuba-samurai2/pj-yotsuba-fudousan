"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { gaEvent } from "@/lib/gtag";

// Search text and URL parameters are never copied into event fields.
export function ListingSearchEvents({ count, filtered }: { count: number; filtered: boolean }) {
  const pathname = usePathname();
  const query = useSearchParams();
  const last = useRef<string | null>(null);
  useEffect(() => {
    const key = pathname + "?" + query.toString() + "#" + count;
    if (last.current === key) return;
    last.current = key;
    gaEvent("property_results_view", { result_count: count, filtered, zero_results: count === 0 });
  }, [pathname, query, count, filtered]);
  return null;
}
