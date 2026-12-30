"use client";

// 既存import/APIを維持。共通レイアウトやDBを変えず、SP/PC両方の相談導線へ拡張。
import { usePathname } from "next/navigation";
import { contactBasePath } from "@/lib/shared/contact-cta";
import { StickyContactCta } from "@/components/shared/ContactCta";
import type { BusinessKey } from "@/lib/shared/office-public";

type Props = { businessKey: BusinessKey };

export function MobileStickyBar({ businessKey }: Props) {
  const parts = (contactBasePath(usePathname()) ?? "/").split("/").filter(Boolean);
  if (businessKey === "realestate" && parts[0] === "bukken" && (parts.length === 2 || (parts.length === 3 && parts[2] === "photos"))) return null;
  return <StickyContactCta businessKey={businessKey} />;
}
