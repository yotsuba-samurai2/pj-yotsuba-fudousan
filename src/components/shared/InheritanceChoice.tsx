import { usesSharedInheritanceInbox } from "@/lib/inquiries/contact";
import Image from "next/image";
import Link from "next/link";
import { groupBusinesses, groupLogoDimensions } from "@/config/group";
import type { LangCode } from "@/config/languages";
import { destinationCopy, type InheritanceOffice } from "@/lib/legal/inheritance-intake";
import { addLocalePrefix } from "@/lib/locale";
import { guideHref } from "@/lib/shared/consultation-guide";
import { CONTACT_HREF } from "@/lib/shared/office-public";

export function InheritanceChoice({ locale, business }: { locale: LangCode; business: InheritanceOffice }) {
  const c = destinationCopy(locale, business, usesSharedInheritanceInbox());
  return (
    <section className="mx-auto max-w-2xl space-y-5 px-5 py-14 sm:py-24">
      <h1 className="font-serif text-2xl font-bold">{c.conflict}</h1>
      <p>{c.reception}</p>
      <p>{c.separate}</p>
      {(["legal", "realestate"] as const).map(office => {
        const to = destinationCopy(locale, office);
        const logo = groupBusinesses.find(item => item.key === office)!.logo.horizontal;
        return (
          <Link key={office} href={guideHref(addLocalePrefix(to.href, locale))}
            className="flex flex-col items-start gap-2 rounded-xl border border-border px-5 py-4 hover:border-primary focus-visible:outline-2">
            <Image src={logo} alt="" {...groupLogoDimensions[office].horizontal} className="h-9 w-auto max-w-full object-contain" unoptimized />
            <span className="font-bold text-primary-dark underline underline-offset-4">{to.title}</span>
            <span lang="ja" className="text-sm">{to.operator}</span>
          </Link>
        );
      })}
      <Link className="inline-flex min-h-11 items-center text-primary underline" href={addLocalePrefix(CONTACT_HREF[business], locale)}>{c.other}</Link>
    </section>
  );
}
