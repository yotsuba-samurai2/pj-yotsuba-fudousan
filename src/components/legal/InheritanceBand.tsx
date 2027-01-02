import type { LangCode } from "@/config/languages";
import { CtaBand } from "@/components/shared/CtaBand";
import { INHERITANCE_CONTACT } from "@/lib/legal/inheritance-intake";
import { OFFICE_COPY } from "@/lib/legal/office-copy";

export function InheritanceBand({ locale }: { locale: LangCode }) {
  const c = OFFICE_COPY[locale];
  return (
    <CtaBand businessKey="legal" sharedLine lineLabel={c.line}
      consultation={{ intent: "souzoku-legal", heading: c.services, details: c.consult,
        label: c.form, href: INHERITANCE_CONTACT }} />
  );
}
