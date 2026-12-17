import { permanentRedirect } from "next/navigation";
import { addLocalePrefix } from "@/lib/locale";
import { getRequestLocale } from "@/lib/getRequestLocale";

/** Preserve existing bookmarks without serving the discontinued offer. */
export default async function RetiredFeePage() {
  permanentRedirect(addLocalePrefix("/ryokin", await getRequestLocale()));
}
