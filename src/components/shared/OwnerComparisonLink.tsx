import Link from "next/link";
import type { LangCode } from "@/config/languages";
import { addLocalePrefix } from "@/lib/locale";
import { OWNER_COMPARISON_PATH } from "@/lib/owner-rent-review";

const labels = {
  ja: "希望価格で売れないときに、今の家賃で持つ場合と売却の手取りを比べる",
  "zh-tw": "賣不到理想價格時，比較現在出售能拿到的金額和繼續出租的收支",
  zh: "卖不到理想价格时，比较现在出售能到手的金额和继续出租的收支",
  en: "If offers fall short, compare net sale proceeds with the income from renting out your property",
};

export function OwnerComparisonLink({ locale, inherited }: { locale: LangCode; inherited?: boolean }) {
  const label = inherited
    ? (locale === "zh-tw" ? "剛繼承日本的房子？先查租約和入帳紀錄，再比較出租和出售" : "相続した家の契約と入金状況を確認し、貸す場合と売る場合を比べる")
    : labels[locale];
  return (
    <p className="mt-4 text-sm leading-7">
      <Link className="font-medium text-primary-dark underline underline-offset-4"
        href={addLocalePrefix(OWNER_COMPARISON_PATH, locale) + (inherited ? "#inherited" : "")}>
        {label}
      </Link>
    </p>
  );
}
