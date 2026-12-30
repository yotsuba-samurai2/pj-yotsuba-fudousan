import { describe, expect, it } from "vitest";
import { contactIntentPreset } from "../shared/contact-intent-preset";
import { INVESTOR_INTENTS } from "../shared/investor-intents";
import type { LangCode } from "@/config/languages";
describe("investor inquiry presets", () => {
  for (const locale of ["ja", "en", "zh-tw", "zh"] as LangCode[]) {
    for (const intent of ["off-market", "club-join", "large-investment"]) {
      it(`${intent} supplies an editable ${locale} message to the existing real-estate form`, () => {
        const preset = contactIntentPreset(intent, "realestate", locale);
        expect(preset).toMatchObject({ category: "bukken", message: INVESTOR_INTENTS[intent][locale] });
        expect(preset?.message.length).toBeGreaterThan(0);
      });
    }
  }
  it("does not add investor intents to unrelated forms or resolve inherited keys", () => {
    expect(contactIntentPreset("off-market", "legal", "ja")).toBeNull();
    expect(contactIntentPreset("__proto__", "realestate", "ja")).toBeNull();
  });
});
