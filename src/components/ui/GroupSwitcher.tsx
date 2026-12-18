"use client";

import { guideMenuHref, GUIDE_LABEL } from "@/lib/shared/consultation-guide";
import { gaEvent } from "@/lib/gtag";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { LocaleLink as Link } from "@/components/ui/LocaleLink";
import { Grid3X3 } from "lucide-react";
import { groupBusinesses, getBusinessByPath } from "@/config/group";
import { stripLocalePrefix } from "@/lib/locale";
import { useTranslation } from "@/hooks/useTranslation";

export function GroupSwitcher({ businessKey }: { businessKey?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  // ロケールセグメント（/ja 含む）を剥がしてから事業体判定（2026-09-02・二重ロケール是正と同根）
  const currentBiz = groupBusinesses.find(b => b.key === businessKey) ?? getBusinessByPath(stripLocalePrefix(pathname));
  const { t, locale } = useTranslation();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // ページ遷移時にメニューを閉じる。
  // useEffect 内の同期 setState（react-hooks/set-state-in-effect）を避けるため、
  // React 公式の「値の変更に合わせてレンダー中に state を調整する」パターンを使う。
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setIsOpen(false);
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-8 w-8 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-surface-dim hover:text-text"
        aria-expanded={isOpen}
        aria-label={t("common.navigation.showGroupBusinesses")}
      >
        <Grid3X3 size={16} />
      </button>

      <div
        className={`absolute left-0 top-full mt-2 w-72 overflow-hidden rounded-xl border border-border bg-surface shadow-xl transition-all duration-200 ${
          isOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <div className="border-b border-border px-4 py-3">
          <p className="text-[10px] font-medium tracking-wider text-text-muted">
            {t("brand.groupNameEn")}
          </p>
          <p className="text-sm font-bold">{t("brand.groupName")}</p>
        </div>

        <a href={guideMenuHref(currentBiz.key, locale)}
          onClick={() => {
            setIsOpen(false);
            gaEvent("consultation_guide_nav", { business: currentBiz.key, location: "group_menu" });
          }}
          className="flex min-h-11 items-center border-b border-border px-4 py-2 text-sm font-semibold text-primary-dark underline underline-offset-4">
          {GUIDE_LABEL[locale]}
        </a>
        <div className="py-1">
          {groupBusinesses.map((biz) => {
            const isCurrent = biz.key === currentBiz.key;

            return (
              <Link
                key={biz.key}
                href={biz.href}
                onClick={() => setIsOpen(false)}
              >
                <div
                  className={`flex items-center gap-3 px-4 py-3 transition-colors ${
                    isCurrent ? "bg-primary/5" : "hover:bg-surface-dim"
                  }`}
                >
                  <Image
                    src={biz.logo.square}
                    alt={t(`${biz.key}.name`)}
                    width={44}
                    height={44}
                    className="h-11 w-11 shrink-0 object-contain"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{t(`${biz.key}.name`)}</p>
                    <p className="text-[11px] text-text-muted">
                      {t(`${biz.key}.description`)}
                    </p>
                  </div>
                  {isCurrent && (
                    <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-medium text-primary">
                      {t("common.current")}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
