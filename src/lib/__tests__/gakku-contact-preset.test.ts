import { describe, expect, it } from "vitest";
import { languages } from "@/config/languages";
import { listSchools } from "@/lib/school-district";
import { contactIntentPreset } from "@/lib/shared/contact-intent-preset";

describe("school district contact presets", () => {
  it("preserves school and deal type for all 20 schools in all four languages", () => {
    expect(listSchools()).toHaveLength(20);
    for (const school of listSchools()) {
      for (const { code } of languages) {
        for (const mode of ["rental", "sale"] as const) {
          const preset = contactIntentPreset(`gakku-${school.slug}-${mode}`, "realestate", code);
          expect(preset?.category).toBe(mode);
          expect(preset?.message).toContain(school.formalName);
          expect(preset?.message.split("\n")).toHaveLength(4);
        }
      }
    }
  });

  it("keeps the district but does not assume rent or purchase on a general school inquiry", () => {
    for (const school of listSchools()) {
      for (const { code } of languages) {
        const preset = contactIntentPreset(`gakku-${school.slug}`, "realestate", code);
        expect(preset?.category).toBe("bukken");
        expect(preset?.message.split("\n")[0]).toContain(school.formalName);
        expect(preset?.message.split("\n")).toHaveLength(5);
      }
    }
  });

  it("never echoes unknown school tokens or changes another service's form", () => {
    for (const intent of ["gakku-unknown", "gakku-seishi-", "gakku-seishi\n", "gakku-unknown-rental", "gakku-seishi-rental-private", "gakku-seishi-rental\n"])
      expect(contactIntentPreset(intent, "realestate", "ja")).toBeNull();
    expect(contactIntentPreset("gakku-seishi-rental", "legal", "ja")).toBeNull();
    expect(contactIntentPreset("gakku-seishi-rental", "labor", "ja")).toBeNull();
  });
});
