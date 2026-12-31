import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { groupBusinesses, groupLogoDimensions } from "@/config/group";
import { addLocalePrefix } from "@/lib/locale";
import { inheritanceDestinations } from "@/lib/legal/inheritance-intake";

export function InheritanceDestinations({ locale }: { locale: "ja" | "zh-tw" }) {
  const tw = locale === "zh-tw";
  return (
    <nav id="inheritance-contacts" className="mt-6 scroll-mt-28 border-y border-border py-5"
      aria-label={tw ? "選擇諮詢窗口" : "相談先を選ぶ"}>
      <p className="text-sm leading-6">
        {tw
          ? "兩項都想問時，請先選一個窗口。表單只會送到您選擇的單位。"
          : "両方をご希望の方も、まず一方をお選びください。選んだ事業者にだけ届きます。"}
      </p>
      <div className="mt-4 grid gap-x-6 gap-y-5 sm:grid-cols-2">
        {(["legal", "realestate"] as const).map(key => {
          const legal = key === "legal";
          const label = legal
            ? tw ? "詢問繼承文件｜四葉行政書士事務所" : "相続書類を相談する｜四葉行政書士事務所"
            : tw ? "詢問房屋管理、出租或出售｜四葉不動産株式会社" : "家の管理・賃貸・売却を相談する｜四葉不動産株式会社";
          const logo = groupBusinesses.find(b => b.key === key)!.logo.horizontal;
          return (
            <Link key={key} href={addLocalePrefix(inheritanceDestinations[key].href, locale)}
              prefetch={false} className="group flex min-w-0 flex-col items-start gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4">
              <Image src={logo} alt="" {...groupLogoDimensions[key].horizontal} sizes="220px"
                className="h-10 w-auto max-w-full object-contain object-left" />
              <span className="flex w-full flex-1 items-center justify-between gap-1 rounded-lg bg-primary-dark px-4 py-3 font-semibold leading-6 text-white group-hover:bg-primary">
                <span>{label}</span>
                <ArrowRight size={18} aria-hidden className="shrink-0" />
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
